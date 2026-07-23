import { auth } from '@/lib/auth';
import { conversationRepository } from '@/repositories/conversation.repository';
import { logger } from '@/lib/logger';

export class AuthService {
  async getSession(headers: Headers) {
    try {
      const session = await auth.api.getSession({
        headers: headers,
      });
      return session;
    } catch (e) {
      logger.error('Error fetching session in AuthService:', e);
      return null;
    }
  }

  async linkGuestConversations(visitorId: string, userId: string) {
    logger.info(`Linking guest conversations for visitor: ${visitorId} to user: ${userId}`);
    try {
      const result = await conversationRepository.associateVisitorWithUser(visitorId, userId);
      logger.info(`Successfully linked ${result.count} conversations.`);
      return result;
    } catch (e) {
      logger.error('Failed to link guest conversations:', e);
      throw e;
    }
  }
}

export const authService = new AuthService();
