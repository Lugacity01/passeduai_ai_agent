import matter from 'gray-matter';
import { logger } from '@/lib/logger';

export interface ParsedChunk {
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
}

export interface ParsedDocument {
  title: string;
  slug: string;
  version: string;
  chunks: ParsedChunk[];
}

export class KnowledgeBaseParserService {
  parse(markdownContent: string): ParsedDocument {
    logger.info('Starting Knowledge Base Markdown parsing...');

    // Split by the boundary between articles: "---" followed by optional category headers and another "---"
    const parts = markdownContent.split(/\n---\s*\n(?:\s*##[^\n]+\n\s*)?---\n/);
    logger.info(`Found ${parts.length} raw blocks in markdown file.`);

    const parsedChunks: ParsedChunk[] = [];
    let firstArticleVersion = '1.0.0';

    for (let i = 0; i < parts.length; i++) {
      const block = parts[i].trim();
      if (!block) continue;

      // Filter: only process blocks containing structural article metadata
      if (!block.startsWith('id: KB-') && !block.includes('id: KB-')) {
        continue;
      }

      // Find the inner "---" dividing the YAML metadata from the content body
      const firstDash = block.indexOf('---');
      let frontmatterStr = '';
      let contentStr = '';

      if (firstDash !== -1) {
        frontmatterStr = block.substring(0, firstDash).trim();
        contentStr = block.substring(firstDash + 3).trim();
      } else {
        frontmatterStr = block;
      }

      // Clean up spacing typos in metadata lists like "aliases:[]" to prevent YAML errors
      const cleanedFmStr = frontmatterStr.replace(/(\w+):\s*\[\s*\]/g, '$1: []');

      let meta;
      try {
        const fm = matter(`---\n${cleanedFmStr}\n---`);
        meta = fm.data;
      } catch (err: any) {
        throw new Error(`YAML Parsing Exception in block ${i}: ${err.message}. Block snippet: ${frontmatterStr.substring(0, 150)}`);
      }

      // Capture version from the first article parsed
      if (meta.version && parsedChunks.length === 0) {
        firstArticleVersion = String(meta.version);
      }

      // Validate core article schema fields
      if (!meta.id) throw new Error(`Validation Error in block ${i}: Missing "id".`);
      if (!meta.title) throw new Error(`Validation Error in article ${meta.id}: Missing "title".`);
      if (!meta.slug) throw new Error(`Validation Error in article ${meta.id}: Missing "slug".`);
      if (!meta.category) throw new Error(`Validation Error in article ${meta.id}: Missing "category".`);
      if (!meta.confidence) throw new Error(`Validation Error in article ${meta.id}: Missing "confidence".`);

      // Partition content body into H3 chunk blocks
      const chunkBlocks = contentStr.split(/(?=^###\s+)/m);

      for (const chunkBlock of chunkBlocks) {
        const trimmedBlock = chunkBlock.trim();
        if (!trimmedBlock || !trimmedBlock.includes('chunk_id:')) continue;

        // Extract chunk ID
        const chunkIdMatch = trimmedBlock.match(/chunk_id:\s*([^\r\n` ]+)/);
        if (!chunkIdMatch) {
          logger.warn(`Failed to match chunkId in block starting with: ${trimmedBlock.substring(0, 100)}`);
          continue;
        }
        const chunkId = chunkIdMatch[1].trim();

        // Extract section title
        const sectionMatch = trimmedBlock.match(/^###\s+([^\r\n]+)/);
        const section = sectionMatch ? sectionMatch[1].trim() : 'General';

        // Extract semantic body content (strip headers and chunk_id)
        const chunkContent = trimmedBlock
          .replace(/^###\s+[^\r\n]+/m, '')
          .replace(/`?chunk_id:\s*[^`\r\n]+`?/g, '')
          .trim();

        if (!chunkContent) {
          throw new Error(`Validation Error in chunk ${chunkId}: Content body is empty.`);
        }

        parsedChunks.push({
          articleId: String(meta.id),
          chunkId,
          title: String(meta.title),
          section,
          slug: String(meta.slug),
          category: String(meta.category),
          confidence: String(meta.confidence),
          searchBoost: typeof meta.search_boost === 'number' ? meta.search_boost : 5,
          audience: Array.isArray(meta.audience) ? meta.audience.map(String) : [],
          tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
          aliases: Array.isArray(meta.aliases) ? meta.aliases.map(String) : [],
          canonicalQuestions: Array.isArray(meta.canonical_questions) ? meta.canonical_questions.map(String) : [],
          related: Array.isArray(meta.related) ? meta.related.map(String) : [],
          content: chunkContent,
        });
      }
    }

    logger.info(`Successfully parsed ${parsedChunks.length} chunks from Knowledge Base.`);

    return {
      title: 'PassEduAI Knowledge Base',
      slug: 'passeduai-kb',
      version: firstArticleVersion,
      chunks: parsedChunks,
    };
  }
}

export const knowledgeBaseParserService = new KnowledgeBaseParserService();
