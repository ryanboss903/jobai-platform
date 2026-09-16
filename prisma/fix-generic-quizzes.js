const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const GENERIC_QUESTIONS = [
  'Explain the most important concept from this lesson and how you would apply it in a real situation.',
  'What is one thing from this lesson that you found surprising? Explain why.',
  'Describe how you would teach the main concept to a friend who knows nothing about the topic.',
];

// ─── PROJECT-MANAGEMENT REPLACEMENTS ───
const PM_REPLACEMENTS = {
  'What is Project Management? Foundations & Frameworks': [
    {
      question: 'Describe a project you have been involved with (school, work, or personal). What went well and what challenges arose? How could project management principles have helped?',
      rubric: 'Must reference a real or realistic project scenario. Identifies at least 2 things that went well and 2 challenges. Connects challenges to PM principles (e.g., scope creep, poor communication, lack of planning). Score 1-10.',
    },
    {
      question: 'A friend says "project management is just making to-do lists." Explain why they are wrong by giving 3 specific things a project manager does beyond listing tasks.',
      rubric: 'Lists at least 3 distinct PM responsibilities (e.g., stakeholder management, risk planning, resource allocation, scope control, timeline management). Explains why each goes beyond a simple to-do list. Score 1-10.',
    },
    {
      question: 'What is the difference between a project and ongoing operations? Give one real-world example of each.',
      rubric: 'Correctly defines project (temporary, unique deliverable) vs operations (ongoing, repetitive). Provides one clear example of each. Examples are realistic and distinct. Score 1-10.',
    },
  ],
  'Project Initiation: Defining Success Before Starting': [
    {
      question: 'You have been asked to organize a community fundraising event. Write a one-paragraph project charter that includes the objective, a key stakeholder, and one measurable success criterion.',
      rubric: 'Includes a clear objective, identifies at least one stakeholder, and defines a measurable success criterion (e.g., raise $5000, attract 100 attendees). Charter is written in a professional tone. Score 1-10.',
    },
    {
      question: 'Why is it important to define "done" before starting a project? Describe a situation where unclear project goals led to problems.',
      rubric: 'Explains how unclear goals cause scope creep, wasted resources, or stakeholder dissatisfaction. Provides a realistic scenario illustrating the consequences. Links the problem back to the initiation phase. Score 1-10.',
    },
    {
      question: 'List 3 key elements that should be included in a project charter and explain why each matters.',
      rubric: 'Identifies at least 3 elements (e.g., objectives, scope, stakeholders, budget, timeline, deliverables). Explains the purpose of each. Demonstrates understanding of the charter as a foundational document. Score 1-10.',
    },
  ],
  'Planning: Scheduling, Budgeting & Resources': [
    {
      question: 'You are planning a 3-month project with a budget of $10,000. Describe how you would break the work into phases and allocate the budget across them.',
      rubric: 'Proposes at least 3 phases with rough time and budget allocations. Allocates budget logically (e.g., more in execution, less in closure). Shows awareness of dependencies or sequencing. Score 1-10.',
    },
    {
      question: 'What is a Work Breakdown Structure (WBS) and why is it useful? Create a simple WBS for planning a small office party (at least 3 levels deep).',
      rubric: 'Correctly defines WBS as a hierarchical decomposition of work. Creates a WBS with at least 3 levels (e.g., Party > Food/Venue/Entertainment > Specific tasks). WBS is logical and complete. Score 1-10.',
    },
    {
      question: 'Explain the difference between a Gantt chart and a network diagram. When would you use each?',
      rubric: 'Correctly explains that Gantt charts show timeline/schedule while network diagrams show task dependencies. Provides appropriate use cases for each tool. Demonstrates practical understanding. Score 1-10.',
    },
  ],
  'Risk Management: Anticipating and Managing Uncertainty': [
    {
      question: 'You are managing an outdoor music festival. Identify 3 potential risks, classify each by probability and impact, and describe a mitigation strategy for the highest-priority risk.',
      rubric: 'Lists at least 3 realistic risks (e.g., weather, equipment failure, low turnout). Classifies each by probability and impact. Provides a specific, actionable mitigation strategy for the top risk. Score 1-10.',
    },
    {
      question: 'What is the difference between a risk and an issue? Give an example of each in the context of building a house.',
      rubric: 'Correctly defines risk (potential future event) vs issue (current problem). Provides a relevant example of each for house construction. Examples are realistic and distinct. Score 1-10.',
    },
    {
      question: 'Why do some project managers avoid thinking about risks? What problems does this create?',
      rubric: 'Identifies psychological or organizational reasons for ignoring risks (optimism bias, fear of looking negative, time pressure). Explains the downstream consequences (reactive management, cost overruns, project failure). Score 1-10.',
    },
  ],
  'Execution & Monitoring: Keeping Projects on Track': [
    {
      question: 'A project is falling behind schedule. List 3 specific actions you would take to get it back on track, and explain the trade-offs of each.',
      rubric: 'Lists 3 concrete actions (e.g., crashing, fast-tracking, reducing scope, adding resources). Explains trade-offs for each (e.g., higher cost, quality risk, team burnout). Actions are realistic and well-reasoned. Score 1-10.',
    },
    {
      question: 'What is earned value management (EVM)? Explain what CPI and SPI tell you about a project\'s health.',
      rubric: 'Correctly defines EVM as a method combining scope, schedule, and cost. Explains CPI (cost performance index) and SPI (schedule performance index). Interprets what values above and below 1.0 mean. Score 1-10.',
    },
    {
      question: 'Describe a scenario where a project was "on budget" but actually failing. Why can budget alone be misleading?',
      rubric: 'Provides a realistic scenario (e.g., work not done yet, scope cut, quality sacrificed). Explains that budget doesn\'t capture schedule, quality, or scope dimensions. Demonstrates understanding of multi-dimensional monitoring. Score 1-10.',
    },
  ],
  'Communication & Stakeholder Management': [
    {
      question: 'You have a stakeholder who keeps requesting changes mid-project. How would you manage this situation while maintaining a good relationship?',
      rubric: 'Describes a strategy involving change control process, clear communication, documenting requests, assessing impact. Shows diplomatic approach while protecting project scope. Considers relationship maintenance. Score 1-10.',
    },
    {
      question: 'Why do projects with technically perfect outcomes sometimes fail? How does stakeholder management relate to project success?',
      rubric: 'Explains that stakeholder satisfaction defines success beyond technical delivery. Gives examples (e.g., wrong deliverable, poor communication, unmet expectations). Links stakeholder management to project success criteria. Score 1-10.',
    },
    {
      question: 'Create a simple communication plan for a 6-month IT system upgrade project. Who needs to be informed, how often, and through what channels?',
      rubric: 'Identifies at least 3 stakeholder groups (e.g., users, management, IT team). Specifies frequency and channel for each (e.g., weekly email, monthly meeting). Plan is realistic and appropriate for the project type. Score 1-10.',
    },
  ],
  'Agile Project Management: Scrum & Kanban': [
    {
      question: 'Compare a traditional waterfall approach with Scrum for developing a mobile app. In what situations would each be more appropriate?',
      rubric: 'Correctly contrasts waterfall (sequential, plan-driven) with Scrum (iterative, adaptive). Identifies situations favoring each (e.g., stable requirements vs evolving needs). Provides specific examples relevant to mobile app development. Score 1-10.',
    },
    {
      question: 'Explain the purpose of each Scrum ceremony: Sprint Planning, Daily Standup, Sprint Review, and Sprint Retrospective.',
      rubric: 'Correctly describes all 4 ceremonies with their purposes. Explains who participates and what outcomes each produces. Shows understanding of how ceremonies work together in the Scrum framework. Score 1-10.',
    },
    {
      question: 'What is the difference between Scrum and Kanban? When would you choose one over the other?',
      rubric: 'Explains that Scrum uses fixed sprints and roles while Kanban is flow-based with WIP limits. Identifies appropriate use cases for each (e.g., product development vs support/maintenance). Demonstrates practical understanding. Score 1-10.',
    },
  ],
  'Project Closure, Lessons Learned & Career Paths': [
    {
      question: 'Why do many organizations skip the project closure phase? What are the long-term consequences of doing so?',
      rubric: 'Identifies reasons for skipping (time pressure, team reassigned, perceived as unimportant). Explains consequences (lost knowledge, unresolved issues, no formal sign-off, repeated mistakes). Emphasizes value of closure. Score 1-10.',
    },
    {
      question: 'You have just finished a project that had significant budget overruns. Write a brief lessons-learned summary that is honest but constructive.',
      rubric: 'Acknowledges the overrun honestly. Identifies root causes (e.g., poor estimation, scope changes). Proposes specific improvements for future projects. Tone is constructive, not blame-focused. Score 1-10.',
    },
    {
      question: 'What are 3 career paths available to someone with project management skills? Briefly describe what each role involves.',
      rubric: 'Lists 3 distinct career paths (e.g., PM, Scrum Master, program manager, consultant, PMO director). Describes responsibilities of each. Shows awareness of PM skills transferability. Score 1-10.',
    },
  ],
};

