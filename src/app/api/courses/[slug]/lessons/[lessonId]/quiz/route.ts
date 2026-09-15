import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  req: Request,
  { params }: { params: { slug: string; lessonId: string } }
) {
  try {
    const quiz = await prisma.quiz.findUnique({
      where: { lessonId: params.lessonId },
      include: {
        questions: {
          orderBy: { order: 'asc' },
          select: {
            id: true,
            question: true,
            questionSw: true,
            type: true,
            options: true,
            correctOption: true,
            rubric: true,
            order: true,
          },
        },
      },
    });

    if (!quiz) {
      return NextResponse.json({ error: 'Quiz not found' }, { status: 404 });
    }

    // Parse options Json field (may be stored as string)
    const questions = quiz.questions.map(q => {
      let parsed = [];
      try {
        parsed = typeof q.options === 'string' ? JSON.parse(q.options) : (q.options || []);
      } catch {
        parsed = [];
      }
      return {
        ...q,
        options: parsed,
        correctOption: undefined, // Don't send correct answer to client
      };
    });

    return NextResponse.json({ quiz: { ...quiz, questions } });
  } catch (error) {
    console.error('Fetch quiz error:', error);
    return NextResponse.json({ error: 'Failed to fetch quiz' }, { status: 500 });
  }
}
