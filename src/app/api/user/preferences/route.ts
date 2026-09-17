import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = await currentUser();
    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { clerkId: user.id },
      select: {
        desiredCategories: true,
        desiredLocation: true,
        openToRemote: true,
        jobMatchNotify: true,
        jobMatchFrequency: true,
      },
    });

    if (!dbUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({
      desiredCategories: dbUser.desiredCategories,
      desiredLocation: dbUser.desiredLocation,
      openToRemote: dbUser.openToRemote,
      jobMatchNotify: dbUser.jobMatchNotify,
      jobMatchFrequency: dbUser.jobMatchFrequency,
    });
  } catch (error) {
    console.error('Preferences GET error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch preferences' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const user = await currentUser();
    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const body = await req.json();
    const {
      desiredCategories,
      desiredLocation,
      openToRemote,
      jobMatchNotify,
      jobMatchFrequency,
    } = body;

    const updateData: Record<string, unknown> = {};

    if (desiredCategories !== undefined) {
      if (!Array.isArray(desiredCategories)) {
        return NextResponse.json(
          { error: 'desiredCategories must be an array' },
          { status: 400 }
        );
      }
      const validCategories = ['Tech', 'Customer Support', 'Sales', 'Admin', 'Marketing'];
      const invalid = desiredCategories.filter(
        (c: string) => !validCategories.includes(c)
      );
      if (invalid.length > 0) {
        return NextResponse.json(
          { error: `Invalid categories: ${invalid.join(', ')}. Valid: ${validCategories.join(', ')}` },
          { status: 400 }
        );
      }
      updateData.desiredCategories = desiredCategories;
    }

    if (desiredLocation !== undefined) {
      updateData.desiredLocation =
        typeof desiredLocation === 'string' && desiredLocation.trim()
          ? desiredLocation.trim()
          : null;
    }

    if (openToRemote !== undefined) {
      updateData.openToRemote = Boolean(openToRemote);
    }

    if (jobMatchNotify !== undefined) {
      updateData.jobMatchNotify = Boolean(jobMatchNotify);
    }

    if (jobMatchFrequency !== undefined) {
      if (!['run', 'daily'].includes(jobMatchFrequency)) {
        return NextResponse.json(
          { error: 'jobMatchFrequency must be "run" or "daily"' },
          { status: 400 }
        );
      }
      updateData.jobMatchFrequency = jobMatchFrequency;
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { error: 'No valid fields to update' },
        { status: 400 }
      );
    }

    await prisma.user.update({
      where: { id: dbUser.id },
      data: updateData,
    });

    return NextResponse.json({ success: true, updated: Object.keys(updateData) });
  } catch (error) {
    console.error('Preferences PATCH error:', error);
    return NextResponse.json(
      { error: 'Failed to update preferences' },
      { status: 500 }
    );
  }
}
