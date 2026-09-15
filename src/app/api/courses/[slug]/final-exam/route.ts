import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';
import { getOrSyncCurrentUser } from '@/lib/auth-helpers';
import { calculateCourseEligibilityAndProgress } from '@/lib/course-progress';

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized. Please sign in.' }, { status: 401 });
    }

    const dbUser = await getOrSyncCurrentUser();
    if (!dbUser?.id) {
      return NextResponse.json({ error: 'User profile not found.' }, { status: 404 });
    }

    const course = await prisma.course.findUnique({
      where: { slug: params.slug },
      include: {
        lessons: {
          orderBy: { order: 'asc' },
          select: { id: true, title: true, order: true },
        },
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
      return NextResponse.json({ error: 'Final exam not found for this course.' }, { status: 404 });
    }

    // Auto-enroll if not enrolled yet
    await prisma.courseEnrollment.upsert({
      where: {
        userId_courseId: {
          userId: dbUser.id,
          courseId: course.id,
        },
      },
      update: {},
      create: {
        userId: dbUser.id,
        courseId: course.id,
        progress: 0,
      },
    });

    // Check course progress & eligibility
    const eligibility = await calculateCourseEligibilityAndProgress(dbUser.id, course.id);

    // If lessons are not completed, inform student
    if (!eligibility.allLessonsCompleted) {
      return NextResponse.json(
        {
          error: 'Please complete all lessons first.',
          eligible: false,
          reason: 'lessons',
          completed: eligibility.completedLessonsCount,
          total: eligibility.totalLessons,
          remaining: eligibility.missingLessons.length,
          missingLessons: eligibility.missingLessons,
          actionableMessages: eligibility.actionableMessages,
        },
        { status: 403 }
      );
    }

    // Parse options for each question
    const questions = course.finalExam.questions.map((q) => {
      let parsed = [];
      try {
        parsed = typeof q.options === 'string' ? JSON.parse(q.options) : (q.options || []);
      } catch {
        parsed = [];
      }
      return { ...q, options: parsed };
    });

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
      eligibility,
    });
  } catch (error) {
    console.error('Fetch final exam error:', error);
    return NextResponse.json({ error: 'Failed to fetch final exam' }, { status: 500 });
  }
}
