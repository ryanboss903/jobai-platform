import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';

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
        'X-Title': 'Job AI Final Exam Grading',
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
  { params }: { params: { slug: string } }
) {
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { answers, webcamEnabled, screenShared } = await req.json();

    const course = await prisma.course.findUnique({
      where: { slug: params.slug },
      include: {
        finalExam: {
          include: { questions: { orderBy: { order: 'asc' } } },
        },
      },
    });

    if (!course || !course.finalExam) {
      return NextResponse.json({ error: 'Final exam not found' }, { status: 404 });
    }

    const exam = course.finalExam;
    let totalPoints = 0;
    let earnedPoints = 0;
    let aiGraded = false;

    const results = await Promise.all(exam.questions.map(async (question) => {
      const userAnswer = answers[question.id] || '';

      if (question.type === 'OPEN') {
        aiGraded = true;
        totalPoints += question.points * 10;
        const rubric = question.rubric || 'Grade 1-10 based on correctness, depth, and clarity.';
        const { score, feedback } = await gradeOpenEnded(userAnswer, rubric);
        const normalizedScore = score / 10;
        earnedPoints += normalizedScore * question.points * 10;
        return {
          questionId: question.id,
          type: 'OPEN',
          user_answer: userAnswer,
          correct_answer: null,
          correct: score >= 6,
          score,
          points: question.points,
          feedback,
        };
      } else {
        totalPoints += question.points * 10;
        const correct = userAnswer === question.correctOption;
        if (correct) earnedPoints += question.points * 10;
        return {
          questionId: question.id,
          type: 'MC',
          user_answer: userAnswer,
          correct_answer: question.correctOption,
          correct,
          score: correct ? 10 : 0,
          points: question.points,
          feedback: '',
        };
      }
    }));

    const score = Math.round((earnedPoints / totalPoints) * 100);
    const passed = score >= exam.passingScore;

    const attempt = await prisma.finalExamAttempt.create({
      data: {
        examId: exam.id,
        userId,
        answers,
        score,
        passed,
        aiGraded,
        webcamEnabled: webcamEnabled || false,
        screenShared: screenShared || false,
        violations: JSON.stringify([]),
      },
    });

    let certificateNumber: string | null = null;

    if (passed) {
      const dbUser = await prisma.user.findUnique({ where: { clerkId: userId } });
      if (dbUser) {
        const certNumber = `PF-2026-${Math.floor(100000 + Math.random() * 900000)}`;
        const cert = await prisma.certificate.upsert({
          where: {
            userId_courseId: {
              userId: dbUser.id,
              courseId: course.id,
            },
          },
          update: {
            averageScore: score,
            finalExamScore: score,
          },
          create: {
            userId: dbUser.id,
            courseId: course.id,
            certificateNumber: certNumber,
            averageScore: score,
            finalExamScore: score,
          },
        });

        certificateNumber = cert.certificateNumber;

        await prisma.courseEnrollment.upsert({
          where: {
            userId_courseId: {
              userId: dbUser.id,
              courseId: course.id,
            },
          },
          update: {
            progress: 100,
            completedAt: new Date(),
            certificateId: cert.id,
          },
          create: {
            userId: dbUser.id,
            courseId: course.id,
            progress: 100,
            completedAt: new Date(),
            certificateId: cert.id,
          },
        });
      }
    }

    return NextResponse.json({
      attemptId: attempt.id,
      score,
      passed,
      passing_score: exam.passingScore,
      ai_graded: aiGraded,
      certificate_number: certificateNumber,
      results,
    });
  } catch (error) {
    console.error('Final exam submit error:', error);
    return NextResponse.json({ error: 'Failed to submit final exam' }, { status: 500 });
  }
}
