import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

export const dynamic = 'force-dynamic';

// GET /api/jobs/[id] — Fetch single job (public for active, employer-only for draft/closed)
export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const job = await prisma.jobPosting.findUnique({
      where: { id: params.id },
      include: {
        author: { select: { id: true, name: true, email: true } },
        _count: { select: { applications: true } },
      },
    });

    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    // Non-active jobs are only visible to the job's author (employer) or admin
    if (job.status !== 'active') {
      const user = await currentUser();
      if (!user?.id) {
        return NextResponse.json({ error: 'Job not found' }, { status: 404 });
      }
      const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
      if (!dbUser || (job.authorId !== dbUser.id && dbUser.role !== 'ADMIN')) {
        return NextResponse.json({ error: 'Job not found' }, { status: 404 });
      }
    }

    return NextResponse.json({ job });
  } catch (error) {
    console.error('Job GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch job' }, { status: 500 });
  }
}

// PATCH /api/jobs/[id] — Update job posting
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

    const job = await prisma.jobPosting.findUnique({ where: { id: params.id } });
    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    // Only the author or an admin can update
    if (job.authorId !== dbUser.id && dbUser.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json();
    const previousStatus = job.status;

    const updated = await prisma.jobPosting.update({
      where: { id: params.id },
      data: {
        ...(body.title !== undefined && { title: body.title }),
        ...(body.company !== undefined && { company: body.company }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.requirements !== undefined && { requirements: body.requirements }),
        ...(body.location !== undefined && { location: body.location }),
        ...(body.isRemote !== undefined && { isRemote: body.isRemote }),
        ...(body.type !== undefined && { type: body.type }),
        ...(body.category !== undefined && { category: body.category }),
        ...(body.salary !== undefined && { salary: body.salary }),
        ...(body.skills !== undefined && { skills: body.skills }),
        ...(body.status !== undefined && { status: body.status }),
      },
    });

    // If job was closed, notify students who saved it
    if (body.status === 'closed' && previousStatus !== 'closed') {
      const savedByUsers = await prisma.savedJob.findMany({
        where: { jobId: params.id },
        select: { userId: true },
      });

      if (savedByUsers.length > 0) {
        await prisma.notification.createMany({
          data: savedByUsers.map(s => ({
            userId: s.userId,
            type: 'job_closed',
            title: 'Saved Job Closed',
            message: `"${job.title}" at ${job.company} is no longer accepting applications.`,
            link: '/student/jobs',
          })),
        });
      }
    }

    return NextResponse.json({ job: updated });
  } catch (error) {
    console.error('Job PATCH error:', error);
    return NextResponse.json({ error: 'Failed to update job' }, { status: 500 });
  }
}

// DELETE /api/jobs/[id] — Delete a job posting
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const user = await currentUser();
    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const job = await prisma.jobPosting.findUnique({ where: { id: params.id } });
    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    if (job.authorId !== dbUser.id && dbUser.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    await prisma.jobPosting.delete({ where: { id: params.id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Job DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete job' }, { status: 500 });
  }
}
