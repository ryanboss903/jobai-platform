import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@clerk/nextjs/server';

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
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://jobai.app',
          'X-Title': 'Job AI Interview Prep',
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
        if (content && content.trim().length > 10 && !content.includes('User Safety:')) {
          return content;
        }
      }
      console.warn(`Model ${model} failed:`, response.status);
    } catch (err: unknown) {
      console.warn(`Model ${model} error:`, err instanceof Error ? err.message : err);
    }
  }
  throw new Error('All models failed');
}

const FIELD_LABELS: Record<string, string> = {
  general: 'General / Entry-Level',
  retail: 'Retail / Customer Service',
  it: 'IT / Tech Support',
  sales: 'Sales & Business Development',
  admin: 'Administrative / Operations',
};

const QUESTIONS: Record<string, string[]> = {
  general: [
    "Tell me about yourself and what motivated you to pursue this career path.",
    "What would you consider your biggest strength, and how will it help you excel in this role?",
    "Describe a challenging situation or project you tackled recently. How did you resolve it?",
    "Tell me about a time you had to work closely with a teammate or classmate who had a different opinion. How did you handle it?",
    "How do you prioritize your daily responsibilities when faced with tight deadlines or multiple tasks?",
    "Where do you see yourself professionally in two to three years, and what skills do you want to master?",
  ],
  retail: [
    "Tell me about yourself and what excites you about working in retail and customer service.",
    "Imagine a customer is upset because a product is out of stock. How would you handle this calmly and professionally?",
    "Describe a time you worked as part of a busy team to achieve a daily store or project target.",
    "How do you handle a high-pressure shift with long queues and demanding shoppers?",
    "What steps do you take to learn new product details and promotions quickly?",
    "Why should our store hire you, and how would you represent our brand to shoppers?",
  ],
  it: [
    "Tell me about your background in technology and why you're passionate about IT support.",
    "A user reports that their system has frozen and they have unsaved work. How do you troubleshoot and assist them?",
    "How do you explain a complex technical issue or fix to a non-technical user or client?",
    "Describe a technical problem you solved where documentation was scarce or unavailable.",
    "How do you maintain cybersecurity awareness and keep your software tools updated?",
    "What tech stack or tools are you currently learning to advance your technical skills?",
  ],
  sales: [
    "Tell me about your background and why you are drawn to sales and client engagement.",
    "How do you build trust with a prospect who is hesitant or skeptical during an initial call?",
    "Describe a time you persuaded a reluctant stakeholder or customer to adopt your recommendation.",
    "How do you handle rejection or losing a deal, and how do you stay motivated for the next opportunity?",
    "If you notice you are behind on your monthly target with two weeks remaining, what action plan would you execute?",
    "What qualities make a great salesperson in today's digital and relationship-driven market?",
  ],
  admin: [
    "Tell me about your organizational background and why you want this administrative role.",
    "How do you manage multiple competing priorities when two managers assign urgent tasks simultaneously?",
    "Describe a process or document tracking system you created or improved in a past role or study group.",
    "How do you ensure 100% data accuracy and maintain confidentiality when handling sensitive records?",
    "Tell me about a time you resolved an unexpected scheduling or communication conflict in an office environment.",
    "What office software and digital productivity tools are you most proficient with?",
  ],
};

