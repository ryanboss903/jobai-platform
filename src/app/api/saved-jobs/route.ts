import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

export const dynamic = 'force-dynamic';

// GET /api/saved-jobs — List student's saved/bookmarked jobs
export async function GET() {
  try {
    const user = await currentUser();
    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const savedJobs = await prisma.savedJob.findMany({
      where: { userId: dbUser.id },
      orderBy: { createdAt: 'desc' },
      include: {
        job: {
          include: {
            author: { select: { name: true } },
            _count: { select: { applications: true } },
          },
        },
      },
    });

    return NextResponse.json({
      savedJobs: savedJobs.map(s => s.job),
      savedJobIds: savedJobs.map(s => s.jobId),
    });
  } catch (error) {
    console.error('Saved jobs GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch saved jobs' }, { status: 500 });
  }
}

// POST /api/saved-jobs — Save/bookmark a job
export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const { jobId } = await req.json();
    if (!jobId) {
      return NextResponse.json({ error: 'Job ID required' }, { status: 400 });
    }

    // Upsert to prevent duplicates
    const saved = await prisma.savedJob.upsert({
      where: { userId_jobId: { userId: dbUser.id, jobId } },
      update: {},
      create: { userId: dbUser.id, jobId },
    });

    return NextResponse.json({ saved }, { status: 201 });
  } catch (error) {
    console.error('Save job error:', error);
    return NextResponse.json({ error: 'Failed to save job' }, { status: 500 });
  }
}

// DELETE /api/saved-jobs — Remove bookmark
export async function DELETE(req: Request) {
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
    if (!jobId) {
      return NextResponse.json({ error: 'Job ID required' }, { status: 400 });
    }

    await prisma.savedJob.deleteMany({
      where: { userId: dbUser.id, jobId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Unsave job error:', error);
    return NextResponse.json({ error: 'Failed to unsave job' }, { status: 500 });
  }
}
