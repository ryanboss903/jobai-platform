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
        finalExam: {
          select: {
            id: true,
            title: true,
            description: true,
            durationMin: true,
            passingScore: true,
            _count: { select: { questions: true } },
          },
        },
      },
    });

    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    if (!course.published) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    let enrollment = null;
    let completedLessonIds: string[] = [];
    let quizScores: Record<string, { score: number; passed: boolean; createdAt: Date }[]> = {};
    let finalExamAttempt = null;
    let eligibility = null;
    let hasCertificate = false;

    if (user?.id) {
      const dbUser = await getOrSyncCurrentUser();

      if (dbUser?.id) {
        enrollment = await prisma.courseEnrollment.findUnique({
          where: {
            userId_courseId: {
              userId: dbUser.id,
              courseId: course.id,
            },
          },
          include: {
            lessonProgress: {
              where: { completed: true },
            },
          },
        });

        if (enrollment) {
          completedLessonIds = enrollment.lessonProgress.map((lp) => lp.lessonId);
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

        // Fetch final exam attempt if exam exists
        if (course.finalExam) {
          finalExamAttempt = await prisma.finalExamAttempt.findUnique({
            where: {
              examId_userId: {
                examId: course.finalExam.id,
                userId: dbUser.id,
              },
            },
            select: {
              score: true,
              passed: true,
              createdAt: true,
            },
          });
        }

        // Check if certificate exists
        const cert = await prisma.certificate.findUnique({
          where: {
            userId_courseId: {
              userId: dbUser.id,
              courseId: course.id,
            },
          },
          select: { id: true, certificateNumber: true, issuedAt: true, averageScore: true },
        });
        hasCertificate = !!cert;

        // Calculate comprehensive eligibility and live progress
        eligibility = await calculateCourseEligibilityAndProgress(dbUser.id, course.id);
      }
    }

    // Clean up quiz data before sending
    const cleanLessons = course.lessons.map((l) => ({
      id: l.id,
      title: l.title,
      content: l.content,
      order: l.order,
      durationMinutes: l.durationMinutes,
      hasQuiz: !!l.quiz,
    }));

    return NextResponse.json({
      course: {
        ...course,
        lessons: cleanLessons,
        finalExam: course.finalExam
          ? {
              id: course.finalExam.id,
              title: course.finalExam.title,
              description: course.finalExam.description,
              durationMin: course.finalExam.durationMin,
              passingScore: course.finalExam.passingScore,
              questionCount: course.finalExam._count.questions,
            }
          : null,
      },
      enrollment: enrollment
        ? {
            ...enrollment,
            progress: eligibility ? eligibility.progressPercentage : enrollment.progress,
          }
        : null,
      completedLessonIds,
      quizScores,
      finalExamAttempt,
      eligibility,
      hasCertificate,
    });
  } catch (error) {
    console.error('Fetch course slug error:', error);
    return NextResponse.json({ error: 'Failed to fetch course details' }, { status: 500 });
  }
}
