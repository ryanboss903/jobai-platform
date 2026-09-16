const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const GENERIC_OPEN_PATTERNS = [
  /^explain the most important concept from this lesson/i,
  /^what is one thing from this lesson that you found surprising/i,
  /^describe how you would teach the main concept/i,
  /^what is the most important thing you learned/i,
  /^how would you apply what you learned/i,
  /^what surprised you/i,
  /^explain the key concept/i,
  /^describe the main idea/i,
];

const OPTION_PATTERN = /^Option [A-Z]$/;

function isBadOption(optText) {
  return OPTION_PATTERN.test(optText.trim());
}

function isOpenGeneric(text) {
  return GENERIC_OPEN_PATTERNS.some((p) => p.test(text.trim()));
}

async function main() {
  const courses = await prisma.course.findMany({
    where: { published: true },
    include: {
      lessons: {
        include: {
          quiz: {
            include: {
              questions: true,
            },
          },
        },
        orderBy: { order: "asc" },
      },
    },
    orderBy: { createdAt: "asc" },
  });

  const SLUGS_TO_DETAIL = new Set(["project-management", "ai-for-everyone"]);
  const results = [];

  for (const course of courses) {
    const lessonCount = course.lessons.length;
    let mcCount = 0;
    let badMcCount = 0;
    let openCount = 0;
    let genericOpenCount = 0;
    const badQuestions = [];

    for (const lesson of course.lessons) {
      if (!lesson.quiz) continue;
      for (const q of lesson.quiz.questions) {
        if (q.type === "MC") {
          mcCount++;
          let isBad = false;
          const opts = Array.isArray(q.options)
            ? q.options
            : typeof q.options === "string"
              ? JSON.parse(q.options)
              : [];
          const badOpts = opts.filter((o) => isBadOption(o.text || o.label || ""));
          if (badOpts.length > 0) {
            badMcCount++;
            isBad = true;
            badQuestions.push({
              lesson: lesson.title,
              question: q.question,
              issue: `Placeholder options: ${badOpts.map((o) => o.text || o.label).join(", ")}`,
              type: "MC",
            });
          }
        } else if (q.type === "OPEN") {
          openCount++;
          if (isOpenGeneric(q.question)) {
            genericOpenCount++;
            badQuestions.push({
              lesson: lesson.title,
              question: q.question,
              issue: "Generic open-ended question",
              type: "OPEN",
            });
          }
        }
      }
    }

    results.push({
      slug: course.slug,
      lessonCount,
      mcCount,
      badMcCount,
      openCount,
      genericOpenCount,
      badQuestions,
    });
  }

  // Print summary
  console.log("=".repeat(100));
  console.log("QUIZ QUALITY AUDIT – PUBLISHED COURSES");
  console.log("=".repeat(100));
  console.log(
    "Slug".padEnd(30) +
      "Lessons".padStart(8) +
      "MC".padStart(6) +
      "BadMC".padStart(7) +
      "Open".padStart(7) +
      "GenOpen".padStart(9)
  );
  console.log("-".repeat(100));

  for (const r of results) {
    console.log(
      r.slug.padEnd(30) +
        String(r.lessonCount).padStart(8) +
        String(r.mcCount).padStart(6) +
        String(r.badMcCount).padStart(7) +
        String(r.openCount).padStart(7) +
        String(r.genericOpenCount).padStart(9)
    );
  }

  console.log("-".repeat(100));

  // Totals
  const total = results.reduce(
    (acc, r) => ({
      lessons: acc.lessons + r.lessonCount,
      mc: acc.mc + r.mcCount,
      badMc: acc.badMc + r.badMcCount,
      open: acc.open + r.openCount,
      genOpen: acc.genOpen + r.genericOpenCount,
    }),
    { lessons: 0, mc: 0, badMc: 0, open: 0, genOpen: 0 }
  );
  console.log(
    "TOTAL".padEnd(30) +
      String(total.lessons).padStart(8) +
      String(total.mc).padStart(6) +
      String(total.badMc).padStart(7) +
      String(total.open).padStart(7) +
      String(total.genOpen).padStart(9)
  );
  console.log("=".repeat(100));

  // Detailed listing for specific courses
  for (const r of results) {
    if (SLUGS_TO_DETAIL.has(r.slug) && r.badQuestions.length > 0) {
      console.log();
      console.log(`BAD QUESTIONS for "${r.slug}":`);
      console.log("-".repeat(80));
      for (const bq of r.badQuestions) {
        console.log(`  [${bq.type}] Lesson: ${bq.lesson}`);
        console.log(`    Q: ${bq.question}`);
        console.log(`    Issue: ${bq.issue}`);
        console.log();
      }
    }
  }

  await prisma.$disconnect();
}

main().catch(async (e) => {
  console.error(e);
  await prisma.$disconnect();
  process.exit(1);
});