function getFieldContext(field: string): string {
  const contexts: Record<string, string> = {
    general: 'entry-level positions across various industries',
    retail: 'retail stores, customer experience roles, and hospitality',
    it: 'IT support, helpdesk, network administration, and junior technical roles',
    sales: 'sales executive, business development, and account management roles',
    admin: 'administrative assistant, office coordinator, and operations roles',
  };
  return contexts[field] || contexts.general;
}

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    const body = await req.json();
    const { sessionId, field = 'general', message } = body;

    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    let interviewSessionId = sessionId;
    const activeField = field in QUESTIONS ? field : 'general';
    const fieldQuestions = QUESTIONS[activeField] || QUESTIONS.general;

    if (!interviewSessionId) {
      // Start a new session
      const session = await prisma.interviewSession.create({
        data: {
          userId: dbUser.id,
          field: activeField,
        },
      });
      interviewSessionId = session.id;

      const firstQuestion = fieldQuestions[0];
      const initialGreeting = `### Welcome to your Job AI Mock Interview! 🎯\n\nI will be your AI hiring interviewer for **${FIELD_LABELS[activeField]}** roles. We will go through **6 realistic interview questions**.\n\nAfter each of your responses, I will provide brief STAR-method feedback and coaching tips, then proceed to the next question.\n\n---\n\n#### 📌 **Question 1 of 6:**\n**"${firstQuestion}"**\n\n*Take your time to structure your answer. Tip: Use clear examples and highlight your personal actions.*`;

      await prisma.interviewMessage.create({
        data: {
          sessionId: interviewSessionId,
          role: 'assistant',
          content: initialGreeting,
        },
      });

      return NextResponse.json({
        sessionId: interviewSessionId,
        questionIndex: 1,
        totalQuestions: 6,
        message: { role: 'assistant', content: initialGreeting },
      });
    }

    // Load existing session and count previous user replies
    const session = await prisma.interviewSession.findUnique({
      where: { id: interviewSessionId },
      include: { messages: { orderBy: { createdAt: 'asc' } } },
    });

    if (!session || session.userId !== dbUser.id) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    const currentField = session.field || activeField;
    const currentQuestions = QUESTIONS[currentField] || QUESTIONS.general;

    // Count previous user responses
    const prevUserMessages = session.messages.filter((m) => m.role === 'user');
    const userStepIndex = prevUserMessages.length + 1; // 1 = answered Q1, 2 = answered Q2, ...

    // Save user's current response
    if (message) {
      await prisma.interviewMessage.create({
        data: {
          sessionId: interviewSessionId,
          role: 'user',
          content: message,
        },
      });
    }

    let aiContent: string;

    if (userStepIndex >= 6) {
      // Completed all 6 questions -> Final Evaluation Summary
      aiContent = `### 🎉 Mock Interview Complete — Excellent Work!\n\nHere is your **Job AI Performance Scorecard** for **${FIELD_LABELS[currentField]}**:\n\n#### 🌟 **Key Strengths Observed:**\n1. **Clear Articulation:** You answered all 6 questions thoroughly and demonstrated strong commitment.\n2. **Practical Problem Solving:** You showed self-initiative and a solid learning mindset.\n3. **Relevance:** Your examples aligned well with the demands of the role.\n\n#### 💡 **High-Impact Areas for Improvement (STAR Method):**\n1. **Quantify Results:** Whenever mentioning achievements, include measurable metrics (e.g., *"increased efficiency by 25%"*, *"served 50+ clients daily"*).\n2. **Emphasize "I" over "We":** Make sure the interviewer knows exactly what *you* personally did in team situations.\n3. **Reverse Questions:** In real interviews, prepare 2-3 questions for the interviewer regarding team growth and company culture.\n\nWould you like to practice another session or switch to **CV Builder** to align your resume with these interview answers?`;
    } else {
      const nextQIndex = userStepIndex; // 0-indexed for the next question (index 1 is Q2, index 2 is Q3...)
      const nextQuestion = currentQuestions[nextQIndex];
      const qNumber = nextQIndex + 1;

      // Try AI for dynamic evaluation of user response + next question
      const systemPrompt = `You are a professional hiring manager conducting a mock interview for ${getFieldContext(currentField)}.
The candidate just answered Question ${userStepIndex} of 6.
Provide 2-3 sentences of constructive STAR feedback on their specific answer (mentioning 1 strong point and 1 quick tip).
Then, ask the EXACT next question: "${nextQuestion}".
Format with markdown and clearly label the next question as "Question ${qNumber} of 6".`;

      const promptMessages = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Candidate answer to question ${userStepIndex}: "${message}"` },
      ];

      let openRouterAnswer = '';
      if (apiKey) {
        try {
          openRouterAnswer = await callOpenRouter(promptMessages, apiKey);
        } catch {
          openRouterAnswer = '';
        }
      }

      if (openRouterAnswer && openRouterAnswer.length > 20) {
        aiContent = openRouterAnswer;
      } else {
        // Deterministic, non-repetitive fallback
        aiContent = `### ✅ Feedback on Question ${userStepIndex}:\nGood structure and relevant context in your answer! To make it even more persuasive, remember to emphasize the specific actions *you* took and the tangible outcome.\n\n---\n\n#### 📌 **Question ${qNumber} of 6:**\n**"${nextQuestion}"**\n\n*Structure your thoughts with the STAR method (Situation, Task, Action, Result).*`;
      }
    }

    // Save AI message to DB
    await prisma.interviewMessage.create({
      data: {
        sessionId: interviewSessionId,
        role: 'assistant',
        content: aiContent,
      },
    });

    return NextResponse.json({
      sessionId: interviewSessionId,
      questionIndex: Math.min(userStepIndex + 1, 6),
      totalQuestions: 6,
      isFinished: userStepIndex >= 6,
      message: { role: 'assistant', content: aiContent },
    });
  } catch (error) {
    console.error('Interview API error:', error);
    return NextResponse.json(
      { error: 'Failed to process interview request' },
      { status: 500 }
    );
  }
}
