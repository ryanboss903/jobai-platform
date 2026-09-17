import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

export const dynamic = 'force-dynamic';

// GET /api/applications — List applications
export async function GET(req: Request) {
  try {
    const user = await currentUser();
    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const url = new URL(req.url);
    const jobId = url.searchParams.get('jobId');

    if (dbUser.role === 'EMPLOYER' || dbUser.role === 'ADMIN') {
      // Employer: list applications to their job postings
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const where: any = {
        job: { authorId: dbUser.id },
      };
      if (jobId) where.jobId = jobId;

      const applications = await prisma.application.findMany({
        where,
        orderBy: { appliedAt: 'desc' },
        include: {
          applicant: { select: { id: true, name: true, email: true, avatarUrl: true } },
          job: { select: { id: true, title: true, company: true } },
        },
      });

      return NextResponse.json({ applications });
    } else {
      // Student: list their own applications
      const applications = await prisma.application.findMany({
        where: { applicantId: dbUser.id },
        orderBy: { appliedAt: 'desc' },
        include: {
          job: {
            select: {
              id: true,
              title: true,
              company: true,
              location: true,
              isRemote: true,
              category: true,
              status: true,
            },
          },
        },
      });

      return NextResponse.json({ applications });
    }
  } catch (error) {
    console.error('Applications GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 });
  }
}

// POST /api/applications — Submit a job application
export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { clerkId: user.id },
      include: { cv: true },
    });
    if (!dbUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const { jobId, matchScore } = await req.json();

    if (!jobId) {
      return NextResponse.json({ error: 'Job ID is required' }, { status: 400 });
    }

    // Verify the job exists and is active
    const job = await prisma.jobPosting.findUnique({ where: { id: jobId } });
    if (!job || job.status !== 'active') {
      return NextResponse.json({ error: 'Job not found or not active' }, { status: 404 });
    }

    // Check if student has a CV
    if (!dbUser.cv) {
      return NextResponse.json({ error: 'You need to build your CV before applying' }, { status: 400 });
    }

    // Check for duplicate application
    const existing = await prisma.application.findUnique({
      where: { jobId_applicantId: { jobId, applicantId: dbUser.id } },
    });
    if (existing) {
      return NextResponse.json({ error: 'You have already applied to this job' }, { status: 409 });
    }

    const application = await prisma.application.create({
      data: {
        jobId,
        applicantId: dbUser.id,
        cvId: dbUser.cv.id,
        matchScore: matchScore || null,
        status: 'applied',
      },
    });

    // Notify the employer about the new application
    try {
      const applicantName = dbUser.name || dbUser.email || 'A student';
      await prisma.notification.create({
        data: {
          userId: job.authorId,
          type: 'new_application',
          title: 'New Application Received',
          message: `${applicantName} has applied for "${job.title}" at ${job.company}.`,
          link: `/employer/jobs/${job.id}/applicants`,
        },
      });
    } catch (notifErr) {
      console.error('Failed to notify employer:', notifErr);
    }

    return NextResponse.json({ application }, { status: 201 });
  } catch (error) {
    console.error('Application POST error:', error);
    return NextResponse.json({ error: 'Failed to submit application' }, { status: 500 });
  }
}
