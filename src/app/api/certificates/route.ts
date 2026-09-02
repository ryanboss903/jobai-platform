import { NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { clerkId: user.id },
      include: {
        certificates: {
          include: {
            course: true,
            user: {
              select: { name: true, email: true }
            }
          },
          orderBy: { issuedAt: 'desc' }
        }
      }
    });

    if (!dbUser) {
      return NextResponse.json({ certificates: [] });
    }

    return NextResponse.json({ certificates: dbUser.certificates });
  } catch (error) {
    console.error('Fetch certificates error:', error);
    return NextResponse.json({ error: 'Failed to fetch certificates' }, { status: 500 });
  }
}
