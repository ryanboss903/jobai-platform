// Fix Career Readiness: real unique quizzes for lessons 17-24 + 60 unique final exam questions
const { PrismaClient, Prisma } = require('@prisma/client');
const p = new PrismaClient();

// ─── Quizzes for Lessons 17-24 (8 MC + 2 OPEN each) ───────────────────────

const LESSON_QUIZZES = {
  17: [
    { q: 'What does "Machine Learning" mean?', opts: ['Software that learns patterns from data without being explicitly programmed', 'A machine that physically learns like a human', 'A robot that memorizes answers', 'Software that must be reprogrammed for every new task'], correct: 'A', expl: 'Machine Learning systems learn patterns from examples in data instead of following hand-written rules — like M-Pesa fraud detection learning to spot suspicious transactions.' },
    { q: 'Which AI field powers chatbots like ChatGPT and Google Translate?', opts: ['Natural Language Processing (NLP)', 'Computer Vision', 'Robotics', 'Machine maintenance'], correct: 'A', expl: 'NLP is the AI field that understands and generates human language — it powers ChatGPT, Google Translate, and voice assistants.' },
    { q: 'Generative AI is best described as AI that…', opts: ['Creates new content such as text, images, code, or music', 'Only analyzes existing spreadsheets', 'Physically assembles products in factories', 'Deletes duplicate files'], correct: 'A', expl: 'Generative AI creates new content — ChatGPT, DALL-E, Midjourney, and GitHub Copilot are all generative AI tools.' },
    { q: 'ChatGPT, Claude, and Gemini are examples of…', opts: ['Large Language Models (LLMs)', 'Computer vision systems', 'Robotic process automation', 'Databases'], correct: 'A', expl: 'These tools are LLMs — generative AI trained on massive text data to understand and generate human-like language.' },
    { q: 'What is "training data"?', opts: ['The examples an AI model learns patterns from', 'The exercises you do at the gym', 'The code written by developers', 'A list of AI tools'], correct: 'A', expl: 'AI models learn from training data — an LLM like GPT-4 is trained on hundreds of billions of words from books, articles, and websites.' },
    { q: 'Computer vision is used in agriculture in Africa to…', opts: ['Inspect crops for disease', 'Translate languages', 'Write emails', 'Detect music preferences'], correct: 'A', expl: 'Computer vision interprets images — in Africa it is used to inspect crops for disease and read handwritten documents.' },
    { q: 'Which statement about AI is TRUE?', opts: ['AI is an umbrella term covering many techniques like ML, NLP, and computer vision', 'AI is a single technology that does everything', 'AI only works in America', 'AI cannot be used in banking'], correct: 'A', expl: 'AI is not one technology — it is an umbrella term covering machine learning, deep learning, NLP, computer vision, generative AI, and robotics.' },
    { q: 'Safaricom\'s M-Pesa fraud detection is an example of…', opts: ['Machine learning spotting patterns in transactions', 'Computer vision', 'Generative AI writing messages', 'Robotics'], correct: 'A', expl: 'M-Pesa fraud detection uses machine learning to identify suspicious transaction patterns from data.' },
    { q: 'OPEN', rubric: 'Student explains in their own words what AI is and is not, with at least one practical example relevant to their life or career. Look for: distinguishes real AI capabilities from hype, mentions learning from data or patterns, gives a concrete example (e.g., recommendations, fraud detection, chatbots).' },
    { q: 'OPEN', rubric: 'Student describes one way AI could help them in their current studies or job, and one limitation they should be aware of. Look for: a specific personal use case and an honest limitation such as errors, bias, or lack of true understanding.' },
  ],
  18: [
    { q: 'Which AI tool is generally strongest for processing very long documents?', opts: ['Claude', 'DALL-E', 'Midjourney', 'Safari'], correct: 'A', expl: 'Claude is strongest for long-form work — it can process very large inputs like entire books and long reports effectively.' },
    { q: 'A key strength of ChatGPT is its…', opts: ['Large user community with abundant tutorials and a versatile plugin ecosystem', 'Inability to answer questions', 'Focus only on images', 'Requirement for a German bank account'], correct: 'A', expl: 'ChatGPT is very versatile and has the largest user community, meaning abundant tutorials, tips, and community support.' },
    { q: 'Gemini (Google) is best for…', opts: ['Google ecosystem integration and multimodal tasks with images, audio, and video', 'Only coding', 'Only making phone calls', 'Printing documents'], correct: 'A', expl: 'Gemini is best for Google ecosystem integration, multimodal tasks, and research combined with Google Search — great for Android users.' },
    { q: 'Claude\'s weakness compared to ChatGPT includes…', opts: ['No web browsing in the free tier and a smaller plugin ecosystem', 'It cannot write text', 'It costs $500/month', 'It only understands German'], correct: 'A', expl: 'Claude has no web browsing in the free tier and a smaller plugin/integration ecosystem than ChatGPT.' },
    { q: 'A data-cost concern when using AI tools in Africa is…', opts: ['Some models require steady connectivity, so free/lightweight tiers matter', 'AI tools pay you for data', 'AI works without internet', 'Data is never consumed by AI'], correct: 'A', expl: 'Practical African realities include data costs and connectivity — choosing free tiers or lighter models helps manage costs.' },
    { q: 'ChatGPT Plus (~$20/month) mainly gives you…', opts: ['Access to more capable models and higher usage limits', 'A free laptop', 'A job guarantee', 'Unlimited free mobile data'], correct: 'A', expl: 'ChatGPT Plus provides access to stronger models like GPT-4o, image generation, data analysis, and higher usage limits.' },
    { q: 'When choosing an AI tool for a task, the best approach is…', opts: ['Match the tool\'s strengths to your task — like using the right wrench for a bolt', 'Always use the newest tool regardless of task', 'Use 5 tools for every task', 'Avoid AI entirely'], correct: 'A', expl: 'Different tools have different strengths — using the right tool for the task dramatically improves results.' },
    { q: 'A privacy consideration with free AI chatbots is…', opts: ['Conversations may be used to train the models unless you opt out', 'Chats are always deleted instantly', 'AI never stores anything', 'Privacy is guaranteed by law everywhere'], correct: 'A', expl: 'Some tools use conversations for training unless you adjust settings — a real data privacy consideration.' },
    { q: 'OPEN', rubric: 'Student compares at least two AI tools for a specific task they care about, naming each tool and justifying their choice based on strengths/weaknesses. Look for: named tools, task-specific reasoning (e.g., "Claude for my long research report because it handles long documents").' },
    { q: 'OPEN', rubric: 'Student explains how they would choose an AI tool considering African realities like data costs, connectivity, or language support. Look for: practical constraints mentioned (data bundles, offline needs, mobile access) and a sensible strategy.' },
  ],
  19: [
    { q: 'What is prompt engineering?', opts: ['The skill of crafting effective instructions to get better AI results', 'Building computer hardware', 'Fixing software bugs', 'Designing app interfaces'], correct: 'A', expl: 'Prompt engineering is crafting effective prompts — the biggest factor in AI output quality. It is a communication skill, not a technical one.' },
    { q: 'In the CRISP framework, what does C stand for?', opts: ['Context', 'Creativity', 'Coding', 'Control'], correct: 'A', expl: 'CRISP = Context, Role, Instructions, Specifics, Purpose. C is Context — background information the AI needs.' },
    { q: 'Telling the AI "Act as an experienced HR manager" is part of…', opts: ['Role', 'Purpose', 'Specifics', 'Testing'], correct: 'A', expl: 'R is Role — telling the AI what perspective or expertise to adopt shapes tone and quality of the response.' },
    { q: 'Which is the STRONGER prompt?', opts: ['"Write a 150-word professional email to a Nairobi employer asking about my job application, friendly but formal tone"', '"Write an email"', '"Write something work-related"', '"Email me now"'], correct: 'A', expl: 'Strong prompts include specificity, context, and clear instructions — the weak ones give generic unusable output.' },
    { q: 'Why do AI models need SPECIFIC instructions?', opts: ['They are literal — they respond to what you asked, not what you meant', 'They refuse vague requests', 'Specifics cost less money', 'They translate prompts to German'], correct: 'A', expl: 'AI models are powerful but literal — they answer exactly what you ask, not your intention. Specifics bridge that gap.' },
    { q: 'Explaining "this is for a job application to a conservative bank" addresses which CRISP element?', opts: ['Purpose', 'Role', 'Instructions', 'Context'], correct: 'A', expl: 'P is Purpose — explaining why you need the output and who it is for shapes the appropriate style and content.' },
    { q: 'Adding "keep it under 200 words" to a prompt is an example of…', opts: ['A clear constraint in your instructions', 'A role assignment', 'Providing training data', 'Fine-tuning the model'], correct: 'A', expl: 'Constraints like length, format, and tone are instructions — part of telling the AI exactly what you want.' },
    { q: 'If AI gives a weak answer, the best first move is…', opts: ['Improve your prompt with more context and specifics', 'Blame the AI tool', 'Give up on the task', 'Restart your phone'], correct: 'A', expl: 'Output quality starts with prompt quality — iterating on your prompt with more context and specifics usually fixes weak results.' },
    { q: 'OPEN', rubric: 'Student rewrites a vague prompt into a strong one using CRISP elements. Look for: clear before/after, includes context, role or specifics, and constraints. Quality of the rewrite matters more than perfection.' },
    { q: 'OPEN', rubric: 'Student describes a real task where they applied prompt engineering and what difference it made. Look for: concrete example, mention of specificity/iteration, and reflection on improved output.' },
  ],
  20: [
    { q: 'Using AI for writing is best understood as…', opts: ['A draft-and-edit partnership where you stay the editor', 'Full replacement of your thinking', 'Only for writing novels', 'A way to avoid learning grammar'], correct: 'A', expl: 'Writing became your superpower — AI drafts, you review, refine, and personalize. You remain the editor and final decision-maker.' },
    { q: 'For a professional email, AI is most helpful for…', opts: ['Structuring your message clearly and fixing tone', 'Deciding who your friends are', 'Sending emails without internet', 'Choosing your career for you'], correct: 'A', expl: 'AI helps structure emails, adjust tone (formal, friendly, persuasive), and fix grammar — you provide the intent and details.' },
    { q: 'When AI drafts a report for you, you should always…', opts: ['Fact-check claims and add your own data and voice', 'Submit it without reading', 'Remove all structure', 'Copy it word-for-word into WhatsApp'], correct: 'A', expl: 'Always review AI drafts — verify facts, add your specific data, and adjust the voice so it is genuinely yours.' },
    { q: 'Which is a good AI writing workflow?', opts: ['Prompt with context → generate draft → edit and personalize → final check', 'Copy first result → send immediately', 'Write nothing → let AI invent everything', 'Ask AI to write → delete it → start over'], correct: 'A', expl: 'A strong workflow: give context, get a draft, edit for accuracy and voice, then finalize. Never skip the editing step.' },
    { q: 'AI-generated content for social media should be…', opts: ['Adapted to your brand voice and audience', 'Posted exactly as generated', 'Always in formal English only', 'As long as possible'], correct: 'A', expl: 'AI drafts social content, but your brand voice, audience knowledge, and local context make it effective.' },
    { q: 'A risk of relying 100% on AI for writing is…', opts: ['Losing your authentic voice and making factual errors', 'Your phone battery drains', 'Emails become too short', 'You will always pass exams'], correct: 'A', expl: 'Over-reliance risks generic writing and confident errors — AI can produce plausible-sounding but wrong information.' },
    { q: 'AI is especially useful for overcoming…', opts: ['Blank-page syndrome when starting a draft', 'The need to sleep', 'Internet bills', 'All workplace conflict'], correct: 'A', expl: 'One of AI\'s biggest writing benefits is beating the blank page — it gives you a starting structure to refine.' },
    { q: 'Tone adjustment means asking AI to…', opts: ['Rewrite the same content as more formal, friendlier, or more persuasive', 'Change the language to German', 'Shorten your name', 'Delete punctuation'], correct: 'A', expl: 'A powerful AI writing skill: take one message and have it rewritten in different tones for different audiences.' },
    { q: 'OPEN', rubric: 'Student describes how they used (or would use) AI to create a specific piece of writing — email, report, or social post — including their editing steps. Look for: named writing type, draft→edit→personalize flow, and awareness of verifying facts.' },
    { q: 'OPEN', rubric: 'Student explains how to keep their authentic voice while using AI for writing. Look for: mention of personalizing drafts, adding own examples/data, adjusting AI output rather than copying blindly.' },
  ],
  21: [
    { q: 'AI helps with research mainly by…', opts: ['Summarizing information and helping you process it efficiently', 'Replacing all libraries', 'Guaranteeing every fact is true', 'Blocking websites'], correct: 'A', expl: 'The challenge today is not finding information but processing it — AI summarizes, compares, and organizes so you get insights faster.' },
    { q: 'When AI summarizes a market report, you should…', opts: ['Cross-check key numbers against the original source', 'Trust it blindly', 'Delete the original report', 'Share it before reading'], correct: 'A', expl: 'AI summaries can miss or distort details — always verify important figures and claims against the source.' },
    { q: 'A smart way to use AI for decision-making is…', opts: ['Ask it to list pros, cons, and risks for each option', 'Let it decide and never question it', 'Only use coin flipping', 'Avoid all analysis'], correct: 'A', expl: 'AI is excellent at structured comparison — pros/cons, risk lists, and scenario analysis that sharpen YOUR decision.' },
    { q: '"AI hallucination" in research means…', opts: ['The AI confidently states false information', 'The AI falls asleep', 'The screen flickers', 'The AI refuses to answer'], correct: 'A', expl: 'Hallucination is when AI produces confident-sounding but false information — a key reason to verify anything important.' },
    { q: 'For analyzing customer feedback, AI can…', opts: ['Group responses into themes and summarize sentiment', 'Physically call each customer', 'Guarantee zero errors', 'Replace your business entirely'], correct: 'A', expl: 'AI excels at pattern detection in text — grouping feedback into themes, spotting common complaints, and summarizing sentiment.' },
    { q: 'The best research workflow with AI is…', opts: ['AI gathers and organizes → you verify → you conclude', 'AI concludes → you copy', 'You gather → AI invents facts', 'Skip sources entirely'], correct: 'A', expl: 'Let AI organize and summarize, verify key facts yourself, and make the final judgment — AI assists, you decide.' },
    { q: 'Asking AI to "compare these 3 suppliers in a table by price, quality, and delivery time" works because…', opts: ['Structured requests produce structured, comparable output', 'AI likes tables', 'It hides weak answers', 'Tables cost less tokens'], correct: 'A', expl: 'Clear structure in your request gets organized, comparable output — a core AI analysis skill.' },
    { q: 'AI analysis is limited by…', opts: ['The quality and completeness of the information you give it', 'The color of your screen', 'Your phone brand', 'The time of day'], correct: 'A', expl: 'Garbage in, garbage out — AI analysis depends on the data and context you provide.' },
    { q: 'OPEN', rubric: 'Student describes a research or analysis task where AI could help them (school project, business decision, market scan) and how they would verify the results. Look for: specific task, AI\'s role (summarize/organize/compare), and a verification step.' },
    { q: 'OPEN', rubric: 'Student explains what AI hallucination is and why it matters for research, with an example of how they would catch one. Look for: correct concept, awareness of confident errors, practical checking method (compare source, ask for citations, cross-check).' },
  ],
  22: [
    { q: 'AI coding tools like GitHub Copilot help by…', opts: ['Suggesting code and explaining it as you work', 'Replacing all developers everywhere', 'Designing logos', 'Sending emails'], correct: 'A', expl: 'AI coding assistants suggest code completions, explain code, and help debug — even non-programmers can build simple tools.' },
    { q: 'A non-programmer can use AI to…', opts: ['Describe what they want in plain language and get working code or a spreadsheet formula', 'Become a senior engineer overnight', 'Skip testing entirely', 'Guarantee bug-free software'], correct: 'A', expl: 'AI changed who can build things — describe your need in plain language and AI writes formulas, scripts, or simple apps.' },
    { q: 'When AI gives you a spreadsheet formula, you should…', opts: ['Test it on sample data first', 'Paste it into an email', 'Assume it is perfect', 'Share your password'], correct: 'A', expl: 'Always test AI-generated formulas and code on small examples before relying on them — AI makes assumptions you must check.' },
    { q: 'Asking AI to "explain this error message in simple terms" helps you…', opts: ['Understand and fix technical problems yourself', 'Delete your project', 'Avoid all documentation', 'Buy new hardware'], correct: 'A', expl: 'One of the most practical AI uses: pasting error messages and getting plain-language explanations and fix steps.' },
    { q: 'For building a simple website with AI, a realistic expectation is…', opts: ['AI can draft the structure and code, but you must test and refine it', 'AI builds a perfect site with zero input', 'AI only builds games', 'It is impossible without a degree'], correct: 'A', expl: 'AI dramatically speeds up building, but you still guide it, test the result, and iterate — it is collaboration, not magic.' },
    { q: 'Vibe coding / no-code building with AI means…', opts: ['Creating working tools by describing them, without formal programming training', 'Coding while listening to music only', 'Only professionals may use AI', 'Writing code by hand faster'], correct: 'A', expl: 'AI lets people without CS degrees build useful tools — automation scripts, dashboards, simple apps — by describing what they need.' },
    { q: 'The safest way to use AI-generated code in your business is…', opts: ['Review it, test edge cases, and keep backups', 'Run it immediately on live customer data', 'Never test anything', 'Delete it after using once'], correct: 'A', expl: 'Treat AI code like a junior assistant\'s work — review, test on safe data, keep backups before going live.' },
    { q: 'Which task is a GOOD fit for AI coding help?', opts: ['Automating a weekly report by merging two spreadsheets', 'Writing your national exams', 'Replacing your accountant\'s judgment', 'Choosing your friends'], correct: 'A', expl: 'Repetitive, well-defined technical tasks like merging spreadsheets or formatting reports are ideal AI coding use cases.' },
    { q: 'OPEN', rubric: 'Student names a repetitive task in their studies or work that AI could automate or build a tool for, and describes how they would start. Look for: specific task, plain-language description approach, mention of testing the result.' },
    { q: 'OPEN', rubric: 'Student explains why testing AI-generated code or formulas matters, with an example of what could go wrong without testing. Look for: understanding that AI makes mistakes/assumptions, concrete risk (wrong totals, broken data), test-first habit.' },
  ],
  23: [
    { q: 'AI customer service chatbots help businesses by…', opts: ['Handling common questions 24/7 so staff focus on complex issues', 'Replacing all human contact forever', 'Increasing electricity bills', 'Only working in Europe'], correct: 'A', expl: 'Chatbots handle FAQs and routine requests around the clock, freeing your team for complex, high-value conversations.' },
    { q: 'A small business can use AI for…', opts: ['Drafting marketing content, analyzing sales, and automating reminders', 'Only designing buildings', 'Guaranteeing profit', 'Avoiding customers'], correct: 'A', expl: 'AI is a versatile business partner — content drafting, sales analysis, inventory reminders, customer FAQs, and decision support.' },
    { q: 'Using AI for business decisions works best when you…', opts: ['Combine AI analysis with your own market knowledge', 'Follow AI blindly', 'Ignore your customers', 'Never record data'], correct: 'A', expl: 'AI supports decisions with data analysis — but your local knowledge, customer understanding, and judgment complete the picture.' },
    { q: 'Automating invoice reminders with AI saves…', opts: ['Hours of repetitive manual follow-up each week', 'The need for any customers', 'All business taxes', 'Nothing at all'], correct: 'A', expl: 'Automation shines on repetitive tasks — payment reminders, appointment confirmations, and status updates that eat staff time.' },
    { q: 'For customer service, AI should escalate to a human when…', opts: ['The issue is complex, emotional, or unusual', 'The customer says hello', 'It is raining', 'Never — bots handle everything'], correct: 'A', expl: 'Good AI service design routes complex or sensitive issues to humans — bots handle the routine 80%.' },
    { q: 'AI can improve decision support by…', opts: ['Summarizing trends from your sales and customer data', 'Deleting your records', 'Predicting lottery numbers', 'Replacing strategy with luck'], correct: 'A', expl: 'AI spots patterns in business data — best sellers, slow months, customer segments — giving you evidence for decisions.' },
    { q: 'A risk of over-automating customer service is…', opts: ['Frustrating customers who need human empathy', 'Too many sales', 'Customers loving robots only', 'Lower electricity use'], correct: 'A', expl: 'Over-automation annoys customers with complex problems — balance efficiency with human availability.' },
    { q: 'Before automating a business process with AI, you should…', opts: ['Map the current process and identify the repetitive parts', 'Automate everything at once', 'Fire all staff first', 'Skip planning'], correct: 'A', expl: 'Smart automation starts with understanding your process — find the repetitive, rule-based parts first.' },
    { q: 'OPEN', rubric: 'Student proposes one AI automation for a real or imagined business they know, explaining the problem it solves and who benefits. Look for: concrete business context, specific repetitive task, realistic benefit (time saved, faster replies).' },
    { q: 'OPEN', rubric: 'Student explains where AI should NOT replace humans in business, with reasoning. Look for: empathy/judgment/complex negotiation examples, understanding that AI augments rather than replaces people.' },
  ],
  24: [
    { q: 'AI bias happens when…', opts: ['Training data contains unbalanced patterns that lead to unfair outputs', 'AI prefers blue colors', 'Users are rude to AI', 'The internet is slow'], correct: 'A', expl: 'AI learns from data — if the data has biased patterns, AI reproduces them in hiring, lending, and content decisions.' },
    { q: 'A major AI limitation is that it…', opts: ['Can confidently produce false information (hallucination)', 'Cannot process any language', 'Works only on Sundays', 'Refuses to write anything'], correct: 'A', expl: 'AI can sound confident while being wrong — verification is always your responsibility.' },
    { q: 'Sharing sensitive personal data with AI chatbots is risky because…', opts: ['Conversations may be stored or used for training', 'It wastes electricity', 'AI will call your family', 'Chats are always public'], correct: 'A', expl: 'Treat AI chats like semi-public spaces — never share passwords, ID numbers, or client secrets with chatbots.' },
    { q: 'Responsible AI use at work means…', opts: ['Being transparent that AI assisted and verifying outputs', 'Hiding AI use from your boss', 'Blaming AI for mistakes', 'Using AI to write fake reviews'], correct: 'A', expl: 'Transparency and verification are pillars of professional AI use — you remain accountable for AI-assisted work.' },
    { q: 'Which job impact of AI is most accurate?', opts: ['AI changes tasks and creates new roles — adaptability matters more than fear', 'AI eliminates all jobs immediately', 'AI affects only farmers', 'No career will ever change'], correct: 'A', expl: 'AI transforms how work is done and creates new roles (prompt engineers, AI trainers) — learning to work WITH AI is the career advantage.' },
    { q: 'Building an AI-powered career means…', opts: ['Continuously learning AI tools relevant to your field', 'Waiting for AI to retire you', 'Avoiding all technology', 'Memorizing chatbot menus'], correct: 'A', expl: 'The durable skill is adaptability — regularly learning the AI tools that are reshaping your industry.' },
    { q: 'Copyright and AI: when using AI-generated images commercially, you should…', opts: ['Check the tool\'s usage rights and platform policies', 'Assume everything is yours automatically', 'Ignore licensing', 'Only use AI at night'], correct: 'A', expl: 'AI output rights vary by tool and jurisdiction — check terms before commercial use.' },
    { q: 'The healthiest mindset for AI in your career is…', opts: ['Curious and critical — embrace tools while questioning outputs', 'Blind trust', 'Total rejection', 'Indifference'], correct: 'A', expl: 'Great AI users are both curious (keep learning tools) and critical (question outputs, verify facts, watch for bias).' },
    { q: 'OPEN', rubric: 'Student identifies one ethical risk of AI (bias, privacy, misinformation, over-reliance) and how they would handle it responsibly in their own work. Look for: named risk, concrete handling strategy, personal accountability.' },
    { q: 'OPEN', rubric: 'Student outlines their personal plan to keep building AI skills over the next 6-12 months. Look for: specific tools or skills, realistic cadence (weekly practice, projects), and a way to apply it to their career.' },
  ],
};

