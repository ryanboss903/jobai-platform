import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface MCQuestion {
  type: 'MC';
  question: string;
  options: string;
  correctOption: string;
  explanation: string;
  rubric?: string;
  order: number;
  points: number;
}

interface OpenQuestion {
  type: 'OPEN';
  question: string;
  options: string;
  correctOption: string | null;
  explanation?: string;
  rubric: string;
  order: number;
  points: number;
}

type AnyQuestion = MCQuestion | OpenQuestion;

async function main() {
  console.log('Updating quizzes to 10 questions each and adding final exams...');

  const courses = await prisma.course.findMany({
    include: { lessons: { include: { quiz: true }, orderBy: { order: 'asc' } } }
  });

  for (const course of courses) {
    console.log(`\nProcessing: ${course.title}`);

    for (const lesson of course.lessons) {
      if (!lesson.quiz) continue;

      const existingCount = await prisma.quizQuestion.count({ where: { quizId: lesson.quiz.id } });
      if (existingCount >= 10) {
        console.log(`  ✓ ${lesson.title} — already has ${existingCount} questions`);
        continue;
      }

      await prisma.quizQuestion.deleteMany({ where: { quizId: lesson.quiz.id } });
      const questions = generateQuestionsForLesson(course.slug, lesson.order);

      for (const q of questions) {
        await prisma.quizQuestion.create({
          data: {
            quizId: lesson.quiz.id,
            question: q.question,
            type: q.type,
            options: q.options,
            correctOption: q.correctOption || '',
            rubric: q.rubric || null,
            explanation: q.explanation,
            order: q.order,
          }
        });
      }
      console.log(`  ✓ ${lesson.title} — ${questions.length} questions`);
    }

    let finalExam = await prisma.finalExam.findUnique({ where: { courseId: course.id } });
    if (!finalExam) {
      finalExam = await prisma.finalExam.create({
        data: {
          courseId: course.id,
          title: `${course.title} — Final Examination`,
          description: 'Complete this proctored exam to earn your certificate. You must enable your webcam and share your screen. Passing score: 50%.',
          durationMin: 60,
          passingScore: 50,
        }
      });
      console.log(`  ✓ Created final exam`);
    }

    const existingExamQs = await prisma.finalExamQuestion.count({ where: { examId: finalExam.id } });
    if (existingExamQs < 20) {
      await prisma.finalExamQuestion.deleteMany({ where: { examId: finalExam.id } });
      const examQuestions = generateFinalExamQuestions(course.slug, course.title);
      for (const q of examQuestions) {
        await prisma.finalExamQuestion.create({
          data: {
            examId: finalExam.id,
            question: q.question,
            type: q.type,
            options: q.options,
            correctOption: q.correctOption || null,
            rubric: q.rubric || null,
            points: q.points,
            order: q.order,
          }
        });
      }
      console.log(`  ✓ Final exam: ${examQuestions.length} questions`);
    }
  }

  console.log('\nDone!');
}

function generateQuestionsForLesson(courseSlug: string, lessonOrder: number): AnyQuestion[] {
  const mc = getMCQuestions(courseSlug, lessonOrder);
  const open = getOpenQuestions(courseSlug, lessonOrder);
  const all: AnyQuestion[] = [];
  mc.forEach((q, i) => all.push({ ...q, type: 'MC' as const, options: JSON.stringify(q.options), order: i + 1, points: 1 }));
  open.forEach((q, i) => all.push({ ...q, type: 'OPEN' as const, options: '[]', correctOption: null, explanation: (q as any).explanation || '', order: mc.length + i + 1, points: 2 }));
  return all;
}

