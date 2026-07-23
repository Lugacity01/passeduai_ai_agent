import { prisma } from '@/lib/prisma';
import { MessageSender } from '@prisma/client';

export class MessageRepository {
  async create(data: {
    conversationId: string;
    sender: MessageSender;
    text: string;
    sources?: string[];
    confidence?: string;
    latency?: string;
  }) {
    return prisma.message.create({
      data: {
        conversationId: data.conversationId,
        sender: data.sender,
        text: data.text,
        sources: data.sources || [],
        confidence: data.confidence,
        latency: data.latency,
      },
    });
  }

  async saveFeedback(data: {
    messageId: string;
    userId?: string;
    isPositive: boolean;
    comment?: string;
  }) {
    return prisma.feedback.create({
      data: {
        messageId: data.messageId,
        userId: data.userId || null,
        isPositive: data.isPositive,
        comment: data.comment || null,
      },
    });
  }
}

export const messageRepository = new MessageRepository();
