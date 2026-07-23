import { NextResponse } from 'next/server';
import { z } from 'zod';
import { authService } from '@/services/auth.service';
import { messageRepository } from '@/repositories/message.repository';
import { logger } from '@/lib/logger';

const feedbackSchema = z.object({
  messageId: z.string().min(1),
  isPositive: z.boolean(),
  comment: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = feedbackSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: 'invalid_payload', details: result.error.flatten() }, { status: 400 });
    }

    const { messageId, isPositive, comment } = result.data;

    // Optional user session context
    const session = await authService.getSession(request.headers);
    const userId = session?.user?.id || undefined;

    const feedback = await messageRepository.saveFeedback({
      messageId,
      userId,
      isPositive,
      comment
    });

    logger.info(`Feedback submitted for message: ${messageId}, isPositive: ${isPositive}`);
    return NextResponse.json({ success: true, feedbackId: feedback.id });

  } catch (error) {
    logger.error('Error in feedback API route:', error);
    return NextResponse.json({ error: 'internal_server_error' }, { status: 500 });
  }
}