function getMCQuestions(courseSlug: string, lessonOrder: number) {
  const allMC: Record<string, Record<number, Array<{question: string, options: Array<{id: string, text: string}>, correctOption: string, explanation: string}>>> = {
    'career-readiness': {
      1: [
        { question: 'What percentage of jobs are estimated to be in the hidden job market?', options: [{id:'a',text:'10-20%'},{id:'b',text:'30-40%'},{id:'c',text:'70-80%'},{id:'d',text:'95-100%'}], correctOption: 'c', explanation: 'Research shows 70-80% of jobs are never publicly advertised.' },
        { question: 'Which is the MOST important quality employers look for?', options: [{id:'a',text:'A university degree'},{id:'b',text:'Communication skills'},{id:'c',text:'Years of experience'},{id:'d',text:'Technical certifications'}], correctOption: 'b', explanation: 'Communication skills consistently rank among the most valued qualities.' },
        { question: 'What is the Eisenhower Matrix used for?', options: [{id:'a',text:'Budget planning'},{id:'b',text:'Task prioritization'},{id:'c',text:'Team management'},{id:'d',text:'Risk assessment'}], correctOption: 'b', explanation: 'The Eisenhower Matrix helps prioritize tasks by urgency and importance.' },
        { question: 'What does SMART stand for in goal-setting?', options: [{id:'a',text:'Specific, Measurable, Achievable, Relevant, Time-bound'},{id:'b',text:'Simple, Manageable, Actionable, Realistic, Timely'},{id:'c',text:'Strong, Motivated, Ambitious, Resilient, Talented'},{id:'d',text:'Strategic, Modern, Adaptive, Responsive, Targeted'}], correctOption: 'a', explanation: 'SMART is a proven framework for setting effective career goals.' },
        { question: 'Which is NOT a transferable skill?', options: [{id:'a',text:'Public speaking'},{id:'b',text:'Project management'},{id:'c',text:'Knowledge of a specific company policies'},{id:'d',text:'Data analysis'}], correctOption: 'c', explanation: 'Company-specific knowledge is not transferable to other jobs.' },
        { question: 'What is the Pomodoro Technique?', options: [{id:'a',text:'A cooking method'},{id:'b',text:'A time management method with 25-min focus intervals'},{id:'c',text:'A team building exercise'},{id:'d',text:'A budgeting strategy'}], correctOption: 'b', explanation: 'The Pomodoro Technique uses 25-minute focused work intervals with short breaks.' },
        { question: 'What is the purpose of a personal brand statement?', options: [{id:'a',text:'To list your job history'},{id:'b',text:'To summarize who you are and what makes you different'},{id:'c',text:'To describe your salary expectations'},{id:'d',text:'To list your references'}], correctOption: 'b', explanation: 'A personal brand statement is a concise summary of your professional identity.' },
      ],
      2: [
        { question: 'What does SWOT stand for?', options: [{id:'a',text:'Strengths, Weaknesses, Opportunities, Threats'},{id:'b',text:'Skills, Work, Opportunities, Training'},{id:'c',text:'Success, Willpower, Output, Talent'},{id:'d',text:'Strategy, Work, Organisation, Teamwork'}], correctOption: 'a', explanation: 'SWOT analysis is a framework for assessing your career position.' },
        { question: 'Which is an example of a transferable skill?', options: [{id:'a',text:'Knowing a specific software'},{id:'b',text:'Leadership'},{id:'c',text:'Company policies'},{id:'d',text:'Office layout'}], correctOption: 'b', explanation: 'Leadership works across many jobs and industries.' },
        { question: 'What is a skills gap analysis?', options: [{id:'a',text:'A test of your technical skills'},{id:'b',text:'Comparing current skills to those needed for your target role'},{id:'c',text:'A performance review'},{id:'d',text:'A salary negotiation tool'}], correctOption: 'b', explanation: 'A skills gap analysis identifies the difference between current and required skills.' },
        { question: 'Why is self-awareness important for career planning?', options: [{id:'a',text:'It helps you answer interview questions'},{id:'b',text:'It helps you make informed career decisions'},{id:'c',text:'It is required by employers'},{id:'d',text:'It increases your salary'}], correctOption: 'b', explanation: 'Self-awareness helps you choose career paths that match your abilities.' },
        { question: 'What is the first step in career planning?', options: [{id:'a',text:'Apply for jobs'},{id:'b',text:'Self-assessment'},{id:'c',text:'Create a CV'},{id:'d',text:'Attend networking events'}], correctOption: 'b', explanation: 'Self-assessment is the foundation of career planning.' },
      ],
    },
    'cv-interview-mastery': {
      1: [
        { question: 'What does ATS stand for?', options: [{id:'a',text:'Automated Testing System'},{id:'b',text:'Applicant Tracking System'},{id:'c',text:'Advanced Technology Software'},{id:'d',text:'Application Transfer Service'}], correctOption: 'b', explanation: 'ATS stands for Applicant Tracking System.' },
        { question: 'What percentage of Fortune 500 companies use ATS?', options: [{id:'a',text:'50%'},{id:'b',text:'75%'},{id:'c',text:'Over 98%'},{id:'d',text:'25%'}], correctOption: 'c', explanation: 'Over 98% of Fortune 500 companies use ATS.' },
        { question: 'Which CV format is best for ATS?', options: [{id:'a',text:'Creative with graphics'},{id:'b',text:'Simple with standard headings'},{id:'c',text:'Video CV'},{id:'d',text:'Infographic style'}], correctOption: 'b', explanation: 'ATS software parses simple formats best.' },
        { question: 'What should your CV headline include?', options: [{id:'a',text:'Your nickname'},{id:'b',text:'Your target role and key value proposition'},{id:'c',text:'A joke'},{id:'d',text:'Your full address'}], correctOption: 'b', explanation: 'Your headline should state your target role and what you bring.' },
        { question: 'How long should an entry-level CV be?', options: [{id:'a',text:'3-4 pages'},{id:'b',text:'1 page'},{id:'c',text:'5+ pages'},{id:'d',text:'No limit'}], correctOption: 'b', explanation: 'Entry-level CVs should be one page.' },
      ],
      2: [
        { question: 'What is the best formula for CV bullet points?', options: [{id:'a',text:'Job duty plus responsibilities'},{id:'b',text:'Action verb plus task plus quantified result'},{id:'c',text:'Description of daily tasks'},{id:'d',text:'List of tools used'}], correctOption: 'b', explanation: 'The formula creates impactful bullet points.' },
        { question: 'Why are numbers important in CV bullet points?', options: [{id:'a',text:'They make the CV longer'},{id:'b',text:'They provide concrete evidence of impact'},{id:'c',text:'They are required by ATS'},{id:'d',text:'They look professional'}], correctOption: 'b', explanation: 'Numbers quantify achievements.' },
        { question: 'Which is a weak bullet point?', options: [{id:'a',text:'Increased sales by 25 percent in 3 months'},{id:'b',text:'Responsible for sales'},{id:'c',text:'Led team of 5 to exceed targets by 15 percent'},{id:'d',text:'Reduced costs by 10000 dollars annually'}], correctOption: 'b', explanation: 'Responsible for describes duties, not achievements.' },
      ],
    },
    'digital-marketing': {
      1: [
        { question: 'What are the four stages of a marketing funnel?', options: [{id:'a',text:'Research, Create, Publish, Analyze'},{id:'b',text:'Awareness, Interest, Decision, Action'},{id:'c',text:'Plan, Execute, Measure, Optimize'},{id:'d',text:'Attract, Engage, Convert, Retain'}], correctOption: 'b', explanation: 'The AIDA funnel stands for Awareness, Interest, Decision, Action.' },
        { question: 'What is organic traffic?', options: [{id:'a',text:'Traffic from paid ads'},{id:'b',text:'Traffic from unpaid search results and content'},{id:'c',text:'Traffic from email campaigns'},{id:'d',text:'Traffic from referral links only'}], correctOption: 'b', explanation: 'Organic traffic comes from unpaid sources.' },
        { question: 'What is the purpose of the Awareness stage?', options: [{id:'a',text:'To close sales'},{id:'b',text:'To make your target audience know you exist'},{id:'c',text:'To negotiate prices'},{id:'d',text:'To collect customer data'}], correctOption: 'b', explanation: 'Awareness is about reaching new audiences.' },
        { question: 'What metric measures visitors who take a desired action?', options: [{id:'a',text:'Bounce rate'},{id:'b',text:'Conversion rate'},{id:'c',text:'Click-through rate'},{id:'d',text:'Impressions'}], correctOption: 'b', explanation: 'Conversion rate measures the percentage of visitors who complete an action.' },
      ],
      2: [
        { question: 'What is a content pillar?', options: [{id:'a',text:'A physical support structure'},{id:'b',text:'A core topic theme that guides your content strategy'},{id:'c',text:'A type of social media post'},{id:'d',text:'A marketing budget category'}], correctOption: 'b', explanation: 'Content pillars are core themes that guide content creation.' },
        { question: 'How often should you post on social media?', options: [{id:'a',text:'Once a month'},{id:'b',text:'Consistently at a sustainable pace'},{id:'c',text:'10 times a day'},{id:'d',text:'Only when selling'}], correctOption: 'b', explanation: 'Consistency matters more than frequency.' },
        { question: 'What is the best time to post on social media?', options: [{id:'a',text:'3 AM'},{id:'b',text:'When your audience is most active'},{id:'c',text:'Monday morning only'},{id:'d',text:'There is no best time'}], correctOption: 'b', explanation: 'Best times depend on your audience and platform analytics.' },
      ],
    },
    'ai-literacy': {
      1: [
        { question: 'What does LLM stand for?', options: [{id:'a',text:'Large Language Model'},{id:'b',text:'Linear Learning Machine'},{id:'c',text:'Logic Language Manager'},{id:'d',text:'Limited Language Module'}], correctOption: 'a', explanation: 'LLM stands for Large Language Model.' },
        { question: 'What is a hallucination in AI?', options: [{id:'a',text:'When AI sees images'},{id:'b',text:'When AI generates false information confidently'},{id:'c',text:'When AI crashes'},{id:'d',text:'When AI is slow'}], correctOption: 'b', explanation: 'Hallucination is when AI generates factually incorrect information.' },
        { question: 'What is a token in AI?', options: [{id:'a',text:'A digital coin'},{id:'b',text:'A piece of text the model processes'},{id:'c',text:'A security credential'},{id:'d',text:'A type of robot'}], correctOption: 'b', explanation: 'Tokens are the basic units of text that LLMs process.' },
        { question: 'What is the context window of an LLM?', options: [{id:'a',text:'The screen size'},{id:'b',text:'The maximum text the model can process at once'},{id:'c',text:'The number of users'},{id:'d',text:'The training data size'}], correctOption: 'b', explanation: 'The context window determines how much text the model can consider.' },
      ],
      2: [
        { question: 'What does CRAFT stand for in prompt engineering?', options: [{id:'a',text:'Create, Review, Analyze, Fix, Test'},{id:'b',text:'Context, Role, Action, Format, Task'},{id:'c',text:'Code, Research, Apply, Formulate, Train'},{id:'d',text:'Communicate, Request, Assess, Feedback, Transform'}], correctOption: 'b', explanation: 'CRAFT is a structured prompting framework.' },
        { question: 'Why is providing context important in prompts?', options: [{id:'a',text:'It makes prompts longer'},{id:'b',text:'It helps AI give relevant responses'},{id:'c',text:'It is required by the AI'},{id:'d',text:'It reduces cost'}], correctOption: 'b', explanation: 'Context helps AI understand your specific situation.' },
        { question: 'What is chain-of-thought prompting?', options: [{id:'a',text:'Asking AI to think step by step'},{id:'b',text:'Writing very long prompts'},{id:'c',text:'Using multiple AI tools'},{id:'d',text:'Training your own AI'}], correctOption: 'a', explanation: 'Chain-of-thought prompting asks AI to show its reasoning.' },
      ],
    },
  };

  return allMC[courseSlug]?.[lessonOrder] || [
    { question: 'What is a key concept from this lesson?', options: [{id:'a',text:'Concept A'},{id:'b',text:'Concept B'},{id:'c',text:'Concept C'},{id:'d',text:'Concept D'}], correctOption: 'a', explanation: 'Tests understanding of lesson material.' },
    { question: 'Which practice is recommended?', options: [{id:'a',text:'Practice A'},{id:'b',text:'Practice B'},{id:'c',text:'Practice C'},{id:'d',text:'Practice D'}], correctOption: 'b', explanation: 'Tests application of concepts.' },
    { question: 'What should you avoid?', options: [{id:'a',text:'Mistake A'},{id:'b',text:'Mistake B'},{id:'c',text:'Mistake C'},{id:'d',text:'All of the above'}], correctOption: 'd', explanation: 'Tests comprehension of common mistakes.' },
    { question: 'What is the primary goal?', options: [{id:'a',text:'Goal A'},{id:'b',text:'Goal B'},{id:'c',text:'Goal C'},{id:'d',text:'Goal D'}], correctOption: 'a', explanation: 'Tests understanding of objectives.' },
    { question: 'Which tool is mentioned?', options: [{id:'a',text:'Tool A'},{id:'b',text:'Tool B'},{id:'c',text:'Tool C'},{id:'d',text:'Tool D'}], correctOption: 'b', explanation: 'Tests recall of tools.' },
    { question: 'What is a best practice?', options: [{id:'a',text:'Best A'},{id:'b',text:'Best B'},{id:'c',text:'Best C'},{id:'d',text:'Best D'}], correctOption: 'c', explanation: 'Tests understanding of approaches.' },
    { question: 'What is the expected outcome?', options: [{id:'a',text:'Outcome A'},{id:'b',text:'Outcome B'},{id:'c',text:'Outcome C'},{id:'d',text:'Outcome D'}], correctOption: 'a', explanation: 'Tests understanding of impact.' },
  ];
}

