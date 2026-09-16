const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

(async () => {
  const courses = await p.course.findMany({
    where: { published: true },
    include: {
      lessons: {
        include: {
          quiz: {
            include: { questions: true }
          }
        },
        orderBy: { order: 'asc' }
      },
      finalExam: { include: { questions: true } }
    },
    orderBy: { createdAt: 'asc' }
  });

  for (const c of courses) {
    let mcBad = 0;
    let openBad = 0;
    let totalMc = 0;
    let totalOpen = 0;

    for (const l of c.lessons) {
      if (!l.quiz) continue;
      for (const q of l.quiz.questions) {
        if (q.type === 'MC') {
          totalMc++;
          const opts = typeof q.options === 'string' ? JSON.parse(q.options) : (q.options || []);
          const texts = opts.map(o => (o.text || '').trim());
          const genericOpts = texts.filter(t => /^option\s+[a-d]$/i.test(t));
          if (genericOpts.length >= 2) mcBad++;
        } else {
          totalOpen++;
          const t = q.question.toLowerCase();
          const isGeneric = t.includes('explain the most important concept') ||
                           t.includes('what is one thing') ||
                           t.includes('describe how you would teach');
          if (isGeneric) openBad++;
        }
      }
    }

    const examQs = c.finalExam ? c.finalExam.questions.length : 0;
    console.log(c.slug + ' | L:' + c.lessons.length + ' | MC:' + totalMc + '(' + mcBad + ' bad) OPEN:' + totalOpen + '(' + openBad + ' bad) | exam:' + examQs);
  }
  await p.$disconnect();
})();
