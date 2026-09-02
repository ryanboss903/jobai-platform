import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';
import { retrieveRelevantContent, buildRAGContext } from '@/lib/rag';

const MODELS = [
  'google/gemini-2.0-flash-lite-001:free',
  'google/gemini-2.0-pro-exp-02-05:free',
  'meta-llama/llama-3.3-70b-instruct:free',
  'qwen/qwen-2.5-72b-instruct:free',
  'mistralai/mistral-7b-instruct:free',
  'openrouter/auto',
];

async function callOpenRouter(
  messages: Array<{ role: string; content: string }>,
  apiKey: string
): Promise<string> {
  for (const model of MODELS) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 7000);

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://jobai.app',
          'X-Title': 'Job AI Career Coach',
        },
        body: JSON.stringify({
          model,
          messages,
          max_tokens: 1024,
          temperature: 0.7,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (response.ok) {
        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;
        if (content && content.trim().length > 5) {
          if (!content.includes('User Safety:')) {
            return content;
          }
        }
      }
      console.warn(`Model ${model} response status:`, response.status);
    } catch (err: unknown) {
      console.warn(`Model ${model} error:`, err instanceof Error ? err.message : err);
    }
  }
  throw new Error('All models failed');
}

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    const { messages, mode, courseId, courseContext, sessionId } = await req.json();
    const lastMessage = messages?.[messages.length - 1]?.content || '';

    // RAG: retrieve relevant course content (non-blocking)
    let ragContext = '';
    try {
      const ragChunks = await retrieveRelevantContent(lastMessage, 5);
      ragContext = buildRAGContext(ragChunks);
    } catch {
      // RAG failure is non-fatal
    }

    // Build course catalog
    let catalogStr = '';
    try {
      const courses = await prisma.course.findMany({
        select: {
          title: true,
          category: true,
          slug: true,
          lessons: { select: { title: true, order: true } },
        },
        orderBy: { createdAt: 'asc' },
      });
      catalogStr = courses.map(c =>
        `- ${c.title} (${c.category}): ${c.lessons.map(l => l.title).join(', ')}`
      ).join('\n');
    } catch {
      catalogStr = 'Course catalog unavailable.';
    }

    const systemPrompt = `You are Job AI Career Coach — an elite AI career advisor and course tutor dedicated to helping youth and job seekers enter and grow in the modern job market. You have deep knowledge of ALL Job AI courses, career skills, interview techniques, and CV optimization.

YOUR CAPABILITIES:
- Teach and explain any course lesson or technical concept in simple, highly practical terms
- Provide concrete advice for CV building, mock interviews, and career transitions
- Recommend targeted courses and learning paths from the Job AI catalog
- Answer career and job search questions with actionable, step-by-step guidance
- Use real-world examples (Nairobi, Lagos, Accra, Kigali, remote global roles)
- Format with clean Markdown: use **bold** headers, structured bullet points, and code/quote blocks where appropriate.

COURSE CATALOG:
${catalogStr}
${ragContext}

CRITICAL RULES:
- Give specific, high-impact answers rather than generic advice.
- Be encouraging, professional, and practical.
- Keep responses concise, organized, and easy to read on mobile and desktop.`;

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        content: generateSmartFallback(lastMessage, mode, courseContext, []),
        fallback: true,
      });
    }

    const apiMessages = [
      { role: 'system', content: systemPrompt },
      ...messages.map((m: any) => ({ role: m.role, content: m.content })),
    ];

    let content: string;
    try {
      content = await callOpenRouter(apiMessages, apiKey);
    } catch {
      content = generateSmartFallback(lastMessage, mode, courseContext, []);
    }

    // Save chat to DB (non-blocking)
    if (user?.id) {
      try {
        const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
        if (dbUser) {
          let chatSessionId = sessionId;
          if (!chatSessionId) {
            const session = await prisma.chatSession.create({
              data: {
                userId: dbUser.id,
                mode: mode || 'general',
                courseId: courseId || null,
                title: lastMessage.slice(0, 60) + (lastMessage.length > 60 ? '...' : ''),
              },
            });
            chatSessionId = session.id;
          }

          const lastUserMsg = messages?.[messages.length - 1];
          if (lastUserMsg?.role === 'user') {
            await prisma.chatMessage.create({
              data: { sessionId: chatSessionId, role: 'user', content: lastUserMsg.content },
            });
          }
          await prisma.chatMessage.create({
            data: { sessionId: chatSessionId, role: 'assistant', content },
          });

          return NextResponse.json({ content, sessionId: chatSessionId });
        }
      } catch (dbErr) {
        console.warn('Chat persistence warning:', dbErr);
      }
    }

    return NextResponse.json({ content });
  } catch (error) {
    console.error('Coach API error:', error);
    return NextResponse.json(
      { content: 'I am having trouble responding right now. Please try again in a moment.' },
      { status: 500 }
    );
  }
}

