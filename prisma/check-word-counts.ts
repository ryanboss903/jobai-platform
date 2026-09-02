import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

function countWords(html: string): number {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean).length;
}

async function main() {
  const first8 = ['career-readiness', 'cv-interview-mastery', 'digital-marketing', 'ai-literacy', 'data-analytics', 'cybersecurity', 'project-management', 'ai-for-everyone'];
  const courses = await prisma.course.findMany({
    where: { slug: { notIn: first8 } },
    include: { lessons: { orderBy: { order: 'asc' } } },
    orderBy: { createdAt: 'asc' },
  });

  const results: { course: string; lesson: string; words: number; status: string }[] = [];
  let totalWords = 0;
  let underCount = 0;

  for (const course of courses) {
    for (const lesson of course.lessons) {
      const content = lesson.content || '';
      const words = countWords(content);
      totalWords += words;
      const status = words < 1500 ? 'UNDER' : words < 2000 ? 'SHORT' : words > 3500 ? 'LONG' : 'OK';
      if (words < 1500) underCount++;
      results.push({ course: course.slug, lesson: lesson.title, words, status });
    }
  }

  console.log(`\n${'Course'.padEnd(30)} | ${'Lesson'.padEnd(50)} | Words | Status`);
  console.log('-'.repeat(100));

  let lastCourse = '';
  for (const r of results) {
    if (r.course !== lastCourse) {
      console.log('');
      lastCourse = r.course;
    }
    const marker = r.status === 'UNDER' ? ' <<< SHORT' : r.status === 'SHORT' ? ' << LOW' : r.status === 'LONG' ? ' >> LONG' : '';
    console.log(`${r.course.padEnd(30)} | ${r.lesson.padEnd(50)} | ${String(r.words).padStart(5)} | ${r.status}${marker}`);
  }

  const avg = Math.round(totalWords / results.length);
  console.log(`\n${'='.repeat(100)}`);
  console.log(`TOTAL: ${results.length} lessons | ${totalWords.toLocaleString()} total words | ${avg} avg words/lesson`);
  console.log(`UNDER 1500 words: ${underCount} lessons`);
  console.log(`Range: ${Math.min(...results.map(r => r.words))} - ${Math.max(...results.map(r => r.words))} words`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
