import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

export async function GET(
  req: Request,
  { params }: { params: { sessionId: string } }
) {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ messages: [], error: 'Unauthorized' }, { status: 401 });

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) return NextResponse.json({ messages: [], error: 'User not found' }, { status: 404 });

    const session = await prisma.interviewSession.findUnique({ where: { id: params.sessionId } });
    if (!session || session.userId !== dbUser.id) {
      return NextResponse.json({ messages: [], error: 'Session not found' }, { status: 404 });
    }

    const messages = await prisma.interviewMessage.findMany({
      where: { sessionId: params.sessionId },
      orderBy: { createdAt: 'asc' },
    });

    return NextResponse.json({ messages, session });
  } catch (error) {
    console.error('Fetch interview messages error:', error);
    return NextResponse.json({ messages: [], error: 'Failed to load messages' });
  }
}
