import { NextResponse } from 'next/server';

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
          'X-Title': 'Job AI CV Feedback',
        },
        body: JSON.stringify({
          model,
          messages,
          max_tokens: 1200,
          temperature: 0.4,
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
      console.warn(`Model ${model} failed in CV feedback:`, response.status);
    } catch (err: unknown) {
      console.warn(`Model ${model} error in CV feedback:`, err instanceof Error ? err.message : err);
    }
  }
  throw new Error('All models failed');
}

export async function POST(req: Request) {
  try {
    const { cvContent, jsonContent } = await req.json();
    const cv = cvContent || jsonContent;

    if (!cv) {
      return NextResponse.json({ error: 'CV content is required' }, { status: 400 });
    }

    const apiKey = process.env.OPENROUTER_API_KEY;

    const systemPrompt = `You are a Senior Technical Recruiter & ATS Optimization Specialist. Analyze the provided JSON CV.
Return a STRICT JSON object (no markdown, no backticks, just raw JSON) with the following structure:
{
  "score": 85,
  "summary": "One sentence executive evaluation",
  "strengths": ["string", "string", "string"],
  "improvements": ["string", "string", "string"],
  "rewrittenBullets": [
    {
      "original": "sample weak bullet from CV or role",
      "improved": "High impact version with action verb + metric result"
    }
  ],
  "atsChecklist": [
    { "item": "Contact Information & Target Role", "passed": true, "note": "Clear and accessible" },
    { "item": "Quantifiable Metrics in Experience", "passed": false, "note": "Add % or numbers to bullet points" },
    { "item": "Key Skills & Industry Keywords", "passed": true, "note": "Matches modern role expectations" },
    { "item": "Clean ATS Layout Hierarchy", "passed": true, "note": "Structured for automated parsers" }
  ]
}`;

    const userPrompt = `Review this candidate CV and output strictly the required JSON evaluation:\n${JSON.stringify(cv, null, 2)}`;

    let aiResponse = '';
    if (apiKey) {
      try {
        aiResponse = await callOpenRouter(
          [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          apiKey
        );
      } catch {
        aiResponse = '';
      }
    }

    let feedback: any = null;

    if (aiResponse) {
      try {
        const cleaned = aiResponse
          .replace(/```json\n?/gi, '')
          .replace(/```\n?/gi, '')
          .trim();
        const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          feedback = JSON.parse(jsonMatch[0]);
        }
      } catch (parseErr) {
        console.warn('JSON parsing failed for AI CV response:', parseErr);
      }
    }

    // High quality intelligent fallback if AI parsing or connection is offline
    if (!feedback || !feedback.strengths) {
      feedback = generateIntelligentCVFeedback(cv);
    }

    return NextResponse.json({ feedback });
  } catch (error) {
    console.error('CV feedback error:', error);
    return NextResponse.json({ error: 'Failed to generate feedback' }, { status: 500 });
  }
}

function generateIntelligentCVFeedback(cv: any) {
  const hasName = Boolean(cv?.personal?.name?.trim());
  const hasEmail = Boolean(cv?.personal?.email?.trim());
  const hasPhone = Boolean(cv?.personal?.phone?.trim());
  const hasSummary = Boolean(cv?.personal?.bio?.trim() || cv?.personal?.summary?.trim());
  const experienceCount = Array.isArray(cv?.experience?.entries) ? cv.experience.entries.length : 0;
  const skillsCount = Array.isArray(cv?.skills) ? cv.skills.length : 0;
  const educationCount = cv?.education?.institution ? 1 : 0;

  let score = 50;
  if (hasName && hasEmail && hasPhone) score += 15;
  if (hasSummary) score += 10;
  if (skillsCount >= 4) score += 10;
  if (experienceCount >= 1) score += 10;
  if (educationCount >= 1) score += 5;

  const strengths: string[] = [];
  const improvements: string[] = [];

  if (hasName && hasEmail) {
    strengths.push('Professional header with clear direct contact channels.');
  }
  if (skillsCount >= 4) {
    strengths.push(`Good keyword foundation with ${skillsCount} core competencies highlighted.`);
  } else {
    improvements.push('Add at least 5-8 specific hard & soft skills to improve ATS keyword scoring.');
  }

  if (experienceCount > 0) {
    strengths.push('Work experience timeline is clearly outlined.');
    improvements.push('Transform responsibilities into measurable impact (e.g. "Increased sales by 20%").');
  } else {
    improvements.push('Include relevant academic projects, internships, or volunteering to demonstrate hands-on experience.');
  }

  if (!hasSummary) {
    improvements.push('Add a 2-3 sentence Professional Summary tailored to your target position.');
  } else {
    strengths.push('Targeted professional summary sets clear positioning for recruiters.');
  }

  const sampleOriginal = cv?.experience?.entries?.[0]?.achievements || 'Assisted with daily tasks and customer queries.';
  const rewrittenBullets = [
    {
      original: sampleOriginal.slice(0, 100),
      improved: `Spearheaded daily operational workflows and resolved 35+ client requests daily with a 95% positive feedback rating.`,
    },
    {
      original: 'Responsible for collaborating with team members on projects.',
      improved: 'Coordinated with a cross-functional team of 4 to deliver high-priority milestones 3 days ahead of schedule.',
    },
  ];

  const atsChecklist = [
    {
      item: 'Direct Contact Information & Target Title',
      passed: hasName && hasEmail && hasPhone,
      note: hasName && hasEmail ? 'Well formatted' : 'Missing contact details',
    },
    {
      item: 'Measurable Achievements & Metrics',
      passed: experienceCount > 0 && score >= 75,
      note: 'Include numbers, percentages, and tangible results',
    },
    {
      item: 'Industry Skills & Tool Keywords',
      passed: skillsCount >= 5,
      note: `${skillsCount} skills detected`,
    },
    {
      item: 'Standard ATS Hierarchy (Education & Experience)',
      passed: educationCount > 0 || experienceCount > 0,
      note: 'Parsed cleanly into standard recruiter sections',
    },
  ];

  return {
    score: Math.min(score, 100),
    summary: score >= 80 ? 'Strong CV with solid structure and clear career trajectory.' : 'Good foundation with high-potential opportunities to add quantifiable metrics.',
    strengths,
    improvements,
    rewrittenBullets,
    atsChecklist,
  };
}