// ─── Final Exam: 60 unique questions covering all 24 lessons ──────────────
// Lessons 1-8: Career foundations (20 Q) | Lessons 9-16: Digital marketing (20 Q) | Lessons 17-24: AI (20 Q)
// Format: 50 MC + 10 OPEN

const FINAL_EXAM = [
  // ── Career Foundations (L1-L8): 20 questions ──
  { q: 'What is the best first step when researching the modern job market?', opts: ['Identify which industries and roles are growing in your region', 'Apply to every job you see', 'Wait for a recruiter to find you', 'Only look at government jobs'], correct: 'A' },
  { q: 'In self-assessment, a "transferable skill" is…', opts: ['A skill useful across many jobs, like communication or problem-solving', 'A skill you must hide from employers', 'Only useful in one company', 'A skill you cannot learn'], correct: 'A' },
  { q: 'Your personal brand on LinkedIn should…', opts: ['Consistently reflect your skills, values, and career goals', 'Copy a celebrity\'s profile', 'Stay completely empty', 'List only your hobbies'], correct: 'A' },
  { q: 'Which job search strategy is most effective?', opts: ['Combining online applications with networking and direct outreach', 'Only clicking "Easy Apply" on 100 jobs', 'Only visiting offices uninvited', 'Waiting for job fairs only'], correct: 'A' },
  { q: 'A professional email to an employer should…', opts: ['Have a clear subject line, greeting, purpose, and sign-off', 'Be one long paragraph with no subject', 'Include emojis and slang', 'Be sent from a nickname account'], correct: 'A' },
  { q: 'Good workplace time management includes…', opts: ['Prioritizing tasks and meeting deadlines consistently', 'Doing tasks in random order', 'Starting everything at once', 'Avoiding your manager'], correct: 'A' },
  { q: 'Why is professional networking valuable?', opts: ['Many opportunities come through people who know your work', 'It guarantees instant jobs', 'It replaces skills', 'It only helps celebrities'], correct: 'A' },
  { q: 'A career plan should include…', opts: ['Short-term goals, skills to build, and review dates', 'Only your dream job title', 'Nothing written down', 'Your friends\' career plans'], correct: 'A' },
  { q: 'When you make a mistake at work, the professional response is…', opts: ['Acknowledge it early, fix it, and learn from it', 'Hide it and hope', 'Blame a colleague', 'Quit immediately'], correct: 'A' },
  { q: 'Which habit best supports continuous learning?', opts: ['Setting aside regular weekly time to build skills', 'Learning only when forced', 'Only reading social media', 'Avoiding all new tools'], correct: 'A' },
  { q: 'Workplace etiquette in meetings includes…', opts: ['Being punctual, prepared, and letting others finish speaking', 'Interrupting to look sharp', 'Multitasking loudly', 'Eating during presentations'], correct: 'A' },
  { q: 'Before starting any work task, you should first…', opts: ['Clarify expectations and priorities with your supervisor', 'Guess what is wanted', 'Start with the easiest fun part only', 'Wait for reminders'], correct: 'A' },
  { q: 'Dressing appropriately for a job interview shows…', opts: ['Respect for the employer and understanding of workplace culture', 'You are wealthy', 'You fear the interviewer', 'Nothing important'], correct: 'A' },
  { q: 'Following up after a job interview should be…', opts: ['A polite thank-you message within 24-48 hours', 'Never done — it looks desperate', 'Daily phone calls', 'An angry email if no reply'], correct: 'A' },
  { q: 'Managing your digital footprint means…', opts: ["Ensuring your public posts won't harm your professional reputation", 'Deleting all social media forever', 'Only posting at night', 'Using fake names everywhere'], correct: 'A' },
  { q: 'Handling workplace conflict professionally involves…', opts: ['Addressing issues calmly and directly with the person involved', 'Complaining publicly online', 'Ignoring it until you explode', 'Involving everyone in the office'], correct: 'A' },
  { q: 'OPEN', rubric: 'Student describes their own strengths and a target role, connecting at least two transferable skills to that role with reasoning. Look for: self-awareness, specific skills, clear link to a named role or industry.', title: 'Describe two of your strongest transferable skills and explain how each one would help you succeed in a specific role you are targeting.' },
  { q: 'OPEN', rubric: 'Student outlines a 12-month career plan with specific goals and how they will measure progress. Look for: realistic timeline, concrete milestones, measurement method (courses, applications sent, skills practiced).', title: 'Outline your career plan for the next 12 months: what goals will you achieve, what skills will you build, and how will you measure your progress?' },

  // ── Digital Marketing (L9-L16): 20 questions ──
  { q: 'A marketing funnel describes…', opts: ['The customer journey from awareness to purchase and loyalty', 'A way to delete customers', 'Only social media ads', 'A type of email'], correct: 'A' },
  { q: 'The top of the marketing funnel focuses on…', opts: ['Building awareness with people who don\'t know you yet', 'Closing sales immediately', 'Refund requests', 'Only existing customers'], correct: 'A' },
  { q: 'Choosing the right social platform depends on…', opts: ['Where your target audience spends time', 'Which app has the most users globally', 'The newest app', 'Random selection'], correct: 'A' },
  { q: 'A social media content calendar helps you…', opts: ['Post consistently and plan themes in advance', 'Post only when inspired', 'Delete old posts', 'Avoid analytics'], correct: 'A' },
  { q: 'Storytelling in content marketing works because…', opts: ['Stories create emotional connection and make messages memorable', 'Stories are always shorter', 'Stories avoid facts', 'Stories replace products'], correct: 'A' },
  { q: 'SEO stands for…', opts: ['Search Engine Optimization', 'Social Engagement Online', 'Sales Email Operations', 'System Efficiency Order'], correct: 'A' },
  { q: 'Using keywords naturally in helpful content is called…', opts: ['On-page SEO done right', 'Keyword spamming', 'Dark marketing', 'Retargeting'], correct: 'A' },
  { q: 'Email marketing remains powerful because…', opts: ['You own the list and reach people directly', 'It is the newest channel', 'Everyone opens every email', 'It requires no permission'], correct: 'A' },
  { q: 'Marketing automation is best used for…', opts: ['Repetitive sequences like welcome emails and reminders', 'Writing fake reviews', 'Spamming strangers', 'Replacing all strategy'], correct: 'A' },
  { q: 'Which metric shows how many people opened your email?', opts: ['Open rate', 'Click-through rate', 'Bounce rate', 'Conversion rate'], correct: 'A' },
  { q: 'Google Ads Quality Score rewards…', opts: ['Relevant ads with good landing pages and expected CTR', 'The highest budget only', 'The longest ad text', 'The most keywords stuffed in'], correct: 'A' },
  { q: 'Retargeting means…', opts: ['Showing ads to people who already visited your site', 'Advertising to your staff', 'Deleting old campaigns', 'Bidding on random keywords'], correct: 'A' },
  { q: 'ROAS measures…', opts: ['Revenue generated for every shilling/dollar spent on ads', 'The number of ads created', 'How fast ads load', 'Team satisfaction'], correct: 'A' },
  { q: 'A negative keyword…', opts: ['Prevents your ad showing for irrelevant searches', 'Is a banned word in ads', 'Lowers your salary', 'Is a type of email'], correct: 'A' },
  { q: 'Which content format typically gets the most engagement on social media?', opts: ['Visual content like images and short videos', 'Plain text with no images', 'Long unformatted essays', 'Duplicate posts repeated hourly'], correct: 'A' },
  { q: 'A/B testing in marketing means…', opts: ['Testing two versions to see which performs better', 'Testing only on weekends', 'Sending twice as many emails', 'Using two email accounts'], correct: 'A' },
  { q: 'Influencer marketing works because…', opts: ['Audiences trust recommendations from people they follow', 'Influencers work for free', 'It is cheaper than all other channels', 'Algorithms force purchases'], correct: 'A' },
  { q: 'Bounce rate in email marketing measures…', opts: ['Emails that could not be delivered', 'People who unsubscribed', 'Spam complaints', 'Emails opened twice'], correct: 'A' },
  { q: 'A strong portfolio case study includes…', opts: ['The problem, your approach, the results, and measurable outcomes', 'Only screenshots', 'Only your CV', 'Client passwords'], correct: 'A' },
  { q: 'Your marketing portfolio should be updated…', opts: ['Regularly, as you complete new work and gain results', 'Never after creation', 'Only when unemployed', 'Every 10 years'], correct: 'A' },
  { q: 'OPEN', rubric: 'Student outlines a simple marketing funnel for a specific product or service they know (e.g., a shop, app, or course), naming what happens at awareness, consideration, and conversion stages. Look for: correct funnel logic applied to a real example.', title: 'Design a simple marketing funnel for a product or service you know well. Explain what happens at the awareness, consideration, and conversion stages.' },
  { q: 'OPEN', rubric: 'Student explains how they would measure whether a marketing campaign succeeded, naming at least two metrics and why they chose them. Look for: relevant metrics (CTR, conversion, ROAS, engagement) tied to campaign goals.', title: 'How would you measure whether a marketing campaign succeeded? Name at least two metrics and explain why you chose them.' },

  // ── AI Literacy (L17-L24): 20 questions ──
  { q: 'Machine Learning differs from traditional programming because it…', opts: ['Learns patterns from data instead of following explicit rules', 'Runs faster on old phones', 'Needs no electricity', 'Was invented in 2023'], correct: 'A' },
  { q: 'ChatGPT, Claude, and Gemini are types of…', opts: ['Large Language Models (generative AI)', 'Computer vision systems', 'Spreadsheets', 'Antivirus programs'], correct: 'A' },
  { q: 'Which AI tool is known for handling very long documents well?', opts: ['Claude', 'Paint', 'Excel', 'WhatsApp'], correct: 'A' },
  { q: 'The CRISP prompt framework stands for…', opts: ['Context, Role, Instructions, Specifics, Purpose', 'Coding, Racing, Iterating, Shipping, Publishing', 'Create, Repeat, Improve, Send, Print', 'Clarity, Randomness, Ideas, Speed, Precision'], correct: 'A' },
  { q: 'A strong prompt includes…', opts: ['Context, specific instructions, and constraints', 'Only a single word', 'Only emojis', 'Your passwords'], correct: 'A' },
  { q: 'When AI writes an email for you, you should…', opts: ['Review, fact-check, and personalize before sending', 'Send it unread', 'Delete it and start from zero', 'Forward it to everyone'], correct: 'A' },
  { q: 'AI helps research by…', opts: ['Summarizing and organizing information for faster insight', 'Replacing all libraries permanently', 'Guaranteeing all facts', 'Blocking search engines'], correct: 'A' },
  { q: 'An AI "hallucination" is…', opts: ['Confident but false information generated by the model', 'A screen glitch', 'A dream about AI', 'A slow response'], correct: 'A' },
  { q: 'AI coding assistants can help non-programmers to…', opts: ['Build simple tools by describing what they need', 'Skip all testing', 'Hack securely', 'Avoid documentation forever'], correct: 'A' },
  { q: 'Before using AI-generated code in your business, you should…', opts: ['Test it on sample data and review edge cases', 'Deploy instantly to customers', 'Never check it', 'Delete your backups'], correct: 'A' },
  { q: 'An AI customer-service chatbot is best for…', opts: ['Handling common repetitive questions 24/7', 'Replacing all human staff everywhere', 'Making final hiring decisions', 'Setting company vision'], correct: 'A' },
  { q: 'AI bias comes from…', opts: ['Biased patterns in training data', 'The color of the user\'s screen', 'Using AI at night', 'Charging phones while using AI'], correct: 'A' },
  { q: 'Which data should you NEVER share with an AI chatbot?', opts: ['Passwords, ID numbers, and client secrets', 'Your favorite color', 'A public news headline', 'The weather today'], correct: 'A' },
  { q: 'The career-healthiest response to AI change is…', opts: ['Continuously learning the AI tools relevant to your field', 'Panic and avoid technology', 'Assume nothing will change', 'Wait to be replaced'], correct: 'A' },
  { q: 'Verifying AI outputs matters because AI…', opts: ['Can make confident mistakes and reflect data bias', 'Is always legally liable', 'Reads your mind', 'Never makes errors'], correct: 'A' },
  { q: 'Deep Learning uses…', opts: ['Neural networks with many layers, loosely inspired by the brain', 'Single-layer spreadsheets', 'Only handwritten rules', 'Paper records'], correct: 'A' },
  { q: 'NLP allows you to…', opts: ['Converse with computers in plain language like English or Swahili', 'Charge your phone faster', 'Print documents wirelessly', 'Encrypt your emails'], correct: 'A' },
  { q: 'Which is a practical free-tier strategy for AI tools in Africa?', opts: ['Use free tiers and lighter models to manage data costs', 'Buy three paid subscriptions at once', 'Only use AI on weekends', 'Avoid AI completely'], correct: 'A' },
  { q: 'OPEN', rubric: 'Student explains the difference between a weak prompt and a strong prompt, using an original example relevant to job-seeking or business. Look for: clear contrast, CRISP elements present, original (non-copied) example.', title: 'Write one weak prompt and one strong prompt for the same task (for example, asking AI to help with a job application). Explain what makes the strong one better.' },
  { q: 'OPEN', rubric: 'Student describes how AI will change their chosen career field and their concrete plan to adapt. Look for: realistic industry changes, named skills/tools to learn, actionable timeline.', title: 'How is AI likely to change your chosen career field? Describe your concrete plan to adapt, including which AI skills you will learn.' },
];

