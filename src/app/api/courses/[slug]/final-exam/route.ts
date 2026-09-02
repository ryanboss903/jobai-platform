import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { clerkId: user.id }
    });

    if (!dbUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const course = await prisma.course.findUnique({
      where: { slug: params.slug },
      include: {
        lessons: { select: { id: true } },
        finalExam: {
          include: {
            questions: {
              orderBy: { order: 'asc' },
              select: {
                id: true,
                question: true,
                questionSw: true,
                type: true,
                options: true,
                rubric: true,
                points: true,
                order: true,
              },
            },
            attempts: {
              where: { userId: dbUser.id },
              orderBy: { createdAt: 'desc' },
              take: 1,
              select: {
                score: true,
                passed: true,
                createdAt: true,
              },
            },
          },
        },
      },
    });

    if (!course || !course.finalExam) {
      return NextResponse.json({ error: 'Final exam not found' }, { status: 404 });
    }

    // Check enrollment
    const enrollment = await prisma.courseEnrollment.findUnique({
      where: {
        userId_courseId: {
          userId: dbUser.id,
          courseId: course.id,
        }
      },
      include: {
        lessonProgress: {
          where: { completed: true },
          select: { lessonId: true },
        }
      }
    });

    if (!enrollment) {
      return NextResponse.json({ error: 'Not enrolled', eligible: false, reason: 'enroll' }, { status: 403 });
    }

    // Check all lessons completed
    const completedIds = enrollment.lessonProgress.map(lp => lp.lessonId);
    const allLessonIds = course.lessons.map(l => l.id);
    const allCompleted = allLessonIds.every(id => completedIds.includes(id));

    if (!allCompleted) {
      const remaining = allLessonIds.filter(id => !completedIds.includes(id)).length;
      return NextResponse.json({
        error: 'Not all lessons completed',
        eligible: false,
        reason: 'lessons',
        completed: completedIds.length,
        total: allLessonIds.length,
        remaining,
      }, { status: 403 });
    }

    // Parse options for each question (Json field might be string)
    const questions = course.finalExam.questions.map(q => ({
      ...q,
      options: typeof q.options === 'string' ? JSON.parse(q.options) : q.options,
    }));

    return NextResponse.json({
      exam: {
        id: course.finalExam.id,
        title: course.finalExam.title,
        description: course.finalExam.description,
        durationMin: course.finalExam.durationMin,
        passingScore: course.finalExam.passingScore,
        questions,
        lastAttempt: course.finalExam.attempts[0] || null,
      },
      courseTitle: course.title,
      eligible: true,
    });
  } catch (error) {
    console.error('Fetch final exam error:', error);
    return NextResponse.json({ error: 'Failed to fetch final exam' }, { status: 500 });
  }
}
