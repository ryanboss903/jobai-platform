import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

export async function GET() {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ sessions: [] });

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) return NextResponse.json({ sessions: [] });

    const sessions = await prisma.interviewSession.findMany({
      where: { userId: dbUser.id },
      orderBy: { createdAt: 'desc' },
      include: {
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
          select: { content: true, role: true },
        },
      },
    });

    return NextResponse.json({ sessions });
  } catch (error) {
    console.error('Fetch interview sessions error:', error);
    return NextResponse.json({ sessions: [] });
  }
}

export async function DELETE(req: Request) {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { sessionId } = await req.json();
    if (!sessionId) return NextResponse.json({ error: 'Session ID required' }, { status: 400 });

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const session = await prisma.interviewSession.findUnique({ where: { id: sessionId } });
    if (!session || session.userId !== dbUser.id) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    await prisma.interviewMessage.deleteMany({ where: { sessionId } });
    await prisma.interviewSession.delete({ where: { id: sessionId } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete interview session error:', error);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
