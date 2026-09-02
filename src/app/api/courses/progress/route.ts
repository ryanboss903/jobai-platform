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

    // Count total lessons and completed lessons for progress %
    const totalLessons = await prisma.lesson.count({
      where: { courseId }
    });

    const completedLessonsCount = await prisma.lessonProgress.count({
      where: {
        enrollmentId: enrollment.id,
        completed: true
      }
    });

    const progressPercentage = Math.min(
      100,
      Math.round((completedLessonsCount / (totalLessons || 1)) * 100)
    );

    const isFinished = progressPercentage === 100;

    // Update enrollment progress
    const updatedEnrollment = await prisma.courseEnrollment.update({
      where: { id: enrollment.id },
      data: {
        progress: progressPercentage,
        completedAt: isFinished ? (enrollment.completedAt || new Date()) : null
      }
    });

    // Issue Certificate if 100% finished
    let certificate = null;
    if (isFinished) {
      const certNum = `PF-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      certificate = await prisma.certificate.upsert({
        where: {
          userId_courseId: {
            userId: dbUser.id,
            courseId
          }
        },
        update: {},
        create: {
          userId: dbUser.id,
          courseId,
          certificateNumber: certNum
        }
      });
    }

    return NextResponse.json({
      success: true,
      progress: progressPercentage,
      isFinished,
      certificate,
      enrollment: updatedEnrollment
    });
  } catch (error) {
    console.error('Progress update error:', error);
    return NextResponse.json({ error: 'Failed to update lesson progress' }, { status: 500 });
  }
}
