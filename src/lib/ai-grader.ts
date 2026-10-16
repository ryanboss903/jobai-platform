// Shared AI grading for open-ended quiz/exam questions.
// Uses the same OpenRouter multi-model fallback as the AI Career Coach.

const GRADING_MODELS = [
  'liquid/lfm-2.5-2.6b:free',
  'nvidia/nemotron-3.5-lightning:free',
  'inclusionai/ling-3.0-flash-fin:free',
  'z-ai/glm-5.2:free',
  'cohere/north-mini-code:free',
];

export interface GradeResult {
  score: number; // 1-10
  feedback: string;
  aiGraded: boolean;
}

export async function gradeOpenEnded(
  question: string,
  answer: string,
  rubric: string
): Promise<GradeResult> {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey || !answer || answer.trim().length < 3) {
    return {
      score: 5,
      feedback: 'No answer provided or AI grading unavailable.',
      aiGraded: false,
    };
  }

  const systemPrompt = `You are an impartial exam grader for Job AI courses. Grade the student's answer to the question on a scale of 1-10 based on the rubric.

Rules:
- 9-10: Excellent — directly answers the question with depth, examples, and clear understanding
- 7-8: Good — answers the question correctly with some depth
- 5-6: Adequate — partially correct, shows basic understanding
- 3-4: Weak — mostly incorrect or very shallow
- 1-2: Poor — wrong, off-topic, or no real attempt

Return ONLY a valid JSON object with no markdown, no code fences: {"score": <number 1-10>, "feedback": "<one or two sentences of constructive feedback>"}`;

  for (const model of GRADING_MODELS) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://jobai.app',
          'X-Title': 'Job AI Quiz Grading',
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: 'system', content: systemPrompt },
            {
              role: 'user',
              content: `Question: ${question}\n\nRubric: ${rubric}\n\nStudent answer: ${answer}`,
            },
          ],
          temperature: 0.3,
          max_tokens: 250,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (response.ok) {
        const data = await response.json();
        const content: string = data.choices?.[0]?.message?.content || '';

        // Robust JSON extraction — handles code fences and surrounding text
        const jsonMatch = content.match(/\{[\s\S]*?\}/);
        if (jsonMatch) {
          try {
            const parsed = JSON.parse(jsonMatch[0]);
            const score = Math.min(10, Math.max(1, Number(parsed.score) || 5));
            const feedback = String(parsed.feedback || '').substring(0, 300);
            return { score, feedback, aiGraded: true };
          } catch {
            // JSON malformed — try next model
          }
        }
      }
    } catch {
      // Model failed or timed out — try next model
    }
  }

  // All models failed — give neutral fallback score so student is not blocked
  return {
    score: 6,
    feedback: 'Your answer has been recorded. AI grading was temporarily unavailable, so a neutral score was applied.',
    aiGraded: false,
  };
}
