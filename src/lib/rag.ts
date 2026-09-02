import { prisma } from './prisma';

export interface CourseChunk {
  courseId: string;
  courseName: string;
  courseSlug: string;
  lessonId: string;
  lessonTitle: string;
  lessonOrder: number;
  content: string;
  summary: string;
}

let cachedChunks: CourseChunk[] | null = null;
let cacheTime = 0;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

function extractText(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

export async function loadCourseChunks(): Promise<CourseChunk[]> {
  const now = Date.now();
  if (cachedChunks && (now - cacheTime) < CACHE_TTL) return cachedChunks;

  try {
    const courses = await prisma.course.findMany({
      take: 10,
      include: {
        lessons: {
          take: 3,
          orderBy: { order: 'asc' },
          select: {
            id: true,
            title: true,
            order: true,
            content: true,
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });

    const chunks: CourseChunk[] = [];

    for (const course of courses) {
      for (const lesson of course.lessons) {
        const plainText = extractText(lesson.content);
        const summary = plainText.slice(0, 800);
        chunks.push({
          courseId: course.id,
          courseName: course.title,
          courseSlug: course.slug,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          lessonOrder: lesson.order,
          content: plainText,
          summary,
        });
      }
    }

    cachedChunks = chunks;
    cacheTime = now;
    return chunks;
  } catch (err) {
    console.warn('RAG: Failed to load course chunks:', err);
    return cachedChunks || [];
  }
}

function tokenize(text: string): string[] {
  return text.toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2);
}

function scoreRelevance(queryTokens: string[], text: string): number {
  const textTokens = new Set(tokenize(text));
  let score = 0;
  for (const token of queryTokens) {
    if (textTokens.has(token)) score += 2;
    for (const tt of textTokens) {
      if (tt.includes(token) || token.includes(tt)) score += 1;
    }
  }
  return score;
}

export async function retrieveRelevantContent(
  query: string,
  topK: number = 5
): Promise<CourseChunk[]> {
  const chunks = await loadCourseChunks();
  if (chunks.length === 0) return [];

  const queryTokens = tokenize(query);

  const scored = chunks.map(chunk => {
    const titleScore = scoreRelevance(queryTokens, chunk.lessonTitle) * 3;
    const courseScore = scoreRelevance(queryTokens, chunk.courseName) * 2;
    const contentScore = scoreRelevance(queryTokens, chunk.content.slice(0, 2000));
    return { chunk, score: titleScore + courseScore + contentScore };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK).filter(s => s.score > 0).map(s => s.chunk);
}

export function buildRAGContext(chunks: CourseChunk[]): string {
  if (chunks.length === 0) return '';

  const contextParts = chunks.map(c =>
    `[Course: ${c.courseName} → Lesson ${c.lessonOrder}: ${c.lessonTitle}]\n${c.summary}`
  );

  return `\n\nRELEVANT COURSE CONTENT (use this to answer accurately):\n${contextParts.join('\n\n---\n\n')}`;
}
