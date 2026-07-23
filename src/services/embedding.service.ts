import { openai } from '@/lib/openai';
import { logger } from '@/lib/logger';

export class EmbeddingService {
  async generateEmbedding(text: string): Promise<number[]> {
    const startTime = Date.now();
    try {
      const response = await openai.embeddings.create({
        model: process.env.OPENAI_EMBEDDING_MODEL || 'text-embedding-3-small',
        input: text,
      });
      const latency = (Date.now() - startTime) / 1000;
      logger.debug(`OpenAI embedding latency: ${latency}s`);
      return response.data[0].embedding;
    } catch (e) {
      logger.error('Failed to generate embedding from OpenAI:', e);
      throw e;
    }
  }

  // Prepend title context templates for improved retrieval matching
  formatEmbeddingText(data: {
    articleTitle: string;
    section: string;
    chunkTitle: string;
    content: string;
  }): string {
    return `Article: ${data.articleTitle}\nSection: ${data.section}\nTitle: ${data.chunkTitle}\nContent: ${data.content}`;
  }
}

export const embeddingService = new EmbeddingService();
