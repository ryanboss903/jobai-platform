import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

// GET: list sessions for current user
export async function GET() {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ sessions: [] });

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) return NextResponse.json({ sessions: [] });

    const sessions = await prisma.chatSession.findMany({
      where: { userId: dbUser.id },
      orderBy: { updatedAt: 'desc' },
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
    console.error('Fetch sessions error:', error);
    return NextResponse.json({ sessions: [], error: 'Failed to load sessions' });
  }
}

// POST: create a new session
export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const { title, mode, courseId } = await req.json();

    const session = await prisma.chatSession.create({
      data: {
        userId: dbUser.id,
        title: title || 'New conversation',
        mode: mode || 'general',
        courseId: courseId || null,
      },
    });

    return NextResponse.json({ session });
  } catch (error) {
    console.error('Create session error:', error);
    return NextResponse.json({ error: 'Failed to create session' }, { status: 500 });
  }
}

// DELETE: delete a session
export async function DELETE(req: Request) {
  try {
    const user = await currentUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { sessionId } = await req.json();
    if (!sessionId) return NextResponse.json({ error: 'Session ID required' }, { status: 400 });

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const session = await prisma.chatSession.findUnique({ where: { id: sessionId } });
    if (!session || session.userId !== dbUser.id) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    await prisma.chatMessage.deleteMany({ where: { sessionId } });
    await prisma.chatSession.delete({ where: { id: sessionId } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete session error:', error);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