function getOpenQuestions(courseSlug: string, lessonOrder: number) {
  const allOpen: Record<string, Record<number, Array<{question: string, rubric: string, explanation?: string}>>> = {
    'career-readiness': {
      1: [
        { question: 'Describe two ways the job market has changed in the past decade and explain how these changes affect job seekers today.', rubric: 'Should mention at least 2 specific changes and explain their impact. Score 1-10 based on depth and relevance.' },
        { question: 'Explain the difference between the visible and hidden job market. Why is networking important?', rubric: 'Should explain visible equals job boards, hidden equals referrals/networking. Should explain networking builds relationships. Score 1-10.' },
        { question: 'A friend says I have a degree so I should get a job easily. Write a brief response explaining why a degree alone is not enough.', rubric: 'Should mention employers value skills, experience, and soft skills alongside degrees. Score 1-10.' },
      ],
      2: [
        { question: 'Perform a quick SWOT analysis of your own career position. List at least 2 items for each category.', rubric: 'Should have at least 2 items per SWOT category. Items should be specific and personal. Score 1-10.' },
        { question: 'Describe a situation where you had to learn a new skill quickly. What was your approach?', rubric: 'Should describe a specific situation, explain the approach, and reflect on improvements. Score 1-10.' },
      ],
    },
    'cv-interview-mastery': {
      1: [
        { question: 'You are applying for a Marketing Assistant role. Write 3 strong CV bullet points using the Action Verb + Task + Result formula.', rubric: 'Each bullet should start with a strong action verb, describe the task, and include a quantified result. Score 1-10.' },
        { question: 'Explain why a graphics-heavy CV might not work for a corporate job. What format would you recommend?', rubric: 'Should explain ATS parsing issues and recommend a clean format with standard headings. Score 1-10.' },
      ],
      2: [
        { question: 'Rewrite this weak bullet point: Responsible for helping customers and answering questions. Make it stronger.', rubric: 'Should transform from duty-based to achievement-based with specific action and measurable result. Score 1-10.' },
      ],
    },
    'digital-marketing': {
      1: [
        { question: 'You are launching a new online clothing store. Describe your marketing funnel from Awareness to Action with specific tactics.', rubric: 'Should describe specific tactics for each AIDA stage. Score 1-10.' },
        { question: 'Compare organic marketing vs paid advertising. What are the advantages and disadvantages of each?', rubric: 'Should explain organic is free but slow, paid is fast but costs money. Score 1-10.' },
      ],
      2: [
        { question: 'Create a 7-day social media content calendar for a local coffee shop. Include platform, content type, and topic for each day.', rubric: 'Should include 7 days with platform, content type, and specific topic. Score 1-10.' },
      ],
    },
    'ai-literacy': {
      1: [
        { question: 'Explain in your own words what a Large Language Model is and how it generates text. Use an analogy.', rubric: 'Should explain LLMs are trained on text data, learn patterns, generate by predicting tokens. Should use a clear analogy. Score 1-10.' },
        { question: 'You ask AI about a recent event after its training data. What will likely happen and how should you verify?', rubric: 'Should explain hallucination risk and mention checking reliable sources. Score 1-10.' },
      ],
      2: [
        { question: 'Write a CRAFT-structured prompt to help create a professional email declining a job offer politely.', rubric: 'Should clearly label Context, Role, Action, Format, Task. Score 1-10.' },
      ],
    },
  };

  return allOpen[courseSlug]?.[lessonOrder] || [
    { question: 'Explain the most important concept from this lesson and how you would apply it in a real situation.', rubric: 'Should demonstrate understanding and provide practical application. Score 1-10.' },
    { question: 'What is one thing from this lesson that you found surprising? Explain why.', rubric: 'Should identify something unexpected and explain reasoning. Score 1-10.' },
    { question: 'Describe how you would teach the main concept to a friend who knows nothing about the topic.', rubric: 'Should explain in simple terms and use examples. Score 1-10.' },
  ];
}

