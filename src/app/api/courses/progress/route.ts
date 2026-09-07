import { NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { courseId, lessonId, completed } = await req.json();
    if (!courseId || !lessonId) {
      return NextResponse.json({ error: 'Course ID and Lesson ID are required' }, { status: 400 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { clerkId: user.id }
    });

    if (!dbUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Get enrollment
    let enrollment = await prisma.courseEnrollment.findUnique({
      where: {
        userId_courseId: {
          userId: dbUser.id,
          courseId
        }
      }
    });

    // Auto-enroll if not enrolled yet
    if (!enrollment) {
      enrollment = await prisma.courseEnrollment.create({
        data: {
          userId: dbUser.id,
          courseId,
          progress: 0
        }
      });
    }

    // Upsert lesson progress
    await prisma.lessonProgress.upsert({
      where: {
        enrollmentId_lessonId: {
          enrollmentId: enrollment.id,
          lessonId
        }
      },
      update: {
        completed: completed !== undefined ? completed : true,
        completedAt: completed !== false ? new Date() : null
      },
      create: {
        enrollmentId: enrollment.id,
        lessonId,
        completed: completed !== undefined ? completed : true,
        completedAt: completed !== false ? new Date() : null
      }
    });

    // Recalculate true course progress and sync enrollment
    const { syncEnrollmentProgress } = await import('@/lib/course-progress');
    const eligibilityResult = await syncEnrollmentProgress(dbUser.id, courseId);

    // Check if certificate has already been earned & generated
    const certificate = await prisma.certificate.findUnique({
      where: {
        userId_courseId: {
          userId: dbUser.id,
          courseId,
        },
      },
    });

    return NextResponse.json({
      success: true,
      progress: eligibilityResult.progressPercentage,
      isFinished: eligibilityResult.isEligibleForCertificate,
      certificate,
      eligibility: eligibilityResult,
    });
  } catch (error) {
    console.error('Progress update error:', error);
    return NextResponse.json({ error: 'Failed to update lesson progress' }, { status: 500 });
  }
}
