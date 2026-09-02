import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = await currentUser();
    
    // Find db user if logged in
    let dbUser = null;
    if (user?.id) {
      dbUser = await prisma.user.findUnique({
        where: { clerkId: user.id },
        include: { enrollments: true }
      });
    }

    const courses = await prisma.course.findMany({
      where: { published: true },
      include: {
        lessons: {
          select: { id: true, title: true, durationMinutes: true, order: true }
        },
        _count: {
          select: { lessons: true }
        }
      },
      orderBy: { createdAt: 'asc' }
    });

    const enrolledMap = new Map();
    if (dbUser?.enrollments) {
      dbUser.enrollments.forEach(e => {
        enrolledMap.set(e.courseId, e);
      });
    }

    const formattedCourses = courses.map(course => {
      const enrollment = enrolledMap.get(course.id);
      return {
        ...course,
        enrolled: !!enrollment,
        progress: enrollment ? enrollment.progress : 0,
        completedAt: enrollment ? enrollment.completedAt : null,
      };
    });

    return NextResponse.json({ courses: formattedCourses });
  } catch (error) {
    console.error('Failed to fetch courses:', error);
    return NextResponse.json({ error: 'Failed to fetch courses' }, { status: 500 });
  }
}
