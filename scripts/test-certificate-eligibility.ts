import { PrismaClient } from '@prisma/client';
import { calculateCourseEligibilityAndProgress, syncEnrollmentProgress } from '../src/lib/course-progress';

const prisma = new PrismaClient();

async function runEligibilityTests() {
  console.log('\n================================================================');
  console.log('🧪 RUNNING LMS PROGRESS & CERTIFICATE ELIGIBILITY TEST SUITE');
  console.log('================================================================\n');

  try {
    // 1. Fetch Career Readiness course
    const course = await prisma.course.findUnique({
      where: { slug: 'career-readiness' },
      include: {
        lessons: {
          orderBy: { order: 'asc' },
          include: { quiz: true },
        },
        finalExam: true,
      },
    });

    if (!course) {
      throw new Error('Course "career-readiness" not found in database.');
    }

    console.log(`📘 Target Course: "${course.title}" (${course.slug})`);
    console.log(`   • Total Lessons: ${course.lessons.length}`);
    console.log(`   • Quizzes Configured: ${course.lessons.filter(l => l.quiz).length}`);
    console.log(`   • Final Exam Configured: ${course.finalExam ? 'Yes (' + course.finalExam.title + ')' : 'No'}\n`);

    // 2. Setup Test User
    const testClerkId = 'test_clerk_student_eligibility_qa';
    let user = await prisma.user.upsert({
      where: { clerkId: testClerkId },
      update: {},
      create: {
        clerkId: testClerkId,
        email: 'student.eligibility.qa@example.com',
        name: 'QA Test Learner',
        role: 'STUDENT',
      },
    });

    console.log(`👤 Test Learner: "${user.name}" (ID: ${user.id})\n`);

    // Helper to reset user's course progress
    async function resetCourseData() {
      // Delete certificate
      await prisma.certificate.deleteMany({
        where: { userId: user.id, courseId: course!.id },
      });

      // Delete final exam attempts
      if (course?.finalExam) {
        await prisma.finalExamAttempt.deleteMany({
          where: { userId: user.id, examId: course.finalExam.id },
        });
      }

      // Delete quiz attempts
      for (const lesson of course!.lessons) {
        if (lesson.quiz) {
          await prisma.quizAttempt.deleteMany({
            where: { userId: user.id, quizId: lesson.quiz.id },
          });
        }
      }

      // Delete lesson progress
      const enrollment = await prisma.courseEnrollment.findUnique({
        where: { userId_courseId: { userId: user.id, courseId: course!.id } },
      });
      if (enrollment) {
        await prisma.lessonProgress.deleteMany({
          where: { enrollmentId: enrollment.id },
        });
        await prisma.courseEnrollment.update({
          where: { id: enrollment.id },
          data: { progress: 0, completedAt: null, certificateId: null },
        });
      } else {
        await prisma.courseEnrollment.create({
          data: { userId: user.id, courseId: course!.id, progress: 0 },
        });
      }
    }

    // ─────────────────────────────────────────────────────────────────
    // TEST 1: New Enrollment (0 lessons, 0 quizzes, 0 exam)
    // ─────────────────────────────────────────────────────────────────
    console.log('----------------------------------------------------------------');
    console.log('TEST 1: New Enrollment (0% Progress)');
    console.log('----------------------------------------------------------------');
    await resetCourseData();

    const t1 = await calculateCourseEligibilityAndProgress(user.id, course.id);
    console.log(`• Progress Percentage: ${t1.progressPercentage}%`);
    console.log(`• Eligible for Certificate: ${t1.isEligibleForCertificate}`);
    console.log(`• Missing Lessons Count: ${t1.missingLessons.length}/${t1.totalLessons}`);
    console.log(`• Actionable Notification: "${t1.actionableMessages[0]}"`);

    if (t1.progressPercentage === 0 && !t1.isEligibleForCertificate && t1.missingLessons.length === t1.totalLessons) {
      console.log('✅ TEST 1 PASSED: Certificate correctly denied, progress is 0%, specific notifications generated.\n');
    } else {
      throw new Error('❌ TEST 1 FAILED');
    }

    // ─────────────────────────────────────────────────────────────────
    // TEST 2: Complete All Lessons ONLY (No Quizzes, No Exam)
    // ─────────────────────────────────────────────────────────────────
    console.log('----------------------------------------------------------------');
    console.log('TEST 2: Complete All Lessons ONLY (Minus Quizzes & Final Exam)');
    console.log('----------------------------------------------------------------');
    const enrollment = await prisma.courseEnrollment.findUniqueOrThrow({
      where: { userId_courseId: { userId: user.id, courseId: course.id } },
    });

    // Mark all lessons completed
    for (const lesson of course.lessons) {
      await prisma.lessonProgress.upsert({
        where: { enrollmentId_lessonId: { enrollmentId: enrollment.id, lessonId: lesson.id } },
        update: { completed: true },
        create: { enrollmentId: enrollment.id, lessonId: lesson.id, completed: true },
      });
    }

    const t2 = await calculateCourseEligibilityAndProgress(user.id, course.id);
    console.log(`• Lessons Completed: ${t2.completedLessonsCount}/${t2.totalLessons} (All complete: ${t2.allLessonsCompleted})`);
    console.log(`• Quizzes Passed: ${t2.passedQuizzesCount}/${t2.totalQuizzes}`);
    console.log(`• Final Exam Passed: ${t2.finalExam.passed}`);
    console.log(`• Progress Percentage: ${t2.progressPercentage}% (MUST NOT BE 100%)`);
    console.log(`• Eligible for Certificate: ${t2.isEligibleForCertificate} (MUST BE FALSE)`);
    console.log(`• Actionable Notifications:\n   - ${t2.actionableMessages.join('\n   - ')}`);

    // Check that certificate was NOT prematurely issued
    const prematureCert = await prisma.certificate.findUnique({
      where: { userId_courseId: { userId: user.id, courseId: course.id } },
    });

    if (
      t2.allLessonsCompleted === true &&
      t2.allQuizzesPassed === false &&
      t2.progressPercentage < 100 &&
      t2.isEligibleForCertificate === false &&
      !prematureCert
    ) {
      console.log('✅ TEST 2 PASSED: Progress does NOT jump to 100% on lessons alone! No premature certificate issued!\n');
    } else {
      throw new Error('❌ TEST 2 FAILED: Progress was 100% or certificate was prematurely issued!');
    }

    // ─────────────────────────────────────────────────────────────────
    // TEST 3: Complete Lessons + All Quizzes Passed, But NO Final Exam
    // ─────────────────────────────────────────────────────────────────
    console.log('----------------------------------------------------------------');
    console.log('TEST 3: Complete Lessons + Pass All Quizzes, But NO Final Exam');
    console.log('----------------------------------------------------------------');
    for (const lesson of course.lessons) {
      if (lesson.quiz) {
        await prisma.quizAttempt.upsert({
          where: { quizId_userId: { quizId: lesson.quiz.id, userId: user.id } },
          update: { score: 85, passed: true },
          create: { quizId: lesson.quiz.id, userId: user.id, score: 85, passed: true, answers: {} },
        });
      }
    }

    const t3 = await calculateCourseEligibilityAndProgress(user.id, course.id);
    console.log(`• Lessons Completed: ${t3.completedLessonsCount}/${t3.totalLessons}`);
    console.log(`• Quizzes Passed: ${t3.passedQuizzesCount}/${t3.totalQuizzes}`);
    console.log(`• Final Exam Attempted: ${t3.finalExam.attempted}`);
    console.log(`• Final Exam Passed: ${t3.finalExam.passed}`);
    console.log(`• Progress Percentage: ${t3.progressPercentage}% (MUST NOT BE 100%)`);
    console.log(`• Eligible for Certificate: ${t3.isEligibleForCertificate} (MUST BE FALSE)`);
    console.log(`• Missing Milestone Notification: "${t3.actionableMessages.find(m => m.includes('Final Examination'))}"`);

    if (
      t3.allLessonsCompleted === true &&
      t3.allQuizzesPassed === true &&
      t3.finalExam.passed === false &&
      t3.progressPercentage < 100 &&
      t3.isEligibleForCertificate === false
    ) {
      console.log('✅ TEST 3 PASSED: Quizzes passed, but final exam absence correctly blocks 100% progress and certificate!\n');
    } else {
      throw new Error('❌ TEST 3 FAILED');
    }

    // ─────────────────────────────────────────────────────────────────
    // TEST 4: All Attempted, BUT Average Score < 50% (Below Passing Threshold)
    // ─────────────────────────────────────────────────────────────────
    console.log('----------------------------------------------------------------');
    console.log('TEST 4: All Attempted, But Average Score < 50% (Failing Average)');
    console.log('----------------------------------------------------------------');
    // Set quizzes to 40%
    for (const lesson of course.lessons) {
      if (lesson.quiz) {
        await prisma.quizAttempt.update({
          where: { quizId_userId: { quizId: lesson.quiz.id, userId: user.id } },
          data: { score: 40, passed: false },
        });
      }
    }

    // Set final exam to 40% (failed)
    if (course.finalExam) {
      await prisma.finalExamAttempt.upsert({
        where: { examId_userId: { examId: course.finalExam.id, userId: user.id } },
        update: { score: 40, passed: false },
        create: { examId: course.finalExam.id, userId: user.id, score: 40, passed: false, answers: {} },
      });
    }

    const t4 = await calculateCourseEligibilityAndProgress(user.id, course.id);
    console.log(`• Average Score: ${t4.averageScore}% (Requirement: >= 50%)`);
    console.log(`• Meets Score Requirement: ${t4.meetsScoreRequirement} (MUST BE FALSE)`);
    console.log(`• Progress Percentage: ${t4.progressPercentage}% (Capped below 100%)`);
    console.log(`• Eligible for Certificate: ${t4.isEligibleForCertificate} (MUST BE FALSE)`);
    console.log(`• Score Notification: "${t4.actionableMessages[0]}"`);

    if (
      t4.meetsScoreRequirement === false &&
      t4.progressPercentage < 100 &&
      t4.isEligibleForCertificate === false
    ) {
      console.log('✅ TEST 4 PASSED: Failing average score (<50%) correctly blocks certificate and caps progress!\n');
    } else {
      throw new Error('❌ TEST 4 FAILED');
    }

    // ─────────────────────────────────────────────────────────────────
    // TEST 5: Complete ALL Criteria + Average >= 50% (Full Success)
    // ─────────────────────────────────────────────────────────────────
    console.log('----------------------------------------------------------------');
    console.log('TEST 5: Full Success (All Lessons + All Quizzes + Final Exam + 50%+ Average)');
    console.log('----------------------------------------------------------------');
    // Set quizzes to passing scores (average 85%)
    for (const lesson of course.lessons) {
      if (lesson.quiz) {
        await prisma.quizAttempt.update({
          where: { quizId_userId: { quizId: lesson.quiz.id, userId: user.id } },
          data: { score: 85, passed: true },
        });
      }
    }

    // Set final exam to 80% (passed)
    if (course.finalExam) {
      await prisma.finalExamAttempt.update({
        where: { examId_userId: { examId: course.finalExam.id, userId: user.id } },
        data: { score: 80, passed: true },
      });
    }

    // Sync enrollment progress
    const t5 = await syncEnrollmentProgress(user.id, course.id);
    console.log(`• Lessons Complete: ${t5.completedLessonsCount}/${t5.totalLessons} (true)`);
    console.log(`• Quizzes Passed: ${t5.passedQuizzesCount}/${t5.totalQuizzes} (true)`);
    console.log(`• Final Exam Score: ${t5.finalExam.score}% (Passed: ${t5.finalExam.passed})`);
    console.log(`• Combined Average Score: ${t5.averageScore}%`);
    console.log(`• Meets 50% Requirement: ${t5.meetsScoreRequirement}`);
    console.log(`• Progress Percentage: ${t5.progressPercentage}% (MUST BE 100%)`);
    console.log(`• Eligible for Certificate: ${t5.isEligibleForCertificate} (MUST BE TRUE)`);

    // Issue the certificate
    const certNum = `PF-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const certificate = await prisma.certificate.upsert({
      where: { userId_courseId: { userId: user.id, courseId: course.id } },
      update: {
        averageScore: t5.averageScore,
        quizScores: t5.quizScores,
        finalExamScore: t5.finalExam.score,
      },
      create: {
        userId: user.id,
        courseId: course.id,
        certificateNumber: certNum,
        averageScore: t5.averageScore,
        quizScores: t5.quizScores,
        finalExamScore: t5.finalExam.score,
      },
    });

    console.log(`\n🎉 CERTIFICATE GENERATED!`);
    console.log(`   Certificate ID: ${certificate.id}`);
    console.log(`   Certificate Number: ${certificate.certificateNumber}`);
    console.log(`   Average Score: ${certificate.averageScore}%`);
    console.log(`   Issued At: ${certificate.issuedAt.toISOString()}`);

    // Update enrollment with certificate ID
    await prisma.courseEnrollment.update({
      where: { userId_courseId: { userId: user.id, courseId: course.id } },
      data: { progress: 100, completedAt: new Date(), certificateId: certificate.id },
    });

    const updatedEnrollment = await prisma.courseEnrollment.findUnique({
      where: { userId_courseId: { userId: user.id, courseId: course.id } },
    });

    if (
      t5.isEligibleForCertificate === true &&
      t5.progressPercentage === 100 &&
      certificate &&
      updatedEnrollment?.progress === 100 &&
      updatedEnrollment?.certificateId === certificate.id
    ) {
      console.log('\n✅ TEST 5 PASSED: Full eligibility unlocked, progress is 100%, and certificate issued with valid scores!\n');
    } else {
      throw new Error('❌ TEST 5 FAILED');
    }

    // ─────────────────────────────────────────────────────────────────
    // Clean up test data
    // ─────────────────────────────────────────────────────────────────
    console.log('Cleaning up test data...');
    await resetCourseData();
    console.log('Test data cleaned up successfully.');

    console.log('\n================================================================');
    console.log('🏆 ALL 5 ELIGIBILITY TESTS PASSED WITH 100% ACCURACY!');
    console.log('================================================================\n');
  } catch (err) {
    console.error('Test error:', err);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

runEligibilityTests();
