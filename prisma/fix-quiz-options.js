// Fix L17-24 quiz options format: plain strings -> {id, text} objects, uppercase -> lowercase correctOption
const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

async function main() {
  const course = await p.course.findUnique({ where: { slug: 'career-readiness' } });
  const lessons = await p.lesson.findMany({
    where: { courseId: course.id, order: { gte: 17 } },
    include: { quiz: { include: { questions: true } } },
  });

  let fixed = 0;
  for (const lesson of lessons) {
    if (!lesson.quiz) continue;
    for (const q of lesson.quiz.questions) {
      if (q.type !== 'MC') continue;

      // Parse existing options (plain string array or already-object array)
      let opts = q.options;
      if (typeof opts === 'string') {
        try { opts = JSON.parse(opts); } catch { opts = null; }
      }
      if (!Array.isArray(opts)) continue;

      // If already in {id, text} format with lowercase ids, skip
      const isObjectFormat = opts.length > 0 && typeof opts[0] === 'object' && opts[0].id && opts[0].text;
      const isLowercaseCorrect = q.correctOption && q.correctOption === q.correctOption.toLowerCase();

      if (isObjectFormat && isLowercaseCorrect) continue;

      // Convert plain strings to {id, text}
      const converted = opts.map((o, i) => {
        if (typeof o === 'object' && o.id && o.text) return { id: o.id, text: o.text };
        return { id: ['a', 'b', 'c', 'd', 'e'][i] || String(i), text: String(o) };
      });

      // Lowercase the correctOption
      const correctLower = (q.correctOption || '').toLowerCase();

      await p.quizQuestion.update({
        where: { id: q.id },
        data: {
          options: JSON.stringify(converted),
          correctOption: correctLower,
        },
      });
      fixed++;
    }
  }

  console.log(`Fixed ${fixed} questions`);

  // Verify
  const verify = await p.lesson.findFirst({
    where: { courseId: course.id, order: 17 },
    include: { quiz: { include: { questions: { orderBy: { order: 'asc' } } } } },
  });
  const q1 = verify.quiz.questions[0];
  const parsed = typeof q1.options === 'string' ? JSON.parse(q1.options) : q1.options;
  console.log('L17 Q1 now:', JSON.stringify(parsed).substring(0, 150));
  console.log('correctOption:', q1.correctOption);
  console.log(parsed[0].id === 'a' && parsed[0].text && q1.correctOption === q1.correctOption.toLowerCase() ? 'FORMAT OK' : 'STILL BROKEN');

  await p.$disconnect();
}

async function runWithRetry() {
  for (let i = 1; i <= 3; i++) {
    try { await main(); return; }
    catch (e) {
      console.error(`Attempt ${i} failed: ${e.message.substring(0, 120)}`);
      if (i < 3) { await new Promise(r => setTimeout(r, 8000)); } else { process.exit(1); }
    }
  }
}

runWithRetry();