// ─── CYBERSECURITY REPLACEMENTS (Lessons 6-8 only) ───
const CYBER_REPLACEMENTS = {
  'Data Privacy & Digital Footprint': [
    {
      question: 'Search your own name online. What information is publicly available about you? What steps could you take to reduce your digital footprint?',
      rubric: 'Describes types of information that might be found (social media, public records, etc.). Lists at least 3 specific steps to reduce footprint (e.g., adjust privacy settings, remove old accounts, opt out of data brokers). Shows awareness of permanence of online data. Score 1-10.',
    },
    {
      question: 'Explain the difference between data privacy and data security. Why are both important?',
      rubric: 'Correctly defines privacy (control over personal data) vs security (protection from unauthorized access). Explains how they complement each other. Provides examples where one exists without the other. Score 1-10.',
    },
    {
      question: 'A company collects your location data through its app. What rights do you have regarding this data? Name at least 2 regulations that protect you.',
      rubric: 'Names at least 2 regulations (e.g., GDPR, CCPA, LGPD). Explains key rights (access, deletion, opt-out, portability). Discusses ethical implications of location tracking. Score 1-10.',
    },
  ],
  'Cybersecurity for Mobile Money & Digital Payments': [
    {
      question: 'You are setting up mobile money on your phone for the first time. List 5 security steps you should take during setup and explain why each matters.',
      rubric: 'Lists at least 5 specific security steps (e.g., strong PIN, enable 2FA, biometric lock, avoid rooted phones, keep OS updated). Explains the security purpose of each step. Steps are actionable and relevant to mobile money. Score 1-10.',
    },
    {
      question: 'What is SIM swap fraud? How can you protect yourself from it, and what should you do if you suspect it has happened?',
      rubric: 'Correctly explains SIM swap fraud (attacker takes over phone number). Lists prevention steps (PIN on carrier account, don\'t share OTPs). Describes response actions (contact carrier immediately, change passwords, alert bank). Score 1-10.',
    },
    {
      question: 'Compare the security of mobile money, credit cards, and cash. What are the advantages and risks of each?',
      rubric: 'Compares at least 3 dimensions (convenience, traceability, fraud risk, security features). Identifies realistic risks for each payment method. Demonstrates balanced understanding of trade-offs. Score 1-10.',
    },
  ],
  'Building a Personal Cybersecurity Practice': [
    {
      question: 'Create a personal cybersecurity checklist of 8 items you would follow every week to stay safe online. Organize them by priority.',
      rubric: 'Lists at least 8 specific, actionable items (e.g., update software, review accounts, backup data, check permissions). Organizes by priority or category. Items cover multiple security domains (passwords, updates, backups, awareness). Score 1-10.',
    },
    {
      question: 'You just discovered that a website you use regularly was breached. What immediate steps should you take, and what long-term changes should you make?',
      rubric: 'Immediate steps: change password, enable 2FA, check for unauthorized activity, monitor accounts. Long-term: use password manager, enable 2FA everywhere, stop reusing passwords. Shows understanding of incident response. Score 1-10.',
    },
    {
      question: 'If you could only teach someone 3 cybersecurity habits to protect their digital life, what would they be and why?',
      rubric: 'Selects 3 high-impact habits (e.g., use unique passwords + 2FA, keep software updated, think before clicking). Explains why each is critical. Habits are practical and achievable for average users. Score 1-10.',
    },
  ],
};

