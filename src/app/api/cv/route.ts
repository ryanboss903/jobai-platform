import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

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

    const cv = await prisma.cV.findUnique({ where: { userId: dbUser.id } });
    return NextResponse.json({ cv: cv || null });
  } catch (error) {
    console.error('CV GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch CV' }, { status: 500 });
  }
}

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

    const { jsonContent, templateChoice } = await req.json();

    const cv = await prisma.cV.upsert({
      where: { userId: dbUser.id },
      update: { jsonContent, templateChoice },
      create: { userId: dbUser.id, jsonContent, templateChoice },
    });

    return NextResponse.json({ cv });
  } catch (error) {
    console.error('CV POST error:', error);
    return NextResponse.json({ error: 'Failed to save CV' }, { status: 500 });
  }
}