async function main() {
  console.log('=== FIX CAREER READINESS QUIZZES + FINAL EXAM ===\n');

  const course = await p.course.findUnique({ where: { slug: 'career-readiness' } });
  if (!course) throw new Error('Course not found');

  // ── PART 1: Replace quizzes for lessons 17-24 ──
  console.log('PART 1: Replacing quizzes for lessons 17-24...');
  const lessons = await p.lesson.findMany({
    where: { courseId: course.id, order: { gte: 17 } },
    orderBy: { order: 'asc' },
    include: { quiz: { include: { questions: true } } },
  });

  for (const lesson of lessons) {
    const quizData = LESSON_QUIZZES[lesson.order];
    if (!quizData) { console.log(`  L${lesson.order}: no quiz data, skipping`); continue; }

    let quiz = lesson.quiz;
    if (!quiz) {
      quiz = await p.quiz.create({
        data: { lessonId: lesson.id, title: `Lesson ${lesson.order} Quiz`, passingScore: 50 },
      });
    }

    // Delete old (placeholder) questions
    await p.quizQuestion.deleteMany({ where: { quizId: quiz.id } });

    // Create new questions
    let order = 1;
    let openCount = 0;
    const openLabels = ['(Application)', '(Reflection)'];
    for (const item of quizData) {
      if (item.q === 'OPEN') {
        const label = openLabels[openCount] || '';
        openCount++;
        await p.quizQuestion.create({
          data: {
            quizId: quiz.id,
            question: `${label} ${lesson.title} — open-ended response`,
            type: 'OPEN',
            options: Prisma.JsonNull,
            correctOption: null,
            explanation: 'Graded by AI based on the rubric.',
            rubric: item.rubric,
            order: order++,
          },
        });
      } else {
        await p.quizQuestion.create({
          data: {
            quizId: quiz.id,
            question: item.q,
            type: 'MC',
            options: JSON.stringify(item.opts),
            correctOption: item.correct,
            explanation: item.expl,
            rubric: null,
            order: order++,
          },
        });
      }
    }
    console.log(`  L${lesson.order}: ${quizData.length} new questions written`);
  }

  // ── PART 2: Replace final exam with 60 unique questions ──
  console.log('\nPART 2: Replacing final exam questions (60 unique)...');
  const exam = await p.finalExam.findUnique({
    where: { courseId: course.id },
    include: { questions: true },
  });
  if (!exam) throw new Error('Final exam not found');

  await p.finalExamQuestion.deleteMany({ where: { examId: exam.id } });

  let order = 1;
  for (const item of FINAL_EXAM) {
    if (item.q === 'OPEN') {
      await p.finalExamQuestion.create({
        data: {
          examId: exam.id,
          question: item.title,
          type: 'OPEN',
          options: Prisma.JsonNull,
          correctOption: null,
          rubric: item.rubric,
          points: 2,
          order: order++,
        },
      });
    } else {
      await p.finalExamQuestion.create({
        data: {
          examId: exam.id,
          question: item.q,
          type: 'MC',
          options: JSON.stringify(item.opts),
          correctOption: item.correct,
          rubric: null,
          points: 1,
          order: order++,
        },
      });
    }
  }
  console.log(`  ${FINAL_EXAM.length} unique exam questions written`);

  // ── Verify ──
  console.log('\nVERIFICATION:');
  const examQs = await p.finalExamQuestion.findMany({
    where: { examId: exam.id },
    orderBy: { order: 'asc' },
    select: { question: true },
  });
  const uniqueQs = new Set(examQs.map(q => q.question.toLowerCase().trim()));
  console.log(`  Exam: ${examQs.length} questions, ${uniqueQs.size} unique ${examQs.length === uniqueQs.size ? '✓' : '✗ DUPLICATES REMAIN'}`);

  for (const lesson of lessons) {
    const qs = await p.quizQuestion.findMany({ where: { quiz: { lessonId: lesson.id } } });
    const uniq = new Set(qs.map(q => q.question.toLowerCase().trim()));
    console.log(`  L${lesson.order} quiz: ${qs.length} questions, ${uniq.size} unique ${qs.length === uniq.size ? '✓' : '✗'}`);
  }

  console.log('\nDONE');
  await p.$disconnect();
}

// Retry wrapper for flaky DB
async function runWithRetry() {
  for (let i = 1; i <= 3; i++) {
    try {
      await main();
      return;
    } catch (e) {
      console.error(`\nAttempt ${i} failed: ${e.message.substring(0, 150)}`);
      if (i < 3) {
        console.log('Retrying in 10s...\n');
        await new Promise(r => setTimeout(r, 10000));
        process.exitCode = 1;
      } else {
        process.exit(1);
      }
    }
  }
}

runWithRetry();
