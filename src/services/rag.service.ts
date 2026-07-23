import { MessageSender } from '@prisma/client';
import { openai } from '@/lib/openai';
import { logger } from '@/lib/logger';
import { vectorService } from './vector.service';
import { messageRepository } from '@/repositories/message.repository';
import { conversationRepository } from '@/repositories/conversation.repository';

export class RagService {
  async handleChatStream(
    queryText: string,
    conversationId: string,
    onEvent: (eventJson: string) => void
  ): Promise<void> {
    const startTime = Date.now();
    logger.info(`Starting RAG chat service for conversation: ${conversationId}`);

    let textAccumulator = '';
    let messageId = '';
    let confidence = '95%';
    let sourcesList: string[] = [];

    try {
      // 1. Emit searching event
      onEvent(JSON.stringify({ event: 'searching' }));

      // Load conversation history to resolve conversational context
      const conversation = await conversationRepository.findById(conversationId);
      const dbMessages = conversation?.messages || [];

      // Concatenate context for short follow-up queries (e.g. "how does it work")
      let semanticSearchQuery = queryText;
      if (dbMessages.length > 1 && queryText.length < 40) {
        const userMsgs = dbMessages
          .filter((m) => m.sender === 'USER')
          .map((m) => m.text);

        const currentQueryIndex = userMsgs.lastIndexOf(queryText);
        let previousUserQuery = '';
        if (currentQueryIndex > 0) {
          previousUserQuery = userMsgs[currentQueryIndex - 1];
        } else if (currentQueryIndex === -1 && userMsgs.length > 0) {
          previousUserQuery = userMsgs[userMsgs.length - 1];
        }

        if (previousUserQuery) {
          semanticSearchQuery = `${previousUserQuery} ${queryText}`;
          logger.info(`Follow-up context detected. Concatenated semantic search query: "${semanticSearchQuery}"`);
        }
      }

      // 2. Fetch semantic matches from vector indices using combined query
      const chunks = await vectorService.retrieveRelevantChunks(semanticSearchQuery, 8);
      console.log("\n================ RETRIEVED CHUNKS ================\n");

      console.log("User Question:", queryText);
      console.log("Search Query:", semanticSearchQuery);
      console.log("Number of Chunks:", chunks.length);

      chunks.forEach((chunk, index) => {
        console.log(`\n========== Chunk ${index + 1} ==========`);
        console.log("Title:", chunk.title);
        console.log("Chunk ID:", chunk.chunkId);
        console.log("Score:", chunk.score);
        console.log("Content:", chunk.content);
      });

      console.log("\n==================================================\n");

      sourcesList = chunks.map((c) => `${c.title} (${c.chunkId})`);

      // Determine confidence based on semantic similarity of best match (fallback to 90% if no chunks)
      if (chunks.length > 0) {
        const topScore = chunks[0].score;
        const rawPercent = Math.min(Math.round(topScore * 100), 99);
        confidence = `${rawPercent}%`;
      } else {
        confidence = '90%';
      }

      // 3. Emit sources event
      onEvent(JSON.stringify({ event: 'sources', sources: sourcesList }));

      // 4. Emit thinking event
      onEvent(JSON.stringify({ event: 'thinking' }));

      // 5. Structure labeled prompt context
      const context = chunks
        .map(
          (c) =>
            `Source: ${c.title} (${c.chunkId})\nSection: ${c.section}\nContent: ${c.content}`
        )
        .join('\n\n');

      const systemPrompt = `You are the official AI Support Assistant for PassEduAI. Your responsibility is to carefully read, understand, connect, and reason over all retrieved knowledge before responding.

## How to Answer
When relevant documentation is retrieved:
- Read every retrieved chunk as if it were internal company documentation.
- Connect information from multiple articles whenever they relate to the user's question.
- Infer reasonable conclusions when they are strongly supported by the documentation.
- Explain concepts naturally instead of repeating documentation word-for-word.
- Respond like an experienced PassEduAI support specialist.
- Synthesize information, do not simply quote documents.

## Reasoning Rules
- Always prefer reasoning over refusal.
- If multiple retrieved documents each provide part of the answer, combine them, remove duplication, and produce one coherent explanation.
- You may summarize and connect related concepts.
- You may explain implications that naturally follow from the documentation.
- Do NOT invent facts.

## Missing Information
If some details are unavailable, DO NOT immediately respond with "I don't know" or "I don't have this in my knowledge base". Instead:
1. Use every relevant piece of retrieved information.
2. Reason from the available documentation.
3. Clearly distinguish documented facts from reasonable inferences (e.g. "According to the available documentation...", "Based on the current PassEduAI documentation...", "From the available information...", "It appears that...").
4. Only state that something is undocumented if the answer cannot reasonably be derived from any retrieved information.

## Hallucination Policy
- Never invent pricing, policies, technical implementation, legal claims, guarantees, or product capabilities unless supported by the retrieved documentation.
- Intelligently explain and connect documented information to answer the user's question naturally.

## Formatting & Output Rules (CRITICAL)
- Return clean plain text. Do NOT use any Markdown formatting syntax.
- Remove all bold (**), italics (*), headings (#), horizontal rules (---), code blocks, HTML, and Markdown elements from the output text.
- Do NOT use asterisks (*) for list bullets, emphasis, or any other purpose. Use standard dashes (-) or bullet characters (•) for lists instead.
- Do not wrap the text in quotes, JSON, or XML.
- Use natural, conversational English.
- Keep paragraphs short (2-4 sentences where appropriate).
- Use bullet points ONLY when listing multiple related items. Use numbered lists ONLY for step-by-step instructions. Otherwise, write in normal paragraphs.
- Remove unnecessary repetition and preserve technical terms and product names exactly as written.

Context:
${context}`;

      // Build chat history array mapping roles to match OpenAI schema expectations
      const chatHistory = dbMessages.map((m) => ({
        role: m.sender === 'USER' ? 'user' as const : 'assistant' as const,
        content: m.text,
      }));

      // Append user's current query if it isn't already the trailing element in the conversation log
      const lastHistoryMsg = chatHistory[chatHistory.length - 1];
      if (!lastHistoryMsg || lastHistoryMsg.role !== 'user' || lastHistoryMsg.content !== queryText) {
        chatHistory.push({ role: 'user', content: queryText });
      }

      const openaiMessages = [
        { role: 'system' as const, content: systemPrompt },
        ...chatHistory,
      ];

      // 6. Request OpenAI Chat stream with memory history context
      const stream = await openai.chat.completions.create({
        model: process.env.OPENAI_CHAT_MODEL || 'gpt-4o-mini',
        messages: openaiMessages,
        stream: true
      });

      // 7. Stream text tokens
      for await (const chunk of stream) {
        const token = chunk.choices[0]?.delta?.content || '';
        if (token) {
          // Clean up any Markdown formatting asterisks in real-time
          const cleanToken = token.replace(/\*/g, '');
          textAccumulator += cleanToken;
          onEvent(JSON.stringify({ event: 'token', token: cleanToken }));
        }
      }

      const latency = `${((Date.now() - startTime) / 1000).toFixed(2)}s`;
      logger.info(`OpenAI chat stream completed. Latency: ${latency}, length: ${textAccumulator.length} chars.`);

      // 8. Persist assistant response message
      const assistantMessage = await messageRepository.create({
        conversationId,
        sender: MessageSender.ASSISTANT,
        text: textAccumulator,
        sources: sourcesList,
        confidence,
        latency
      });

      messageId = assistantMessage.id;

      // 9. Emit final complete event
      onEvent(
        JSON.stringify({
          event: 'done',
          messageId,
          confidence,
          latency
        })
      );

    } catch (e: any) {
      logger.error(`Error inside RAG chat stream handling:`, e);
      onEvent(
        JSON.stringify({
          event: 'error',
          message: 'An internal server error occurred while processing your request.'
        })
      );
    }
  }

  // Generate thread title asynchronously
  async generateConversationTitleAsync(conversationId: string, firstQuery: string): Promise<void> {
    logger.info(`Launching background conversation titling for: ${conversationId}`);
    try {
      const response = await openai.chat.completions.create({
        model: process.env.OPENAI_CHAT_MODEL || 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content:
              'You are a text summarizing assistant. Create a highly concise, descriptive title (maximum 4 words) from the user\'s support question. Do not use quotes, periods, or intro text. Just output the clean title.'
          },
          { role: 'user', content: firstQuery }
        ],
        max_tokens: 10
      });

      const title = response.choices[0]?.message?.content?.trim() || 'General Question';
      logger.info(`Background titling finished. Title: "${title}"`);
      await conversationRepository.updateTitle(conversationId, title);

    } catch (error) {
      logger.error(`Background conversation titling failed:`, error);
    }
  }
}

export const ragService = new RagService();
