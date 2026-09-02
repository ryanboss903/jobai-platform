import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const slug = params.slug;

    let user = null;
    try { user = await currentUser(); } catch { /* public route, auth optional */ }

    const course = await prisma.course.findUnique({
      where: { slug },
      include: {
        lessons: {
          orderBy: { order: 'asc' },
          include: {
            quiz: {
              select: {
                id: true,
                passingScore: true,
              },
            },
          },
        },
      },
    });

    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    let enrollment = null;
    let completedLessonIds: string[] = [];
    let quizScores: Record<string, { score: number; passed: boolean; createdAt: Date }[]> = {};

    if (user?.id) {
      const dbUser = await prisma.user.findUnique({
        where: { clerkId: user.id }
      });

      if (dbUser) {
        enrollment = await prisma.courseEnrollment.findUnique({
          where: {
            userId_courseId: {
              userId: dbUser.id,
              courseId: course.id
            }
          },
          include: {
            lessonProgress: {
              where: { completed: true }
            },
          }
        });

        if (enrollment) {
          completedLessonIds = enrollment.lessonProgress.map(lp => lp.lessonId);
        }

        // Fetch quiz scores for all lessons
        for (const lesson of course.lessons) {
          if (lesson.quiz) {
            const attempts = await prisma.quizAttempt.findMany({
              where: {
                quizId: lesson.quiz.id,
                userId: dbUser.id,
              },
              orderBy: { createdAt: 'desc' },
              select: { score: true, passed: true, createdAt: true },
            });
            if (attempts.length > 0) {
              quizScores[lesson.id] = attempts;
            }
          }
        }
      }
    }

    // Clean up quiz data before sending
    const cleanLessons = course.lessons.map(l => ({
      id: l.id,
      title: l.title,
      content: l.content,
      order: l.order,
      durationMinutes: l.durationMinutes,
      hasQuiz: !!l.quiz,
    }));

    return NextResponse.json({
      course: { ...course, lessons: cleanLessons },
      enrollment,
      completedLessonIds,
      quizScores,
    });
  } catch (error) {
    console.error('Fetch course slug error:', error);
    return NextResponse.json({ error: 'Failed to fetch course details' }, { status: 500 });
  }
}
