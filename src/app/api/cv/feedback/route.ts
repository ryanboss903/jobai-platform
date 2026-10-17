import { NextResponse } from 'next/server';

// Same working model chain as the AI Career Coach
const MODELS = [
  'liquid/lfm-2.5-2.6b:free',
  'nvidia/nemotron-3.5-lightning:free',
  'inclusionai/ling-3.0-flash-fin:free',
  'z-ai/glm-5.2:free',
  'cohere/north-mini-code:free',
];

async function callOpenRouter(
  messages: Array<{ role: string; content: string }>,
  apiKey: string
): Promise<string> {
  for (const model of MODELS) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 12000);

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://jobai.app',
          'X-Title': 'Job AI CV Feedback',
        },
        body: JSON.stringify({
          model,
          messages,
          max_tokens: 1500,
          temperature: 0.4,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (response.ok) {
        const data = await response.json();
        const content = data.choices?.[0]?.message?.content;
        if (content && content.trim().length > 10) {
          return content;
        }
      }
    } catch {
      // Try next model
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

    const systemPrompt = `You are a Senior Technical Recruiter & ATS Optimization Specialist reviewing a candidate's CV (African job market focus: Kenya, Nigeria, Ghana, South Africa).

Analyze the CV JSON and return ONLY a raw JSON object (no markdown, no backticks) with this EXACT structure:
{
  "score": 85,
  "summary": "One sentence executive evaluation",
  "strengths": ["string", "string"],
  "improvements": ["string", "string"],
  "suggestedSkills": {
    "technical": ["max 6 specific skills the candidate SHOULD add for their target role"],
    "soft": ["max 3 soft skills"],
    "tools": ["max 4 specific tools/apps e.g. Excel, Google Workspace, Zendesk"]
  },
  "rewrittenBullets": [
    { "original": "weak bullet from the CV (or a likely generic one)", "improved": "Action verb + specific task + measurable result", "experienceIndex": 0 }
  ],
  "atsChecklist": [
    { "item": "Contact Information Complete", "passed": true, "note": "brief note" },
    { "item": "Professional Summary Targeted", "passed": false, "note": "brief note" },
    { "item": "Quantified Achievements", "passed": false, "note": "brief note" },
    { "item": "Relevant Skills Keywords", "passed": true, "note": "brief note" },
    { "item": "Clean ATS Layout", "passed": true, "note": "brief note" }
  ]
}

Rules:
- score: 0-100 honest ATS estimate
- experienceIndex: the 0-based index in experience.entries the improved bullet should replace/append to
- suggestedSkills: only skills the candidate does NOT already have; tailored to their targetRole
- If CV is nearly empty, still return the full structure with lower score and constructive items`;

    const userPrompt = `Review this CV and return the JSON evaluation:\n${JSON.stringify(cv, null, 2)}`;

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

    // Validate AI feedback — fall back to intelligent local analysis if invalid
    if (!feedback || typeof feedback.score !== 'number' || !feedback.strengths) {
      feedback = generateIntelligentCVFeedback(cv);
      feedback.source = 'local';
    } else {
      feedback.source = 'ai';
      // Ensure suggestedSkills exists and filter out skills the candidate already has
      const existing = new Set(
        [
          ...(cv?.skills?.technical || []),
          ...(cv?.skills?.soft || []),
          ...(cv?.skills?.tools || []),
          ...(cv?.skills?.languages || []),
        ].map((s: string) => s.toLowerCase().trim())
      );
      const filterNew = (arr: unknown) =>
        Array.isArray(arr)
          ? arr.filter((s: unknown) => typeof s === 'string' && s.trim() && !existing.has(s.toLowerCase().trim())).slice(0, 6)
          : [];
      feedback.suggestedSkills = {
        technical: filterNew(feedback.suggestedSkills?.technical),
        soft: filterNew(feedback.suggestedSkills?.soft),
        tools: filterNew(feedback.suggestedSkills?.tools),
      };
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
  const skillsCount = Array.isArray(cv?.skills)
    ? cv.skills.length
    : (cv?.skills?.technical?.length || 0) + (cv?.skills?.soft?.length || 0) + (cv?.skills?.tools?.length || 0);
  const educationCount = cv?.education?.entries?.length || (cv?.education?.institution ? 1 : 0);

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
      improved: 'Spearheaded daily operational workflows and resolved 35+ client requests daily with a 95% positive feedback rating.',
      experienceIndex: 0,
    },
    {
      original: 'Responsible for collaborating with team members on projects.',
      improved: 'Coordinated with a cross-functional team of 4 to deliver high-priority milestones 3 days ahead of schedule.',
      experienceIndex: 0,
    },
  ];

  const targetRole = cv?.personal?.targetRole || 'your target role';
  const suggestedSkills = {
    technical: ['Data Entry & Reporting', 'Customer Relationship Management'].filter(() => skillsCount < 8),
    soft: ['Communication', 'Problem Solving', 'Teamwork'].filter(() => skillsCount < 8),
    tools: ['Google Workspace', 'Microsoft Excel', 'WhatsApp Business'].filter(() => skillsCount < 8),
  };

  const atsChecklist = [
    {
      item: 'Contact Information Complete',
      passed: hasName && hasEmail && hasPhone,
      note: hasName && hasEmail ? 'Well formatted' : 'Add name, email and phone',
    },
    {
      item: 'Professional Summary Targeted',
      passed: hasSummary,
      note: hasSummary ? 'Sets clear positioning for recruiters' : `Add a 2-3 sentence summary for ${targetRole}`,
    },
    {
      item: 'Quantified Achievements',
      passed: experienceCount > 0 && /\d/.test(String(sampleOriginal)),
      note: 'Include numbers, percentages, and tangible results',
    },
    {
      item: 'Relevant Skills Keywords',
      passed: skillsCount >= 5,
      note: `${skillsCount} skills detected`,
    },
    {
      item: 'Clean ATS Layout',
      passed: educationCount > 0 || experienceCount > 0,
      note: 'Parsed cleanly into standard recruiter sections',
    },
  ];

  return {
    score: Math.min(score, 100),
    summary: score >= 80 ? 'Strong CV with solid structure and clear career trajectory.' : 'Good foundation with high-potential opportunities to add quantifiable metrics.',
    strengths,
    improvements,
    suggestedSkills,
    rewrittenBullets,
    atsChecklist,
    source: 'local',
  };
}
