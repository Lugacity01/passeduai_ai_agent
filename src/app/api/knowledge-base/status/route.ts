import { NextResponse } from 'next/server';
import { documentService } from '@/services/document.service';
import { logger } from '@/lib/logger';

export async function GET() {
  try {
    const status = await documentService.getStatus();
    return NextResponse.json(status);
  } catch (error) {
    logger.error('Error in status API route:', error);
    return NextResponse.json({ error: 'internal_server_error' }, { status: 500 });
  }
}
