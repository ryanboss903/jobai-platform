import { NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = await currentUser();
    if (!user?.id) {
      return NextResponse.json({ authenticated: false, user: null });
    }

    let dbUser = await prisma.user.findUnique({
      where: { clerkId: user.id },
      include: {
        cv: true,
        certificates: {
          include: { course: { select: { category: true, title: true } } },
        },
      },
    });

    if (!dbUser) {
      // Auto-create user row if not present
      const email = user.emailAddresses[0]?.emailAddress || `user_${Date.now()}@example.com`;
      const name = `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Learner';

      dbUser = await prisma.user.create({
        data: {
          clerkId: user.id,
          email,
          name,
          role: 'STUDENT',
          onboarded: false,
        },
        include: {
          cv: true,
          certificates: {
            include: { course: { select: { category: true, title: true } } },
          },
        },
      });
    }

    return NextResponse.json({
      authenticated: true,
      user: dbUser,
    });
  } catch (error) {
    console.error('User GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 });
  }
}
