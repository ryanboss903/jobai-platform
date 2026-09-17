import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

export const dynamic = 'force-dynamic';

// GET /api/jobs — Browse active jobs (public) with search/filter/pagination
export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const search = url.searchParams.get('search') || '';
    const category = url.searchParams.get('category') || '';
    const remote = url.searchParams.get('remote');
    const status = url.searchParams.get('status') || 'active';
    const employerId = url.searchParams.get('employerId');
    const source = url.searchParams.get('source');
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '50');
    const skip = (page - 1) * limit;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {};

    if (employerId) {
      // Resolve "me" to the authenticated user's DB ID
      if (employerId === 'me') {
        const user = await currentUser();
        if (!user?.id) {
          return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
        if (!dbUser) {
          return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }
        where.authorId = dbUser.id;
      } else {
        where.authorId = employerId;
      }
      // Employer can see all their own jobs regardless of status
    } else {
      where.status = status;
    }

    if (category && category !== 'All') {
      where.category = category;
    }

    if (remote === 'true') {
      where.isRemote = true;
    }

    if (source === 'internal') {
      where.source = 'internal';
    } else if (source === 'external') {
      where.source = { not: 'internal' };
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { company: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { location: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [jobs, total] = await Promise.all([
      prisma.jobPosting.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          author: { select: { id: true, name: true, email: true } },
          _count: { select: { applications: true } },
        },
      }),
      prisma.jobPosting.count({ where }),
    ]);

    return NextResponse.json({
      jobs: jobs.map((j) => ({
        id: j.id,
        title: j.title,
        company: j.company,
        description: j.description,
        requirements: j.requirements,
        location: j.location,
        isRemote: j.isRemote,
        type: j.type,
        category: j.category,
        salary: j.salary,
        skills: j.skills,
        status: j.status,
        createdAt: j.createdAt,
        source: j.source,
        externalId: j.externalId,
        externalUrl: j.externalUrl,
        sourceName: j.sourceName,
        salaryMin: j.salaryMin,
        salaryMax: j.salaryMax,
        ingestedAt: j.ingestedAt,
        lastSeenAt: j.lastSeenAt,
        author: j.author,
        _count: j._count,
      })),
      total,
      page,
      limit,
    });
  } catch (error) {
    console.error('Jobs GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
  }
}

// POST /api/jobs — Create a new job posting (EMPLOYER or ADMIN)
export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser || (dbUser.role !== 'EMPLOYER' && dbUser.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Only employers can post jobs' }, { status: 403 });
    }

    const body = await req.json();
    const { title, company, description, requirements, location, isRemote, type, category, salary, skills, status } = body;

    if (!title || !company || !description || !location) {
      return NextResponse.json({ error: 'Title, company, description, and location are required' }, { status: 400 });
    }

    const job = await prisma.jobPosting.create({
      data: {
        authorId: dbUser.id,
        title,
        company,
        description,
        requirements: requirements || null,
        location,
        isRemote: isRemote || false,
        type: type || null,
        category: category || null,
        salary: salary || null,
        skills: skills || null,
        status: status || 'draft',
      },
    });

    return NextResponse.json({ job }, { status: 201 });
  } catch (error) {
    console.error('Jobs POST error:', error);
    return NextResponse.json({ error: 'Failed to create job' }, { status: 500 });
  }
}
