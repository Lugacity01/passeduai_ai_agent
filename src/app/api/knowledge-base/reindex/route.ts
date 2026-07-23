import { NextResponse } from 'next/server';
import { documentService } from '@/services/document.service';
import { logger } from '@/lib/logger';

export async function POST() {
  try {
    const result = await documentService.reindexKnowledgeBase();
    if (result.status === 'error') {
      return NextResponse.json({ error: 'reindex_failed', message: result.message }, { status: 500 });
    }
    return NextResponse.json(result);
  } catch (error: any) {
    logger.error('Error in reindex API route:', error);
    return NextResponse.json({ error: 'internal_server_error', message: error.message }, { status: 500 });
  }
}
