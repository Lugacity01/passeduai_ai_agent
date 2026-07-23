import { prisma } from '@/lib/prisma';

export class ConversationRepository {
  async listByUserId(userId: string) {
    return prisma.conversation.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async listByVisitorId(visitorId: string) {
    return prisma.conversation.findMany({
      where: { visitorId, userId: null },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async countByVisitorId(visitorId: string) {
    return prisma.conversation.count({
      where: { visitorId, userId: null },
    });
  }

  async findById(id: string) {
    return prisma.conversation.findUnique({
      where: { id },
      include: {
        messages: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });
  }

  async create(data: { title: string; visitorId?: string; userId?: string }) {
    return prisma.conversation.create({
      data,
    });
  }

  async updateTitle(id: string, title: string) {
    return prisma.conversation.update({
      where: { id },
      data: { title },
    });
  }

  async associateVisitorWithUser(visitorId: string, userId: string) {
    return prisma.conversation.updateMany({
      where: { visitorId, userId: null },
      data: { userId },
    });
  }

  async delete(id: string) {
    return prisma.conversation.delete({
      where: { id },
    });
  }
}

export const conversationRepository = new ConversationRepository();
