import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

export const dynamic = 'force-dynamic';

const STATUS_LABELS: Record<string, string> = {
  applied: 'Applied',
  viewed: 'Viewed',
  shortlisted: 'Shortlisted',
  rejected: 'Rejected',
  hired: 'Hired',
};

const STATUS_PAST_MAP: Record<string, string> = {
  applied: 'received',
  viewed: 'been viewed',
  shortlisted: 'been shortlisted',
  rejected: 'been rejected',
  hired: 'been hired',
};

// GET /api/applications/[id] — Fetch single application with applicant CV and job details
export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const user = await currentUser();
    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const application = await prisma.application.findUnique({
      where: { id: params.id },
      include: {
        applicant: {
          select: {
            id: true,
            name: true,
            email: true,
            avatarUrl: true,
            bio: true,
            targetRole: true,
            cv: true,
          },
        },
        job: {
          select: {
            id: true,
            title: true,
            company: true,
            location: true,
            authorId: true,
          },
        },
      },
    });

    if (!application) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 });
    }

    // Authorization: only the job author (employer) or the applicant (student) can view
    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    const isApplicant = application.applicantId === dbUser.id;
    const isEmployer = application.job.authorId === dbUser.id;
    const isAdmin = dbUser.role === 'ADMIN';
    if (!isApplicant && !isEmployer && !isAdmin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Students viewing their own application get limited data (no CV exposure)
    if (isApplicant && !isEmployer && !isAdmin) {
      return NextResponse.json({
        application: {
          id: application.id,
          status: application.status,
          matchScore: application.matchScore,
          job: application.job,
        },
      });
    }

    return NextResponse.json({ application });
  } catch (error) {
    console.error('Application GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch application' }, { status: 500 });
  }
}

// PATCH /api/applications/[id] — Update application status (employer only)
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const user = await currentUser();
    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const application = await prisma.application.findUnique({
      where: { id: params.id },
      include: {
        job: { select: { authorId: true, title: true, company: true } },
      },
    });

    if (!application) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 });
    }

    // Only the job's author or admin can update
    if (application.job.authorId !== dbUser.id && dbUser.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { status } = await req.json();
    const validStatuses = ['applied', 'viewed', 'shortlisted', 'rejected', 'hired'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    const updated = await prisma.application.update({
      where: { id: params.id },
      data: { status },
    });

    // Notify the student about the status change
    const pastTense = STATUS_PAST_MAP[status] || status;
    await prisma.notification.create({
      data: {
        userId: application.applicantId,
        type: 'application_status',
        title: 'Application Update',
        message: `Your application for "${application.job.title}" at ${application.job.company} has ${pastTense}.`,
        link: '/student/applications',
      },
    });

    return NextResponse.json({ application: updated });
  } catch (error) {
    console.error('Application PATCH error:', error);
    return NextResponse.json({ error: 'Failed to update application' }, { status: 500 });
  }
}
