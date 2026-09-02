import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

async function gradeOpenEnded(answer: string, rubric: string): Promise<{ score: number; feedback: string }> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return { score: 5, feedback: 'AI grading unavailable — manual review required.' };
  }

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://jobai.app',
        'X-Title': 'Job AI Quiz Grading',
      },
      body: JSON.stringify({
        model: 'google/gemma-2-9b-it:free',
        messages: [
          {
            role: 'system',
            content: `You are an impartial grader. Grade the student's answer on a scale of 1-10 based on the rubric. Return ONLY a JSON object: {"score": <number 1-10>, "feedback": "<brief explanation>"}`
          },
          {
            role: 'user',
            content: `Rubric: ${rubric}\n\nStudent answer: ${answer}\n\nGrade this answer 1-10 and provide brief feedback.`
          }
        ],
        temperature: 0.3,
        max_tokens: 200,
      }),
    });

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';
    const match = content.match(/\{[\s\S]*\}/);
    if (match) {
      const parsed = JSON.parse(match[0]);
      return { score: Math.min(10, Math.max(1, parsed.score || 5)), feedback: parsed.feedback || '' };
    }
    return { score: 5, feedback: 'Could not parse AI response.' };
  } catch {
    return { score: 5, feedback: 'AI grading unavailable — manual review required.' };
  }
}

export async function POST(
  req: Request,
  { params }: { params: { slug: string; lessonId: string } }
) {
  try {
    const { answers } = await req.json();

    const quiz = await prisma.quiz.findUnique({
      where: { lessonId: params.lessonId },
      include: { 
        lesson: { select: { courseId: true } },
        questions: { orderBy: { order: 'asc' } } 
      },
    });

    if (!quiz) {
      return NextResponse.json({ error: 'Quiz not found' }, { status: 404 });
    }

    let correctCount = 0;
    let totalPoints = 0;
    let earnedPoints = 0;
    let aiGraded = false;

    const results = await Promise.all(quiz.questions.map(async (question) => {
      const userAnswer = answers[question.id] || '';

      if (question.type === 'OPEN') {
        aiGraded = true;
        totalPoints += 2;
        const rubric = question.rubric || 'Grade 1-10 based on correctness, depth, and clarity.';
        const { score, feedback } = await gradeOpenEnded(userAnswer, rubric);
        const normalizedScore = score / 10;
        earnedPoints += normalizedScore * 2;
        return {
          questionId: question.id,
          type: 'OPEN',
          user_answer: userAnswer,
          correct_answer: null,
          correct: score >= 6,
          score,
          feedback,
          explain: question.explanation || '',
          explain_sw: question.explanationSw || '',
        };
      } else {
        totalPoints += 1;
        const correct = userAnswer === question.correctOption;
        if (correct) {
          correctCount++;
          earnedPoints += 1;
        }
        return {
          questionId: question.id,
          type: 'MC',
          user_answer: userAnswer,
          correct_answer: question.correctOption,
          correct,
          score: correct ? 10 : 0,
          feedback: '',
          explain: question.explanation || '',
          explain_sw: question.explanationSw || '',
        };
      }
    }));

    const mcQuestions = quiz.questions.filter(q => q.type === 'MC' || !q.type);
    const score = Math.round((earnedPoints / (totalPoints || 1)) * 100);
    const passed = score >= quiz.passingScore;

    // Save QuizAttempt and update LessonProgress if authenticated
    try {
      const user = await currentUser();
      if (user?.id) {
        let dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
        if (!dbUser && user.emailAddresses?.[0]?.emailAddress) {
          dbUser = await prisma.user.create({
            data: {
              clerkId: user.id,
              email: user.emailAddresses[0].emailAddress,
              name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Learner',
            }
          });
        }

        if (dbUser) {
          // Upsert Quiz Attempt
          await prisma.quizAttempt.upsert({
            where: {
              quizId_userId: {
                quizId: quiz.id,
                userId: dbUser.id,
              }
            },
            create: {
              quizId: quiz.id,
              userId: dbUser.id,
              score,
              passed,
              aiGraded,
              answers,
            },
            update: {
              score,
              passed,
              aiGraded,
              answers,
            }
          });

          // Mark Lesson as Completed if passed
          if (passed) {
            const enrollment = await prisma.courseEnrollment.findUnique({
              where: {
                userId_courseId: {
                  userId: dbUser.id,
                  courseId: quiz.lesson.courseId,
                }
              }
            });

            if (enrollment) {
              await prisma.lessonProgress.upsert({
                where: {
                  enrollmentId_lessonId: {
                    enrollmentId: enrollment.id,
                    lessonId: params.lessonId,
                  }
                },
                create: {
                  enrollmentId: enrollment.id,
                  lessonId: params.lessonId,
                  completed: true,
                  completedAt: new Date(),
                },
                update: {
                  completed: true,
                  completedAt: new Date(),
                }
              });

              // Recalculate progress
              const totalLessons = await prisma.lesson.count({
                where: { courseId: quiz.lesson.courseId }
              });
              const completedLessons = await prisma.lessonProgress.count({
                where: {
                  enrollmentId: enrollment.id,
                  completed: true,
                }
              });

              const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
              await prisma.courseEnrollment.update({
                where: { id: enrollment.id },
                data: { progress: progressPercent }
              });
            }
          }
        }
      }
    } catch (saveErr) {
      console.warn('Could not save quiz attempt to DB:', saveErr);
    }

    return NextResponse.json({
      score,
      passed,
      correct_count: correctCount,
      total_questions: mcQuestions.length,
      total_open: quiz.questions.length - mcQuestions.length,
      passing_score: quiz.passingScore,
      ai_graded: aiGraded,
      results,
    });
  } catch (error) {
    console.error('Quiz submit error:', error);
    return NextResponse.json({ error: 'Failed to submit quiz' }, { status: 500 });
  }
}
