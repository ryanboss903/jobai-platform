import { NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { courseId } = await req.json();
    if (!courseId) {
      return NextResponse.json({ error: 'Course ID is required' }, { status: 400 });
    }

    // Ensure User exists in DB
    const dbUser = await prisma.user.upsert({
      where: { clerkId: user.id },
      update: {},
      create: {
        clerkId: user.id,
        email: user.emailAddresses[0]?.emailAddress || `user_${Date.now()}@example.com`,
        name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Learner',
        role: 'STUDENT',
      }
    });

    // Check if course exists
    const course = await prisma.course.findUnique({
      where: { id: courseId },
      include: { lessons: true }
    });

    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    // Upsert CourseEnrollment
    const enrollment = await prisma.courseEnrollment.upsert({
      where: {
        userId_courseId: {
          userId: dbUser.id,
          courseId: course.id,
        }
      },
      update: {},
      create: {
        userId: dbUser.id,
        courseId: course.id,
        progress: 0,
      }
    });

    return NextResponse.json({
      success: true,
      enrollment,
      message: `Enrolled in ${course.title} successfully!`
    });
  } catch (error) {
    console.error('Enrollment error:', error);
    return NextResponse.json({ error: 'Failed to enroll in course' }, { status: 500 });
  }
}
