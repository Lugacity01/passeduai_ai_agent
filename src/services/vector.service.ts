import { prisma } from '@/lib/prisma';
import { logger } from '@/lib/logger';
import { documentRepository } from '@/repositories/document.repository';
import { embeddingService } from './embedding.service';

export interface RetrievedChunk {
  chunkId: string;
  articleId: string;
  title: string;
  section: string;
  slug: string;
  category: string;
  content: string;
  score: number;
}

export class VectorService {
  private cosineSimilarity(vecA: number[], vecB: number[]): number {
    let dotProduct = 0.0;
    let normA = 0.0;
    let normB = 0.0;
    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }
    if (normA === 0.0 || normB === 0.0) return 0.0;
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  private async localCosineSearch(
    queryVector: number[],
    limit: number
  ): Promise<RetrievedChunk[]> {
    const localStartTime = Date.now();
    const chunks = await documentRepository.getActiveChunks();

    const scored = chunks
      .filter((c) => c.confidence !== 'DRAFT')
      .map((c) => {
        const similarity = this.cosineSimilarity(queryVector, c.embedding);
        // Apply search boost weighting: similarity * (1 + searchBoost * 0.05)
        const boostedScore = similarity * (1 + c.searchBoost * 0.05);

        return {
          chunkId: c.chunkId,
          articleId: c.articleId,
          title: c.title,
          section: c.section,
          slug: c.slug,
          category: c.category,
          content: c.content,
          score: boostedScore
        };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    const localLatency = (Date.now() - localStartTime) / 1000;
    logger.info(`Local fallback search completed in ${localLatency}s. Scored ${chunks.length} chunks.`);

    return scored;
  }

  async retrieveRelevantChunks(queryText: string, limit: number = 8): Promise<RetrievedChunk[]> {
    const startTime = Date.now();
    logger.info(`Starting vector semantic search for query: "${queryText}"`);

    // 1. Generate query embedding vector
    const queryVector = await embeddingService.generateEmbedding(queryText);
    const activeDoc = await documentRepository.getActiveDocument();

    if (!activeDoc) {
      logger.warn('No active Knowledge Base indexed. Semantic search returned empty.');
      return [];
    }

    try {
      // 2. Attempt native MongoDB Atlas Vector Search using aggregateRaw
      const indexName = process.env.VECTOR_SEARCH_INDEX || 'vector_index';
      logger.info(`Attempting MongoDB Atlas Vector Search index: "${indexName}"`);

      // MongoDB Atlas $vectorSearch pipeline
      const rawResults = await prisma.documentChunk.aggregateRaw({
        pipeline: [
          {
            $vectorSearch: {
              index: indexName,
              path: 'embedding',
              queryVector: queryVector,
              numCandidates: 100,
              limit: limit * 2 // Fetch more to allow post-filtering DRAFTs
            }
          },
          {
            $project: {
              _id: 1,
              documentId: 1,
              chunkId: 1,
              articleId: 1,
              title: 1,
              section: 1,
              slug: 1,
              category: 1,
              confidence: 1,
              searchBoost: 1,
              content: 1,
              score: { $meta: 'vectorSearchScore' }
            }
          }
        ]
      }) as unknown as any[];

      console.log("Raw Atlas Results:");
      console.dir(rawResults, { depth: null });

      const vectorLatency = (Date.now() - startTime) / 1000;
      logger.info(`MongoDB Atlas Vector Search completed in ${vectorLatency}s`);

      // Filter and score results
      const retrieved = rawResults
        .map((r) => ({
          chunkId: String(r.chunkId),
          articleId: String(r.articleId),
          title: String(r.title),
          section: String(r.section),
          slug: String(r.slug),
          category: String(r.category),
          confidence: String(r.confidence),
          searchBoost: typeof r.searchBoost === 'number' ? r.searchBoost : 1,
          content: String(r.content),
          // Store raw meta score from MongoDB vector index
          score: typeof r.score === 'number' ? r.score : 0.0
        }))
        // Filter out drafts
        .filter((r) => r.confidence !== 'DRAFT')
        // Apply search boost weighting: score * (1 + searchBoost * 0.05)
        .map((r) => ({
          ...r,
          score: r.score * (1 + r.searchBoost * 0.05)
        }))
        // Re-sort after searchBoost has been applied
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);

      if (retrieved.length === 0) {
        logger.warn("Atlas Vector Search returned 0 results. Falling back to local cosine similarity search.");
        return this.localCosineSearch(queryVector, limit);
      }

      return retrieved;

    } catch (error) {
      // 3. Fallback: Cosine similarity in Javascript memory if index does not exist or database fails
      logger.warn(`MongoDB Atlas Vector Search failed or index not found. Using local cosine similarity fallback...`, error);
      return this.localCosineSearch(queryVector, limit);
    }
  }
}

export const vectorService = new VectorService();
