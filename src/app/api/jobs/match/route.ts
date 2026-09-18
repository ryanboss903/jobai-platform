import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';
import { computeMatchScore } from '@/lib/job-matcher';

export const dynamic = 'force-dynamic';

// GET /api/jobs/match — Returns active jobs ranked by match score for the authenticated student
export async function GET() {
  try {
    const user = await currentUser();
    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { clerkId: user.id },
      include: {
        cv: true,
        certificates: {
          include: { course: { select: { category: true, title: true } } },
        },
      },
    });

    if (!dbUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Fetch all active jobs
    const jobs = await prisma.jobPosting.findMany({
      where: { status: 'active' },
      orderBy: { createdAt: 'desc' },
      include: {
        author: { select: { id: true, name: true } },
        _count: { select: { applications: true } },
      },
    });

    // Parse student's CV data safely
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rawCvData = dbUser.cv?.jsonContent as Record<string, unknown> | null;
    const cvData = rawCvData && Object.keys(rawCvData).length > 0 ? rawCvData : null;
    
    // Parse student's DB onboarding skills
    const onboardingSkills = Array.isArray(dbUser.skills) ? (dbUser.skills as string[]) : [];

    // Course categories from certificates
    const courseCategories = dbUser.certificates.map((c) => c.course.category);

    const studentProfile = {
      targetRole: dbUser.targetRole,
      onboardingSkills,
      cv: cvData,
      courseCategories,
    };

    // Score each job
    const scoredJobs = jobs.map((job) => {
      let jobSkills: string[] = [];
      if (Array.isArray(job.skills)) {
        jobSkills = job.skills as string[];
      } else if (typeof job.skills === 'string') {
        try { jobSkills = JSON.parse(job.skills); } catch { jobSkills = []; }
      }

      const matchResult = computeMatchScore(
        {
          title: job.title,
          description: job.description,
          requirements: job.requirements,
          category: job.category,
          skills: jobSkills,
        },
        studentProfile
      );

      return {
        id: job.id,
        title: job.title,
        company: job.company,
        description: job.description,
        requirements: job.requirements,
        location: job.location,
        isRemote: job.isRemote,
        type: job.type,
        category: job.category,
        salary: job.salary,
        status: job.status,
        createdAt: job.createdAt,
        source: job.source,
        externalId: job.externalId,
        externalUrl: job.externalUrl,
        sourceName: job.sourceName,
        salaryMin: job.salaryMin,
        salaryMax: job.salaryMax,
        ingestedAt: job.ingestedAt,
        lastSeenAt: job.lastSeenAt,
        author: job.author,
        _count: job._count,
        skills: jobSkills,
        matchScore: matchResult.score,
        matchReasons: matchResult.reasons,
        matchBreakdown: matchResult.breakdown,
      };
    });

    // Sort by match score descending
    scoredJobs.sort((a, b) => b.matchScore - a.matchScore);

    // Split into recommended (>=40%) and others
    const recommended = scoredJobs.filter((j) => j.matchScore >= 40);
    const others = scoredJobs.filter((j) => j.matchScore < 40);

    return NextResponse.json({
      recommended,
      others,
      allJobs: scoredJobs,
      hasCv: !!cvData,
      onboarded: dbUser.onboarded,
      totalJobs: jobs.length,
    });
  } catch (error) {
    console.error('Job match error:', error);
    return NextResponse.json({ error: 'Failed to compute matches' }, { status: 500 });
  }
}
