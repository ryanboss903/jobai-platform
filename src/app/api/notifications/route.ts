import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ notifications: [] });

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) return NextResponse.json({ notifications: [] });

    const notifications: Array<{
      id: string;
      type: string;
      title: string;
      message: string;
      read: boolean;
      createdAt: string;
      link?: string;
    }> = [];

    // 1. Fetch real Notification records from DB (e.g. application status change, saved job closed)
    const dbNotifications = await prisma.notification.findMany({
      where: { userId: dbUser.id },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });

    for (const n of dbNotifications) {
      notifications.push({
        id: n.id,
        type: n.type,
        title: n.title || 'Notification',
        message: n.message,
        read: n.isRead,
        createdAt: n.createdAt.toISOString(),
        link: n.link || undefined,
      });
    }

    // 2. On-the-fly quiz attempts
    const recentAttempts = await prisma.quizAttempt.findMany({
      where: { userId: dbUser.id },
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: {
        quiz: {
          include: {
            lesson: {
              include: { course: { select: { slug: true, title: true } } },
            },
          },
        },
      },
    });

    for (const attempt of recentAttempts) {
      const lessonTitle = attempt.quiz.lesson.title;
      const courseSlug = attempt.quiz.lesson.course.slug;
      notifications.push({
        id: `quiz-${attempt.id}`,
        type: attempt.passed ? 'quiz_passed' : 'quiz_failed',
        title: attempt.passed ? 'Quiz Passed!' : 'Quiz Not Passed',
        message: `You scored ${attempt.score}% on "${lessonTitle}"`,
        read: false,
        createdAt: attempt.createdAt.toISOString(),
        link: `/courses/${courseSlug}/lessons/${attempt.quiz.lesson.id}/quiz`,
      });
    }

    // 3. Certificates
    const certs = await prisma.certificate.findMany({
      where: { userId: dbUser.id },
      orderBy: { issuedAt: 'desc' },
      take: 5,
      include: {
        course: { select: { slug: true, title: true } },
      },
    });

    for (const cert of certs) {
      notifications.push({
        id: `cert-${cert.id}`,
        type: 'certificate_issued',
        title: 'Certificate Issued!',
        message: `You earned a certificate for "${cert.course.title}"`,
        read: false,
        createdAt: cert.issuedAt.toISOString(),
        link: `/courses/${cert.course.slug}/certificate`,
      });
    }

    // Sort by date descending
    notifications.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return NextResponse.json({ notifications: notifications.slice(0, 25) });
  } catch (error) {
    console.error('Fetch notifications error:', error);
    return NextResponse.json({ notifications: [] });
  }
}

// PATCH /api/notifications — Mark notification as read
export async function PATCH(req: Request) {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { notificationId } = await req.json();
    if (!notificationId) {
      return NextResponse.json({ error: 'Notification ID required' }, { status: 400 });
    }

    // If it's a real DB notification (not synthetic quiz/cert ID)
    if (!notificationId.startsWith('quiz-') && !notificationId.startsWith('cert-') && !notificationId.startsWith('exam-')) {
      await prisma.notification.update({
        where: { id: notificationId },
        data: { isRead: true },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Mark read error:', error);
    return NextResponse.json({ error: 'Failed to update notification' }, { status: 500 });
  }
}