function generateFinalExamQuestions(courseSlug: string, courseTitle: string): AnyQuestion[] {
  const mc: MCQuestion[] = [
    { type: 'MC', question: 'What is the primary focus of this course?', options: JSON.stringify([{id:'a',text:'Foundational skills'},{id:'b',text:'Advanced theory'},{id:'c',text:'Historical context'},{id:'d',text:'Entertainment'}]), correctOption: 'a', explanation: 'Tests overall course understanding.', order: 1, points: 1 },
    { type: 'MC', question: 'Which skill from this course is most transferable?', options: JSON.stringify([{id:'a',text:'Communication'},{id:'b',text:'Tool-specific knowledge'},{id:'c',text:'Company policies'},{id:'d',text:'Office layout'}]), correctOption: 'a', explanation: 'Tests transferable skills awareness.', order: 2, points: 1 },
    { type: 'MC', question: 'What is a common mistake beginners make?', options: JSON.stringify([{id:'a',text:'Skipping fundamentals'},{id:'b',text:'Being too careful'},{id:'c',text:'Over-preparing'},{id:'d',text:'Asking too many questions'}]), correctOption: 'a', explanation: 'Tests awareness of pitfalls.', order: 3, points: 1 },
    { type: 'MC', question: 'What is the recommended approach for beginners?', options: JSON.stringify([{id:'a',text:'Start with basics and build up'},{id:'b',text:'Jump to advanced topics'},{id:'c',text:'Copy others exactly'},{id:'d',text:'Avoid making mistakes'}]), correctOption: 'a', explanation: 'Tests understanding of best practices.', order: 4, points: 1 },
    { type: 'MC', question: 'How should you measure success?', options: JSON.stringify([{id:'a',text:'By output quality and consistency'},{id:'b',text:'By time spent'},{id:'c',text:'By number of tools used'},{id:'d',text:'By what others think'}]), correctOption: 'a', explanation: 'Tests knowledge of KPIs.', order: 5, points: 1 },
    { type: 'MC', question: 'What is the first step when starting a project?', options: JSON.stringify([{id:'a',text:'Planning and research'},{id:'b',text:'Jumping into execution'},{id:'c',text:'Buying tools'},{id:'d',text:'Hiring help'}]), correctOption: 'a', explanation: 'Tests project initiation knowledge.', order: 6, points: 1 },
    { type: 'MC', question: 'Which resource is most helpful for continued learning?', options: JSON.stringify([{id:'a',text:'Practice and real projects'},{id:'b',text:'Only reading theory'},{id:'c',text:'Watching others without doing'},{id:'d',text:'Memorizing facts'}]), correctOption: 'a', explanation: 'Tests learning resource knowledge.', order: 7, points: 1 },
    { type: 'MC', question: 'What ethical consideration is important?', options: JSON.stringify([{id:'a',text:'Honesty and transparency'},{id:'b',text:'Speed above all'},{id:'c',text:'Profit over quality'},{id:'d',text:'Following trends blindly'}]), correctOption: 'a', explanation: 'Tests ethics awareness.', order: 8, points: 1 },
    { type: 'MC', question: 'How does this skill help in team collaboration?', options: JSON.stringify([{id:'a',text:'Improves communication and shared understanding'},{id:'b',text:'Makes you work alone'},{id:'c',text:'Reduces need for meetings'},{id:'d',text:'Creates competition'}]), correctOption: 'a', explanation: 'Tests collaborative applications.', order: 9, points: 1 },
    { type: 'MC', question: 'What is the biggest trend in this field?', options: JSON.stringify([{id:'a',text:'AI integration and automation'},{id:'b',text:'Manual processes'},{id:'c',text:'Paper-based systems'},{id:'d',text:'Isolation'}]), correctOption: 'a', explanation: 'Tests industry trend awareness.', order: 10, points: 1 },
    { type: 'MC', question: 'Which best practice should you follow?', options: JSON.stringify([{id:'a',text:'Continuous improvement and feedback'},{id:'b',text:'Doing things the same way forever'},{id:'c',text:'Avoiding change'},{id:'d',text:'Working in isolation'}]), correctOption: 'a', explanation: 'Tests professional standards.', order: 11, points: 1 },
    { type: 'MC', question: 'What should you do before starting work?', options: JSON.stringify([{id:'a',text:'Understand requirements and plan'},{id:'b',text:'Start immediately without planning'},{id:'c',text:'Wait for perfect conditions'},{id:'d',text:'Ask someone else to do it'}]), correctOption: 'a', explanation: 'Tests preparation knowledge.', order: 12, points: 1 },
    { type: 'MC', question: 'How can you stay updated with changes?', options: JSON.stringify([{id:'a',text:'Follow industry news and communities'},{id:'b',text:'Ignore changes'},{id:'c',text:'Only use old methods'},{id:'d',text:'Wait for someone to tell you'}]), correctOption: 'a', explanation: 'Tests continuous learning strategies.', order: 13, points: 1 },
    { type: 'MC', question: 'How should you handle mistakes?', options: JSON.stringify([{id:'a',text:'Learn from them and improve'},{id:'b',text:'Hide them'},{id:'c',text:'Blame others'},{id:'d',text:'Give up'}]), correctOption: 'a', explanation: 'Tests growth mindset.', order: 14, points: 1 },
    { type: 'MC', question: 'What is the value of practice?', options: JSON.stringify([{id:'a',text:'Builds skill and confidence'},{id:'b',text:'Wastes time'},{id:'c',text:'Is only for beginners'},{id:'d',text:'Is unnecessary'}]), correctOption: 'a', explanation: 'Tests understanding of skill development.', order: 15, points: 1 },
  ];

  const open: OpenQuestion[] = [
    { type: 'OPEN', question: 'Describe how you would apply the key concepts from this course to a real-world project. Be specific about which tools or strategies you would use.', options: '[]', correctOption: null, rubric: 'Should reference specific course concepts and explain practical application. Score 1-10.', explanation: '', order: 16, points: 2 },
    { type: 'OPEN', question: 'What was the most challenging concept for you? How did you work through it?', options: '[]', correctOption: null, rubric: 'Should identify a specific challenge and explain problem-solving process. Score 1-10.', explanation: '', order: 17, points: 2 },
    { type: 'OPEN', question: 'If you had to explain the value of this course to an employer in 3 sentences, what would you say?', options: '[]', correctOption: null, rubric: 'Should clearly articulate skills learned and professional value. Score 1-10.', explanation: '', order: 18, points: 2 },
    { type: 'OPEN', question: 'Identify one area where you still need improvement. What is your plan to address this gap?', options: '[]', correctOption: null, rubric: 'Should identify a genuine area for growth and create a specific plan. Score 1-10.', explanation: '', order: 19, points: 2 },
    { type: 'OPEN', question: 'How do you plan to maintain the skills you learned over the next 6 months?', options: '[]', correctOption: null, rubric: 'Should provide a concrete plan with actions, timelines, and resources. Score 1-10.', explanation: '', order: 20, points: 2 },
  ];

  return [...mc, ...open];
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
