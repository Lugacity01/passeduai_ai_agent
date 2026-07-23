import { prisma } from '@/lib/prisma';

export class DocumentRepository {
  async getActiveDocument() {
    return prisma.knowledgeDocument.findFirst({
      where: { isActive: true },
    });
  }

  async findByChecksum(checksum: string) {
    return prisma.knowledgeDocument.findFirst({
      where: { checksum },
    });
  }

  async createDocument(data: {
    title: string;
    slug: string;
    version: string;
    checksum: string;
    filename: string;
    mimeType: string;
    fileSize: number;
  }) {
    return prisma.knowledgeDocument.create({
      data: {
        ...data,
        isActive: false, // Default to inactive until reindexing completes successfully
      },
    });
  }

  async saveChunks(chunks: {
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
  }[]) {
    return prisma.documentChunk.createMany({
      data: chunks,
    });
  }

  async makeDocumentActive(id: string) {
    // 1. Set all other documents to inactive
    await prisma.knowledgeDocument.updateMany({
      where: { id: { not: id } },
      data: { isActive: false },
    });

    // 2. Set this document to active
    return prisma.knowledgeDocument.update({
      where: { id },
      data: { isActive: true },
    });
  }

  async deleteInactiveDocuments() {
    // 1. Find all documents that are NOT active
    const inactiveDocs = await prisma.knowledgeDocument.findMany({
      where: { isActive: false },
      select: { id: true },
    });

    const inactiveIds = inactiveDocs.map((d) => d.id);

    if (inactiveIds.length === 0) return 0;

    // 2. Delete document records (cascade deletes chunks automatically via relation fields configuration)
    const result = await prisma.knowledgeDocument.deleteMany({
      where: { id: { in: inactiveIds } },
    });

    return result.count;
  }

  async getChunksCount() {
    return prisma.documentChunk.count();
  }

  async getActiveChunksCount() {
    const activeDoc = await this.getActiveDocument();
    if (!activeDoc) return 0;

    return prisma.documentChunk.count({
      where: { documentId: activeDoc.id },
    });
  }

  async getActiveChunks() {
    const activeDoc = await this.getActiveDocument();
    if (!activeDoc) return [];

    return prisma.documentChunk.findMany({
      where: { documentId: activeDoc.id },
    });
  }
}

export const documentRepository = new DocumentRepository();