async function main() {
  console.log('=== Fixing Generic Quiz Questions ===\n');

  // Process both courses
  for (const [slug, replacements] of [
    ['project-management', PM_REPLACEMENTS],
    ['cybersecurity', CYBER_REPLACEMENTS],
  ]) {
    console.log(`\n--- Processing: ${slug} ---`);

    const lessons = await prisma.lesson.findMany({
      where: { course: { slug } },
      include: { quiz: { include: { questions: { orderBy: { order: 'asc' } } } } },
      orderBy: { order: 'asc' },
    });

    let updatedCount = 0;

    for (const lesson of lessons) {
      const lessonReplacements = replacements[lesson.title];
      if (!lessonReplacements) continue;

      const openQuestions = lesson.quiz?.questions.filter(q => q.type === 'OPEN') || [];

      // Find generic questions by matching the 3 patterns
      for (const question of openQuestions) {
        const isGeneric = GENERIC_QUESTIONS.some(g =>
          question.question.trim().toLowerCase().includes(g.toLowerCase().substring(0, 40))
        );
        if (!isGeneric) continue;

        // Determine which replacement to use based on position
        let replacement = null;
        const idx = question.order; // 0-indexed position among OPEN questions
        // Map the generic question pattern to the right replacement
        if (question.question.includes('most important concept')) {
          replacement = lessonReplacements[0];
        } else if (question.question.includes('surprising')) {
          replacement = lessonReplacements[1];
        } else if (question.question.includes('teach the main concept')) {
          replacement = lessonReplacements[2];
        }

        if (replacement) {
          await prisma.quizQuestion.update({
            where: { id: question.id },
            data: {
              question: replacement.question,
              rubric: replacement.rubric,
            },
          });
          console.log(`  [UPDATED] L${lesson.order} Q${question.order + 1}: "${replacement.question.substring(0, 80)}..."`);
          updatedCount++;
        }
      }
    }

    console.log(`  Total updates for ${slug}: ${updatedCount}`);
  }

  console.log('\n=== Done! All generic quiz questions replaced. ===');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