function generateSmartFallback(
  question: string,
  mode: string,
  courseContext: any,
  ragChunks: any[]
): string {
  const q = question.toLowerCase();

  if (ragChunks && ragChunks.length > 0) {
    const best = ragChunks[0];
    return `Great question! Based on our **${best.courseName}** curriculum:\n\n**Key Concept (${best.lessonTitle}):**\n${best.summary.slice(0, 500)}...\n\nWould you like a deeper breakdown or practical exercise on this?`;
  }

  if (q.includes('cv') || q.includes('resume') || q.includes('cover letter')) {
    return `### Expert CV Formula: Action Verb + Scope + Metric Result\n\n**Weak Example:** *"Responsible for customer service"*\n**High-Impact Version:** *"Resolved 40+ customer inquiries daily with a 98% satisfaction rating using Zendesk."*\n\n**Top 4 CV Rules for Job AI Candidates:**\n1. **Targeted Heading:** Tailor your professional summary to the exact role.\n2. **Quantified Achievements:** Always include numbers (%, $, count, hours saved).\n3. **ATS Keyword Alignment:** Match skills directly to job descriptions.\n4. **1-Page Standard:** Keep entry and mid-level CVs crisp and focused.\n\nTry pasting one of your current bullet points and I will enhance it for you right now!`;
  }

  if (q.includes('interview') || q.includes('star') || q.includes('question')) {
    return `### Master the STAR Interview Framework\n\nWhen answering behavioral questions, use this structure:\n\n- **Situation:** Set the scene (e.g., *"During our final term team project with 5 members..."*)\n- **Task:** Define your direct responsibility (e.g., *"I was responsible for database architecture and deadline tracking."*)\n- **Action:** Highlight YOUR specific initiatives (e.g., *"I introduced daily standups and created an automated test script."*)\n- **Result:** Conclude with measurable impact (e.g., *"We completed the deliverable 3 days ahead of schedule with zero major bugs."*)\n\n**Ready to practice?** Switch to **Interview Prep** mode above to begin a live mock interview with real-time feedback!`;
  }

  if (q.includes('course') || q.includes('recommend') || q.includes('learn') || q.includes('path')) {
    return `### Recommended Job AI Learning Roadmap\n\n**1. Career Foundations:**\n- *Career Readiness & Workplace Etiquette*\n- *High-Converting CV & Interview Mastery*\n\n**2. High-Demand Digital Tracks:**\n- *AI & Prompt Engineering Essentials*\n- *Digital Marketing & Growth Strategies*\n- *Data Analytics & Business Intelligence*\n\n**3. Technical Specialization:**\n- *IT Support & Cloud Fundamentals*\n- *Agile Project Management*\n\nWhich career domain are you targeting? I can curate a custom step-by-step weekly study schedule for you!`;
  }

  return `### Job AI Career Assistant\n\nI can help you accelerate your career journey today:\n\n- 🎯 **Career Planning & Course Selection** — Find the highest-paying skills for your goals\n- 📄 **CV & Portfolio Reviews** — Format and optimize for ATS scanning\n- 🎙️ **Interactive Mock Interviews** — Practice STAR behavioral and technical questions\n- 💼 **Job Search Tactics** — Direct outreach, networking, and application tips\n\nWhat would you like to work on right now?`;
}
