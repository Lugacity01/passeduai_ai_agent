import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { logger } from '@/lib/logger';
import { knowledgeBaseParserService } from './knowledge-base-parser.service';
import { embeddingService } from './embedding.service';
import { documentRepository } from '@/repositories/document.repository';

export class DocumentService {
  private getKbPath(): string {
    return process.env.KNOWLEDGE_BASE_PATH || './knowledge-base/knowledge-base.md';
  }

  private calculateChecksum(filePath: string): string {
    const fileBuffer = fs.readFileSync(filePath);
    return crypto.createHash('md5').update(fileBuffer).digest('hex');
  }

  async reindexKnowledgeBase(): Promise<{ status: string; version?: string; chunksCount?: number; message: string }> {
    const kbPath = path.resolve(this.getKbPath());
    
    logger.info(`Starting Knowledge Base reindex checking file at: ${kbPath}`);

    if (!fs.existsSync(kbPath)) {
      logger.error(`Knowledge Base file not found at path: ${kbPath}`);
      return { status: 'error', message: `Knowledge Base file not found at configuration path: ${kbPath}` };
    }

    const checksum = this.calculateChecksum(kbPath);
    const stats = fs.statSync(kbPath);

    // 1. Check if the checksum is already active in database
    const activeDoc = await documentRepository.getActiveDocument();
    if (activeDoc && activeDoc.checksum === checksum) {
      logger.info('Reindex skipped (checksum match). Current active Knowledge Base is up to date.');
      return {
        status: 'skipped',
        version: activeDoc.version,
        chunksCount: await documentRepository.getActiveChunksCount(),
        message: 'Reindex skipped (checksum match). Current version is already active.'
      };
    }

    // 2. Read and parse markdown file
    const fileContent = fs.readFileSync(kbPath, 'utf8');
    let parsedDoc;
    try {
      parsedDoc = knowledgeBaseParserService.parse(fileContent);
    } catch (e: any) {
      logger.error('Failed to parse Knowledge Base Markdown:', e);
      return { status: 'error', message: `Parsing Validation Failed: ${e.message}` };
    }

    // 3. Create inactive new document version
    logger.info(`Generating index for document "${parsedDoc.title}" Version: ${parsedDoc.version}`);
    const newDoc = await documentRepository.createDocument({
      title: parsedDoc.title,
      slug: parsedDoc.slug,
      version: parsedDoc.version,
      checksum,
      filename: path.basename(kbPath),
      mimeType: 'text/markdown',
      fileSize: stats.size
    });

    try {
      // 4. Generate embeddings for each parsed chunk (context formatted)
      const chunksData: {
        documentId: string;
        articleId: string;
        chunkId: string;
        title: string;
        section: string;
        slug: string;
        category: string;
        confidence: string;
        searchBoost: number;
        audience: string[];
        tags: string[];
        aliases: string[];
        canonicalQuestions: string[];
        related: string[];
        content: string;
        embedding: number[];
      }[] = [];
      const batchSize = 5; // Process in small batches to respect rate limits

      for (let i = 0; i < parsedDoc.chunks.length; i += batchSize) {
        const batch = parsedDoc.chunks.slice(i, i + batchSize);
        
        await Promise.all(batch.map(async (chunk) => {
          // Prepend structured header metadata to embedding string
          const formatStr = embeddingService.formatEmbeddingText({
            articleTitle: parsedDoc.title,
            section: chunk.section,
            chunkTitle: chunk.title,
            content: chunk.content
          });

          logger.info(`Creating vector embedding for chunk: ${chunk.chunkId} (${chunk.title})`);
          const embedding = await embeddingService.generateEmbedding(formatStr);

          chunksData.push({
            documentId: newDoc.id,
            articleId: chunk.articleId,
            chunkId: chunk.chunkId,
            title: chunk.title,
            section: chunk.section,
            slug: chunk.slug,
            category: chunk.category,
            confidence: chunk.confidence,
            searchBoost: chunk.searchBoost,
            audience: chunk.audience,
            tags: chunk.tags,
            aliases: chunk.aliases,
            canonicalQuestions: chunk.canonicalQuestions,
            related: chunk.related,
            content: chunk.content,
            embedding: embedding
          });
        }));
      }

      // 5. Batch insert chunks
      await documentRepository.saveChunks(chunksData);
      logger.info(`Saved ${chunksData.length} vector chunks to database.`);

      // 6. Swap active pointer atomically
      await documentRepository.makeDocumentActive(newDoc.id);
      logger.info(`Swap completed successfully. Version ${parsedDoc.version} is now the active Knowledge Base.`);

      // 7. Cleanup old records
      const deletedDocsCount = await documentRepository.deleteInactiveDocuments();
      logger.info(`Purged ${deletedDocsCount} historical database documentation indexes.`);

      return {
        status: 'success',
        version: parsedDoc.version,
        chunksCount: chunksData.length,
        message: 'Knowledge Base reindexed and swapped successfully.'
      };

    } catch (error: any) {
      logger.error(`Failed during reindexing operation inside document service:`, error);
      // Clean up the failed document container to avoid database pollution
      await documentRepository.deleteInactiveDocuments();
      throw error;
    }
  }

  async getStatus() {
    const activeDoc = await documentRepository.getActiveDocument();
    if (!activeDoc) {
      return {
        status: 'unindexed',
        version: null,
        chunksCount: 0,
        lastUpdated: null,
        message: 'No active Knowledge Base indexed yet.'
      };
    }

    const chunksCount = await documentRepository.getActiveChunksCount();
    return {
      status: 'active',
      version: activeDoc.version,
      checksum: activeDoc.checksum,
      chunksCount,
      lastUpdated: activeDoc.updatedAt,
      message: 'Knowledge Base index is fully operational.'
    };
  }
}

export const documentService = new DocumentService();
