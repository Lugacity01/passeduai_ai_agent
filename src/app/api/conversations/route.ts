import { NextResponse } from 'next/server';
import { authService } from '@/services/auth.service';
import { conversationRepository } from '@/repositories/conversation.repository';
import { logger } from '@/lib/logger';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const visitorId = searchParams.get('visitorId');

    const session = await authService.getSession(request.headers);
    const userId = session?.user?.id || null;

    // Single conversation fetch with message history
    if (id) {
      const conv = await conversationRepository.findById(id);
      if (!conv) {
        return NextResponse.json({ error: 'not_found', message: 'Conversation not found.' }, { status: 404 });
      }

      // Check authorization
      if (userId && conv.userId !== userId) {
        if (conv.visitorId === visitorId && !conv.userId) {
          await conversationRepository.associateVisitorWithUser(visitorId!, userId);
        } else {
          return NextResponse.json({ error: 'unauthorized', message: 'Unauthorized access.' }, { status: 403 });
        }
      } else if (!userId && conv.visitorId !== visitorId) {
        return NextResponse.json({ error: 'unauthorized', message: 'Unauthorized access.' }, { status: 403 });
      }

      return NextResponse.json(conv);
    }

    // List conversations
    if (userId) {
      // If signed in, link visitorId chats if passed
      if (visitorId) {
        await authService.linkGuestConversations(visitorId, userId);
      }
      const list = await conversationRepository.listByUserId(userId);
      return NextResponse.json(list);
    } else if (visitorId) {
      const list = await conversationRepository.listByVisitorId(visitorId);
      return NextResponse.json(list);
    } else {
      return NextResponse.json([]);
    }

  } catch (error) {
    logger.error('Error in conversations GET API:', error);
    return NextResponse.json({ error: 'internal_server_error' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const visitorId = searchParams.get('visitorId');

    if (!id) {
      return NextResponse.json({ error: 'missing_id', message: 'Conversation id is required.' }, { status: 400 });
    }

    const session = await authService.getSession(request.headers);
    const userId = session?.user?.id || null;

    const conv = await conversationRepository.findById(id);
    if (!conv) {
      return NextResponse.json({ error: 'not_found', message: 'Conversation not found.' }, { status: 404 });
    }

    // Verify delete authorization
    if (userId && conv.userId !== userId) {
      return NextResponse.json({ error: 'unauthorized', message: 'Unauthorized access.' }, { status: 403 });
    } else if (!userId && conv.visitorId !== visitorId) {
      return NextResponse.json({ error: 'unauthorized', message: 'Unauthorized access.' }, { status: 403 });
    }

    await conversationRepository.delete(id);
    logger.info(`Conversation ${id} deleted successfully.`);
    return NextResponse.json({ success: true, message: 'Conversation deleted.' });

  } catch (error) {
    logger.error('Error in conversations DELETE API:', error);
    return NextResponse.json({ error: 'internal_server_error' }, { status: 500 });
  }
}
