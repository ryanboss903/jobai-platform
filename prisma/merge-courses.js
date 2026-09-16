const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

(async () => {
  console.log('=== MERGING COURSES INTO CAREER READINESS ===\n');

  // Get the 3 courses
  const careerCR = await p.course.findUnique({ where: { slug: 'career-readiness' } });
  const dmCR = await p.course.findUnique({ where: { slug: 'digital-marketing' } });
  const aiCR = await p.course.findUnique({ where: { slug: 'ai-for-everyone' } });

  if (!careerCR || !dmCR || !aiCR) {
    console.error('Missing courses!', { career: !!careerCR, dm: !!dmCR, ai: !!aiCR });
    return;
  }

  console.log('Career Readiness:', careerCR.id);
  console.log('Digital Marketing:', dmCR.id);
  console.log('AI for Everyone:', aiCR.id);

  // Get existing lessons
  const careerLessons = await p.lesson.findMany({ where: { courseId: careerCR.id }, orderBy: { order: 'asc' } });
  const dmLessons = await p.lesson.findMany({ where: { courseId: dmCR.id }, orderBy: { order: 'asc' } });
  const aiLessons = await p.lesson.findMany({ where: { courseId: aiCR.id }, orderBy: { order: 'asc' } });

  console.log('\nExisting lessons:');
  console.log('  Career Readiness:', careerLessons.length);
  console.log('  Digital Marketing:', dmLessons.length);
  console.log('  AI for Everyone:', aiLessons.length);

  // Check for enrollments in DM and AI4E
  const dmEnrollments = await p.courseEnrollment.findMany({ where: { courseId: dmCR.id } });
  const aiEnrollments = await p.courseEnrollment.findMany({ where: { courseId: aiCR.id } });
  console.log('\nEnrollments to migrate:');
  console.log('  Digital Marketing:', dmEnrollments.length);
  console.log('  AI for Everyone:', aiEnrollments.length);

  // Check certificates
  const dmCerts = await p.certificate.findMany({ where: { courseId: dmCR.id } });
  const aiCerts = await p.certificate.findMany({ where: { courseId: aiCR.id } });
  console.log('  DM certificates:', dmCerts.length);
  console.log('  AI4E certificates:', aiCerts.length);

  // STEP 1: Copy DM lessons (order 9-16) into Career Readiness
  console.log('\n--- Copying Digital Marketing lessons (9-16) ---');
  for (let i = 0; i < dmLessons.length && i < 8; i++) {
    const src = dmLessons[i];
    const newOrder = 9 + i;

    // Copy lesson
    const newLesson = await p.lesson.create({
      data: {
        courseId: careerCR.id,
        title: src.title,
        content: src.content,
        contentSw: src.contentSw,
        order: newOrder,
        durationMinutes: src.durationMinutes,
      }
    });
    console.log('  Created lesson ' + newOrder + ': ' + src.title);

    // Copy quiz if exists
    if (src.quiz) {
      const newQuiz = await p.quiz.create({
        data: {
          lessonId: newLesson.id,
          title: src.quiz.title,
          passingScore: src.quiz.passingScore,
          timeLimit: src.quiz.timeLimit,
        }
      });

      // Copy quiz questions
      const questions = await p.quizQuestion.findMany({ where: { quizId: src.quiz.id } });
      for (const q of questions) {
        await p.quizQuestion.create({
          data: {
            quizId: newQuiz.id,
            question: q.question,
            questionSw: q.questionSw,
            type: q.type,
            options: q.options,
            correctOption: q.correctOption,
            explanation: q.explanation,
            explanationSw: q.explanationSw,
            rubric: q.rubric,
            order: q.order,
          }
        });
      }
      console.log('    Copied quiz with ' + questions.length + ' questions');
    }
  }

  // STEP 2: Copy AI4E lessons (order 17-24) into Career Readiness
  console.log('\n--- Copying AI for Everyone lessons (17-24) ---');
  for (let i = 0; i < aiLessons.length && i < 8; i++) {
    const src = aiLessons[i];
    const newOrder = 17 + i;

    const newLesson = await p.lesson.create({
      data: {
        courseId: careerCR.id,
        title: src.title,
        content: src.content,
        contentSw: src.contentSw,
        order: newOrder,
        durationMinutes: src.durationMinutes,
      }
    });
    console.log('  Created lesson ' + newOrder + ': ' + src.title);

    if (src.quiz) {
      const newQuiz = await p.quiz.create({
        data: {
          lessonId: newLesson.id,
          title: src.quiz.title,
          passingScore: src.quiz.passingScore,
          timeLimit: src.quiz.timeLimit,
        }
      });

      const questions = await p.quizQuestion.findMany({ where: { quizId: src.quiz.id } });
      for (const q of questions) {
        await p.quizQuestion.create({
          data: {
            quizId: newQuiz.id,
            question: q.question,
            questionSw: q.questionSw,
            type: q.type,
            options: q.options,
            correctOption: q.correctOption,
            explanation: q.explanation,
            explanationSw: q.explanationSw,
            rubric: q.rubric,
            order: q.order,
          }
        });
      }
      console.log('    Copied quiz with ' + questions.length + ' questions');
    }
  }

  // STEP 3: Combine final exam questions into 60-question exam
  console.log('\n--- Building combined 60-question final exam ---');
  
  const careerExam = await p.finalExam.findUnique({ where: { courseId: careerCR.id } });
  const dmExam = await p.finalExam.findUnique({ where: { courseId: dmCR.id } });
  const aiExam = await p.finalExam.findUnique({ where: { courseId: aiCR.id } });

  if (!careerExam || !dmExam || !aiExam) {
    console.error('Missing final exams!');
  } else {
    // Delete existing career exam questions
    await p.finalExamQuestion.deleteMany({ where: { examId: careerExam.id } });
    console.log('  Cleared existing career exam questions');

    // Get questions from all 3 exams
    const careerExamQs = await p.finalExamQuestion.findMany({ where: { examId: careerExam.id } });
    const dmExamQs = await p.finalExamQuestion.findMany({ where: { examId: dmExam.id } });
    const aiExamQs = await p.finalExamQuestion.findMany({ where: { examId: aiExam.id } });

    console.log('  Career exam Qs:', careerExamQs.length);
    console.log('  DM exam Qs:', dmExamQs.length);
    console.log('  AI4E exam Qs:', aiExamQs.length);

    // Combine: take all from career (20) + first 20 from DM + first 20 from AI4E = 60
    const allQs = [
      ...careerExamQs.map((q, i) => ({ ...q, order: i + 1 })),
      ...dmExamQs.slice(0, 20).map((q, i) => ({ ...q, order: 21 + i })),
      ...aiExamQs.slice(0, 20).map((q, i) => ({ ...q, order: 41 + i })),
    ];

    for (const q of allQs) {
      await p.finalExamQuestion.create({
        data: {
          examId: careerExam.id,
          question: q.question,
          type: q.type,
          options: q.options,
          correctOption: q.correctOption,
          rubric: q.rubric,
          points: q.points,
          order: q.order,
        }
      });
    }
    console.log('  Created ' + allQs.length + ' combined exam questions');

    // Update exam settings
    await p.finalExam.update({
      where: { id: careerExam.id },
      data: { durationMin: 90, passingScore: 50 }
    });
    console.log('  Updated exam: 90 min, 50% passing');
  }

  // STEP 4: Migrate enrollments from DM and AI4E to Career Readiness
  console.log('\n--- Migrating enrollments ---');
  for (const enroll of [...dmEnrollments, ...aiEnrollments]) {
    const existing = await p.courseEnrollment.findUnique({
      where: { userId_courseId: { userId: enroll.userId, courseId: careerCR.id } }
    });
    if (!existing) {
      await p.courseEnrollment.create({
        data: {
          userId: enroll.userId,
          courseId: careerCR.id,
          progress: enroll.progress,
          completedAt: enroll.completedAt,
          certificateId: enroll.certificateId,
        }
      });
      console.log('  Migrated enrollment for user ' + enroll.userId);
    } else {
      console.log('  User ' + enroll.userId + ' already enrolled in career-readiness');
    }
  }

  // STEP 5: Migrate quiz attempts
  console.log('\n--- Migrating quiz attempts ---');
  const dmQuizIds = (await p.quiz.findMany({ where: { lesson: { courseId: dmCR.id } } })).map(q => q.id);
  const aiQuizIds = (await p.quiz.findMany({ where: { lesson: { courseId: aiCR.id } } })).map(q => q.id);
  const allSourceQuizIds = [...dmQuizIds, ...aiQuizIds];

  // Find career quizzes for mapping
  const careerQuizLessons = await p.lesson.findMany({ where: { courseId: careerCR.id, order: { gte: 9 } }, include: { quiz: true } });
  const quizMap = {};
  for (const l of careerQuizLessons) {
    // Match by title
    const srcQuiz = await p.quiz.findFirst({ where: { id: { in: allSourceQuizIds }, title: l.quiz?.title } });
    if (srcQuiz) quizMap[srcQuiz.id] = l.quiz?.id;
  }

  const sourceAttempts = await p.quizAttempt.findMany({ where: { quizId: { in: allSourceQuizIds } } });
  for (const attempt of sourceAttempts) {
    const newQuizId = quizMap[attempt.quizId];
    if (newQuizId) {
      const existing = await p.quizAttempt.findUnique({
        where: { quizId_userId: { quizId: newQuizId, userId: attempt.userId } }
      });
      if (!existing) {
        await p.quizAttempt.create({
          data: {
            quizId: newQuizId,
            userId: attempt.userId,
            score: attempt.score,
            passed: attempt.passed,
            aiGraded: attempt.aiGraded,
            answers: attempt.answers,
          }
        });
      }
    }
  }
  console.log('  Migrated ' + sourceAttempts.length + ' quiz attempts');

  // STEP 6: Migrate final exam attempts
  console.log('\n--- Migrating final exam attempts ---');
  const dmExamAttempts = await p.finalExamAttempt.findMany({ where: { examId: dmExam?.id } });
  const aiExamAttempts = await p.finalExamAttempt.findMany({ where: { examId: aiExam?.id } });
  const allExamAttempts = [...dmExamAttempts, ...aiExamAttempts];

  for (const attempt of allExamAttempts) {
    const existing = await p.finalExamAttempt.findFirst({
      where: { examId: careerExam.id, userId: attempt.userId }
    });
    if (!existing) {
      await p.finalExamAttempt.create({
        data: {
          examId: careerExam.id,
          userId: attempt.userId,
          score: attempt.score,
          passed: attempt.passed,
          answers: attempt.answers,
        }
      });
    }
  }
  console.log('  Migrated ' + allExamAttempts.length + ' exam attempts');

  // STEP 7: Unpublish DM and AI4E
  console.log('\n--- Unpublishing removed courses ---');
  await p.course.update({ where: { id: dmCR.id }, data: { published: false } });
  await p.course.update({ where: { id: aiCR.id }, data: { published: false } });
  console.log('  Unpublished digital-marketing');
  console.log('  Unpublished ai-for-everyone');

  // STEP 8: Verify final state
  console.log('\n--- Final State ---');
  const finalLessons = await p.lesson.findMany({ where: { courseId: careerCR.id } });
  const finalQuizzes = await p.quiz.findMany({ where: { lesson: { courseId: careerCR.id } } });
  const finalExamQs = await p.finalExamQuestion.findMany({ where: { examId: careerExam.id } });
  console.log('Career Readiness lessons: ' + finalLessons.length);
  console.log('Career Readiness quizzes: ' + finalQuizzes.length);
  console.log('Career Readiness exam questions: ' + finalExamQs.length);

  await p.$disconnect();
  console.log('\n=== DONE ===');
})();
