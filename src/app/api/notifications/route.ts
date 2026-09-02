import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

export const dynamic = 'force-dynamic';

// Simple in-app notification system using ChatSession as notification source
// Notifications are generated from quiz scores, course completions, etc.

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

    // Get recent quiz attempts → notifications
    const recentAttempts = await prisma.quizAttempt.findMany({
      where: { userId: dbUser.id },
      orderBy: { createdAt: 'desc' },
      take: 10,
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

    // Get recent final exam attempts
    const recentExams = await prisma.finalExamAttempt.findMany({
      where: { userId: dbUser.id },
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: {
        exam: {
          include: {
            course: { select: { slug: true, title: true } },
          },
        },
      },
    });

    for (const exam of recentExams) {
      notifications.push({
        id: `exam-${exam.id}`,
        type: exam.passed ? 'exam_passed' : 'exam_failed',
        title: exam.passed ? 'Final Exam Passed!' : 'Final Exam Not Passed',
        message: `You scored ${exam.score}% on "${exam.exam.course.title}"`,
        read: false,
        createdAt: exam.createdAt.toISOString(),
        link: `/courses/${exam.exam.course.slug}`,
      });
    }

    // Get certificates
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

    // Sort by date
    notifications.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return NextResponse.json({ notifications: notifications.slice(0, 20) });
  } catch (error) {
    console.error('Fetch notifications error:', error);
    return NextResponse.json({ notifications: [] });
  }
}
