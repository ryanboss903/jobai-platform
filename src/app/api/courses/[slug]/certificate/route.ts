import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';

function generateCertNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `PF-${year}-${rand}`;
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

    const course = await prisma.course.findUnique({
      where: { slug: params.slug },
      include: {
        lessons: {
          include: {
            quiz: {
              include: {
                attempts: {
                  where: { userId },
                  orderBy: { createdAt: 'desc' },
                  take: 1,
                },
              },
            },
          },
        },
        finalExam: {
          include: {
            attempts: {
              where: { userId },
              orderBy: { createdAt: 'desc' },
              take: 1,
            },
          },
        },
        certificates: {
          where: { userId },
        },
      },
    });

    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    // Already have certificate
    if (course.certificates.length > 0) {
      return NextResponse.json({ certificate: course.certificates[0], alreadyExists: true });
    }

    // Check all lessons completed
    const enrollment = await prisma.courseEnrollment.findUnique({
      where: { userId_courseId: { userId, courseId: course.id } },
      include: { lessonProgress: true },
    });

    if (!enrollment) {
      return NextResponse.json({ error: 'Not enrolled' }, { status: 400 });
    }

    const completedLessonIds = enrollment.lessonProgress.filter((p: any) => p.completed).map((p: any) => p.lessonId);
    const allLessonsComplete = course.lessons.every(l => completedLessonIds.includes(l.id));

    if (!allLessonsComplete) {
      return NextResponse.json({ error: 'Complete all lessons first' }, { status: 400 });
    }

    // Calculate quiz scores
    const quizScores: number[] = [];
    for (const lesson of course.lessons) {
      if (lesson.quiz && lesson.quiz.attempts.length > 0) {
        quizScores.push(lesson.quiz.attempts[0].score);
      }
    }

    // Get final exam score
    let finalExamScore: number | null = null;
    if (course.finalExam && course.finalExam.attempts.length > 0) {
      finalExamScore = course.finalExam.attempts[0].score;
    }

    // Calculate average (quiz scores + final exam)
    const allScores = [...quizScores];
    if (finalExamScore !== null) {
      allScores.push(finalExamScore);
    }

    if (allScores.length === 0) {
      return NextResponse.json({ error: 'No scores found' }, { status: 400 });
    }

    const averageScore = allScores.reduce((a, b) => a + b, 0) / allScores.length;

    if (averageScore < 50) {
      return NextResponse.json({
        error: 'Score too low',
        averageScore: Math.round(averageScore),
        required: 50,
        quizScores,
        finalExamScore,
      }, { status: 400 });
    }

    // Create certificate
    const certificate = await prisma.certificate.create({
      data: {
        userId,
        courseId: course.id,
        certificateNumber: generateCertNumber(),
        averageScore: Math.round(averageScore * 10) / 10,
        quizScores,
        finalExamScore,
      },
    });

    return NextResponse.json({ certificate });
  } catch (error) {
    console.error('Certificate generation error:', error);
    return NextResponse.json({ error: 'Failed to generate certificate' }, { status: 500 });
  }
}

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ certificate: null });
    }

    const course = await prisma.course.findUnique({
      where: { slug: params.slug },
      include: {
        certificates: {
          where: { userId },
        },
      },
    });

    if (!course || course.certificates.length === 0) {
      return NextResponse.json({ certificate: null });
    }

    return NextResponse.json({ certificate: course.certificates[0] });
  } catch (error) {
    return NextResponse.json({ certificate: null });
  }
}
