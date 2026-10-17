// Sweep ALL courses: fix options format + lowercase correctOption in quizzes and exams
const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

const LETTERS = ['a', 'b', 'c', 'd', 'e', 'f'];

function parseOptions(raw) {
  if (raw === null || raw === undefined) return null;
  let opts = raw;
  if (typeof opts === 'string') {
    try { opts = JSON.parse(opts); } catch { return null; }
  }
  if (!Array.isArray(opts) || opts.length === 0) return null;
  return opts;
}

function needsFix(opts, correctOption) {
  const isObjectFormat = typeof opts[0] === 'object' && opts[0] !== null && opts[0].id && opts[0].text;
  const isLowercase = correctOption && correctOption === correctOption.toLowerCase();
  return !(isObjectFormat && isLowercase);
}

function convert(opts) {
  return opts.map((o, i) =>
    typeof o === 'object' && o !== null && o.id && o.text
      ? o
      : { id: LETTERS[i] || String(i), text: String(o) }
  );
}

async function main() {
  let qFixed = 0, eFixed = 0;
  const courses = await p.course.findMany({ select: { id: true, slug: true } });
  console.log(`Sweeping ${courses.length} courses...`);

  for (const course of courses) {
    // Quizzes via lessons
    const lessons = await p.lesson.findMany({
      where: { courseId: course.id },
      include: { quiz: { include: { questions: { where: { type: 'MC' } } } } },
    });
    for (const lesson of lessons) {
      if (!lesson.quiz) continue;
      for (const q of lesson.quiz.questions) {
        const opts = parseOptions(q.options);
        if (!opts) continue;
        if (!needsFix(opts, q.correctOption)) continue;
        await p.quizQuestion.update({
          where: { id: q.id },
          data: { options: JSON.stringify(convert(opts)), correctOption: (q.correctOption || '').toLowerCase() },
        });
        qFixed++;
      }
    }

    // Final exams
    const exam = await p.finalExam.findUnique({
      where: { courseId: course.id },
      include: { questions: { where: { type: 'MC' } } },
    });
    if (exam) {
      for (const q of exam.questions) {
        const opts = parseOptions(q.options);
        if (!opts) continue;
        if (!needsFix(opts, q.correctOption)) continue;
        await p.finalExamQuestion.update({
          where: { id: q.id },
          data: { options: JSON.stringify(convert(opts)), correctOption: (q.correctOption || '').toLowerCase() },
        });
        eFixed++;
      }
    }
  }

  console.log(`Fixed: ${qFixed} quiz questions, ${eFixed} exam questions`);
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
