import { NextResponse } from 'next/server';
import { z } from 'zod';
import { authService } from '@/services/auth.service';
import { conversationRepository } from '@/repositories/conversation.repository';
import { messageRepository } from '@/repositories/message.repository';
import { ragService } from '@/services/rag.service';
import { MessageSender } from '@prisma/client';
import { logger } from '@/lib/logger';
import { prisma } from '@/lib/prisma';

const chatSchema = z.object({
  text: z.string().min(1),
  conversationId: z.string().optional(),
  visitorId: z.string().optional(),
  editMessageId: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = chatSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: 'invalid_payload', details: result.error.flatten() }, { status: 400 });
    }

    const { text, conversationId: reqConvId, visitorId, editMessageId } = result.data;

    // Resolve user session from headers using Better Auth
    const session = await authService.getSession(request.headers);
    const userId = session?.user?.id || null;

    console.log("\n[API CHAT POST TRACE]");
    console.log("  text:", text);
    console.log("  reqConvId:", reqConvId);
    console.log("  visitorId:", visitorId);
    console.log("  session userId:", userId);

    if (!userId && !visitorId) {
      return NextResponse.json({ error: 'missing_session', message: 'A visitorId or userId is required.' }, { status: 400 });
    }

    // Enforce guest message limit across all visitor conversations
    if (!userId && visitorId) {
      const guestLimit = parseInt(process.env.FREE_GUEST_LIMIT || '5', 10);
      const guestMessages = await prisma.message.findMany({
        where: {
          conversation: {
            visitorId: visitorId
          },
          sender: MessageSender.USER
        },
        include: {
          conversation: {
            select: {
              userId: true
            }
          }
        }
      });
      const guestMessagesCount = guestMessages.filter(m => !m.conversation.userId).length;
      
      console.log(`  [Limit Check] visitorId: ${visitorId}`);
      console.log(`  [Limit Check] guestLimit: ${guestLimit}`);
      console.log(`  [Limit Check] guestMessagesCount: ${guestMessagesCount}`);
      console.log(`  [Limit Check] blocked? ${guestMessagesCount >= guestLimit}`);

      if (guestMessagesCount >= guestLimit) {
        logger.info(`Guest message limit of ${guestLimit} reached for visitorId: ${visitorId}`);
        return NextResponse.json({
          error: 'limit_reached',
          message: 'Sign in with Google to continue chatting, save your conversation history, and access your chats across devices.'
        }, { status: 403 });
      }
    }

    let conversationId = reqConvId;
    let isNewConversation = !conversationId;

    // If conversation ID is provided, verify access permissions
    if (conversationId) {
      const conv = await conversationRepository.findById(conversationId);
      if (!conv) {
        return NextResponse.json({ error: 'not_found', message: 'Conversation not found.' }, { status: 404 });
      }

      // Check ownership
      if (userId && conv.userId !== userId) {
        // Migrate visitor conversation if visitor IDs match
        if (conv.visitorId === visitorId && !conv.userId) {
          await conversationRepository.associateVisitorWithUser(visitorId!, userId);
        } else {
          return NextResponse.json({ error: 'unauthorized', message: 'Unauthorized access to conversation.' }, { status: 403 });
        }
      } else if (!userId && conv.visitorId !== visitorId) {
        return NextResponse.json({ error: 'unauthorized', message: 'Unauthorized access.' }, { status: 403 });
      }
    } else {
      const newConv = await conversationRepository.create({
        title: 'New Chat',
        visitorId: userId ? undefined : visitorId,
        userId: userId || undefined
      });
      conversationId = newConv.id;
      isNewConversation = true;
    }

    if (editMessageId && conversationId) {
      const targetMessage = await prisma.message.findUnique({
        where: { id: editMessageId }
      });
      if (targetMessage) {
        // Update the target message with edited text content
        await prisma.message.update({
          where: { id: editMessageId },
          data: { text }
        });
        // Clear all downstream responses in this conversation log
        await prisma.message.deleteMany({
          where: {
            conversationId: conversationId,
            createdAt: { gt: targetMessage.createdAt }
          }
        });
      }
    } else {
      // Save user query
      await messageRepository.create({
        conversationId: conversationId!,
        sender: MessageSender.USER,
        text
      });

      // Start background title generation asynchronously if it's a new conversation
      if (isNewConversation) {
        ragService.generateConversationTitleAsync(conversationId!, text).catch((err) => {
          logger.error(`Error in async title generation:`, err);
        });
      }
    }

    // Set up ReadableStream for NDJSON events
    const encoder = new TextEncoder();
    const customReadable = new ReadableStream({
      async start(controller) {
        // Stream the resolved conversation ID immediately
        controller.enqueue(encoder.encode(JSON.stringify({ event: 'conversationId', conversationId }) + '\n'));

        await ragService.handleChatStream(text, conversationId!, (eventJson) => {
          controller.enqueue(encoder.encode(eventJson + '\n'));
        });
        controller.close();
      }
    });

    return new Response(customReadable, {
      headers: {
        'Content-Type': 'application/x-ndjson',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error) {
    logger.error('Error in chat API route:', error);
    return NextResponse.json({ error: 'internal_server_error', message: 'An internal error occurred.' }, { status: 500 });
  }
}
