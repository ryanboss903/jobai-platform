const { PrismaClient } = require("@prisma/client");
const { execSync } = require("child_process");

execSync("export $(grep DATABASE_URL .env | xargs)", { cwd: __dirname + "/..", stdio: "inherit" });

const prisma = new PrismaClient();

async function main() {
  const courseId = "d6d6914c-ffe3-49b0-b8fd-1c7e4b18f759";

  // Total lessons in the merged course
  const TOTAL_LESSONS = 24;

  // Find all certificates for this course
  const certs = await prisma.certificate.findMany({
    where: { courseId },
    include: { user: true },
  });

  console.log(`Found ${certs.length} certificate(s) for career-readiness course.\n`);

  const toDelete = [];

  for (const cert of certs) {
    // Count lessons completed by this user for this course
    const completedCount = await prisma.lessonProgress.count({
      where: {
        enrollment: {
          userId: cert.userId,
          courseId,
        },
        completed: true,
      },
    });

    if (completedCount < TOTAL_LESSONS) {
      toDelete.push({ cert, completedCount });
    }
  }

  console.log(`${toDelete.length} certificate(s) to invalidate (< ${TOTAL_LESSONS} lessons completed).\n`);

  for (const { cert, completedCount } of toDelete) {
    console.log(
      `User: ${cert.user.email} (${cert.userId}) | Cert: ${cert.certificateNumber} | Lessons completed: ${completedCount}/${TOTAL_LESSONS}`
    );

    // Delete certificate
    await prisma.certificate.delete({ where: { id: cert.id } });
    console.log(`  - Deleted certificate ${cert.certificateNumber}`);

    // Clear certificateId from enrollment
    const updated = await prisma.courseEnrollment.updateMany({
      where: { userId: cert.userId, courseId, certificateId: cert.id },
      data: { certificateId: null },
    });
    console.log(`  - Cleared certificateId from ${updated.count} enrollment(s)\n`);
  }

  const kept = certs.length - toDelete.length;
  console.log(`Done. Deleted ${toDelete.length} certificate(s), kept ${kept}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
