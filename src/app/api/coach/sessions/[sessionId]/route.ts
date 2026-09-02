import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

// GET: fetch messages for a session
export async function GET(
  req: Request,
  { params }: { params: { sessionId: string } }
) {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ messages: [], error: 'Unauthorized' }, { status: 401 });

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) return NextResponse.json({ messages: [], error: 'User not found' }, { status: 404 });

    // Verify ownership
    const session = await prisma.chatSession.findUnique({ where: { id: params.sessionId } });
    if (!session || session.userId !== dbUser.id) {
      return NextResponse.json({ messages: [], error: 'Session not found' }, { status: 404 });
    }

    const messages = await prisma.chatMessage.findMany({
      where: { sessionId: params.sessionId },
      orderBy: { createdAt: 'asc' },
    });

    return NextResponse.json({ messages, session });
  } catch (error) {
    console.error('Fetch messages error:', error);
    return NextResponse.json({ messages: [], error: 'Failed to load messages' });
  }
}
