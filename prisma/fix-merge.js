const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

(async () => {
  const careerCR = 'd6d6914c-ffe3-49b0-b8fd-1c7e4b18f759';
  const dmCR = '7ddef0f5-c9ef-408c-bd3f-07098c7a4dec';
  const aiCR = 'd6024459-53eb-4536-a0a3-0d8f3cc47c61';

  // Get lessons that need quizzes (9-24 in career-readiness)
  const careerLessons = await p.lesson.findMany({ where: { courseId: careerCR, order: { gte: 9 } }, orderBy: { order: 'asc' } });
  
  // Get source lessons with quizzes
  const dmLessons = await p.lesson.findMany({ where: { courseId: dmCR }, include: { quiz: true }, orderBy: { order: 'asc' } });
  const aiLessons = await p.lesson.findMany({ where: { courseId: aiCR }, include: { quiz: true }, orderBy: { order: 'asc' } });
  
  const allSource = [...dmLessons, ...aiLessons];
  
  for (const careerL of careerLessons) {
    // Match by order position
    const srcIdx = careerL.order - 9; // 0-15
    const src = allSource[srcIdx];
    if (!src || !src.quiz) {
      console.log('L' + careerL.order + ': NO SOURCE QUIZ');
      continue;
    }
    
    // Check if quiz already exists
    const existing = await p.quiz.findUnique({ where: { lessonId: careerL.id } });
    if (existing) {
      console.log('L' + careerL.order + ': QUIZ ALREADY EXISTS');
      continue;
    }
    
    // Create quiz
    const newQuiz = await p.quiz.create({
      data: {
        lessonId: careerL.id,
        title: src.quiz.title,
        passingScore: src.quiz.passingScore,
        timeLimit: src.quiz.timeLimit,
      }
    });
    
    // Copy questions
    const questions = await p.quizQuestion.findMany({ where: { quizId: src.quiz.id } });
    let copied = 0;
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
      copied++;
    }
    console.log('L' + careerL.order + ': Created quiz with ' + copied + ' questions (from ' + src.courseId.substring(0,8) + ' L' + src.order + ')');
  }

  // Now build the 60-question final exam
  const exam = await p.finalExam.findUnique({ where: { courseId: careerCR } });
  if (exam) {
    // Get source exam questions
    const dmExam = await p.finalExam.findUnique({ where: { courseId: dmCR } });
    const aiExam = await p.finalExam.findUnique({ where: { courseId: aiCR } });
    
    const dmQs = dmExam ? await p.finalExamQuestion.findMany({ where: { examId: dmExam.id } }) : [];
    const aiQs = aiExam ? await p.finalExamQuestion.findMany({ where: { examId: aiExam.id } }) : [];
    const existingQs = await p.finalExamQuestion.findMany({ where: { examId: exam.id } });
    
    console.log('\\nExam state: ' + existingQs.length + ' existing, ' + dmQs.length + ' DM, ' + aiQs.length + ' AI4E');
    
    // We need 60 total. Add DM and AI4E questions
    if (existingQs.length < 60) {
      let order = existingQs.length + 1;
      
      // Add DM questions
      for (const q of dmQs) {
        if (order > 60) break;
        await p.finalExamQuestion.create({
          data: {
            examId: exam.id,
            question: q.question,
            type: q.type,
            options: q.options,
            correctOption: q.correctOption,
            rubric: q.rubric,
            points: q.points,
            order: order++,
          }
        });
      }
      
      // Add AI4E questions
      for (const q of aiQs) {
        if (order > 60) break;
        await p.finalExamQuestion.create({
          data: {
            examId: exam.id,
            question: q.question,
            type: q.type,
            options: q.options,
            correctOption: q.correctOption,
            rubric: q.rubric,
            points: q.points,
            order: order++,
          }
        });
      }
      
      console.log('Added questions, total now: ' + (await p.finalExamQuestion.count({ where: { examId: exam.id } })));
    }
    
    await p.finalExam.update({ where: { id: exam.id }, data: { durationMin: 90, passingScore: 50 } });
  }

  // Final verification
  const finalLessons = await p.lesson.findMany({ where: { courseId: careerCR } });
  const finalQuizzes = await p.quiz.findMany({ where: { lesson: { courseId: careerCR } } });
  const finalExamQs = await p.finalExamQuestion.findMany({ where: { examId: exam?.id } });
  console.log('\\n=== FINAL: ' + finalLessons.length + ' lessons, ' + finalQuizzes.length + ' quizzes, ' + finalExamQs.length + ' exam questions ===');

  await p.$disconnect();
})();
