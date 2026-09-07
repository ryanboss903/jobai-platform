import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';
import { getOrSyncCurrentUser } from '@/lib/auth-helpers';
import {
  calculateCourseEligibilityAndProgress,
  syncEnrollmentProgress,
} from '@/lib/course-progress';

function generateCertNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `PF-${year}-${rand}`;
}

export async function POST(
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
      select: { id: true, slug: true, title: true },
    });

    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    // Check if certificate already exists
    const existingCert = await prisma.certificate.findUnique({
      where: {
        userId_courseId: {
          userId: dbUser.id,
          courseId: course.id,
        },
      },
    });

    if (existingCert) {
      return NextResponse.json({
        certificate: existingCert,
        alreadyExists: true,
        message: 'Certificate already issued for this course.',
      });
    }

    // Ensure enrollment exists
    let enrollment = await prisma.courseEnrollment.findUnique({
      where: {
        userId_courseId: {
          userId: dbUser.id,
          courseId: course.id,
        },
      },
    });

    if (!enrollment) {
      enrollment = await prisma.courseEnrollment.create({
        data: {
          userId: dbUser.id,
          courseId: course.id,
          progress: 0,
        },
      });
    }

    // Calculate full eligibility
    const eligibility = await calculateCourseEligibilityAndProgress(dbUser.id, course.id);

    if (!eligibility.isEligibleForCertificate) {
      const primaryMessage =
        eligibility.actionableMessages.length > 0
          ? eligibility.actionableMessages[0]
          : 'You must complete all lessons, quizzes, and the final exam with an average score of 50% or higher.';

      return NextResponse.json(
        {
          error: 'Certificate eligibility requirements not met',
          message: primaryMessage,
          actionableMessages: eligibility.actionableMessages,
          eligibility,
        },
        { status: 400 }
      );
    }

    // Issue certificate
    const certNum = generateCertNumber();
    const certificate = await prisma.certificate.upsert({
      where: {
        userId_courseId: {
          userId: dbUser.id,
          courseId: course.id,
        },
      },
      update: {
        averageScore: eligibility.averageScore,
        quizScores: eligibility.quizScores,
        finalExamScore: eligibility.finalExam.score,
      },
      create: {
        userId: dbUser.id,
        courseId: course.id,
        certificateNumber: certNum,
        averageScore: eligibility.averageScore,
        quizScores: eligibility.quizScores,
        finalExamScore: eligibility.finalExam.score,
      },
    });

    // Update enrollment progress to 100% and attach certificateId
    await prisma.courseEnrollment.update({
      where: {
        userId_courseId: {
          userId: dbUser.id,
          courseId: course.id,
        },
      },
      data: {
        progress: 100,
        completedAt: new Date(),
        certificateId: certificate.id,
      },
    });

    return NextResponse.json({
      success: true,
      certificate,
      eligibility,
      message: 'Certificate generated successfully!',
    });
  } catch (error) {
    console.error('Certificate generation error:', error);
    return NextResponse.json({ error: 'Failed to generate certificate' }, { status: 500 });
  }
}

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ certificate: null, eligibility: null });
    }

    const dbUser = await getOrSyncCurrentUser();
    if (!dbUser?.id) {
      return NextResponse.json({ certificate: null, eligibility: null });
    }

    const course = await prisma.course.findUnique({
      where: { slug: params.slug },
      select: { id: true, slug: true, title: true, category: true },
    });

    if (!course) {
      return NextResponse.json({ certificate: null, eligibility: null });
    }

    // Check certificate
    const certificate = await prisma.certificate.findUnique({
      where: {
        userId_courseId: {
          userId: dbUser.id,
          courseId: course.id,
        },
      },
    });

    // Calculate current eligibility and progress
    const eligibility = await calculateCourseEligibilityAndProgress(dbUser.id, course.id);

    return NextResponse.json({
      certificate,
      eligibility,
      courseTitle: course.title,
      courseCategory: course.category,
    });
  } catch (error) {
    console.error('Fetch certificate error:', error);
    return NextResponse.json({ certificate: null, eligibility: null });
  }
}
