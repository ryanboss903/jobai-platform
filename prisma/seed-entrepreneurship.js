const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Creating Entrepreneurship & Startup Fundamentals course...');

  const existing = await prisma.course.findUnique({ where: { slug: 'entrepreneurship-startup-fundamentals' } });
  if (existing) {
    const oldLessons = await prisma.lesson.findMany({ where: { courseId: existing.id }, select: { id: true } });
    const lessonIds = oldLessons.map(l => l.id);
    if (lessonIds.length > 0) {
      const oldQuizzes = await prisma.quiz.findMany({ where: { lessonId: { in: lessonIds } }, select: { id: true } });
      const quizIds = oldQuizzes.map(q => q.id);
      if (quizIds.length > 0) {
        await prisma.quizQuestion.deleteMany({ where: { quizId: { in: quizIds } } });
      }
      await prisma.quiz.deleteMany({ where: { lessonId: { in: lessonIds } } });
    }
    const oldExam = await prisma.finalExam.findUnique({ where: { courseId: existing.id } });
    if (oldExam) {
      await prisma.finalExamQuestion.deleteMany({ where: { examId: oldExam.id } });
      await prisma.finalExam.delete({ where: { courseId: existing.id } });
    }
    await prisma.lesson.deleteMany({ where: { courseId: existing.id } });
    await prisma.course.delete({ where: { id: existing.id } });
    console.log('Cleaned up existing course');
  }

  const course = await prisma.course.create({
    data: {
      slug: 'entrepreneurship-startup-fundamentals',
      title: 'Entrepreneurship & Startup Fundamentals',
      provider: 'Job AI Technologies',
      category: 'JobReadiness',
      durationHours: 40,
      certificateType: 'Free Certificate',
      level: 'Beginner to Intermediate',
      description: 'Learn how to turn your ideas into viable businesses. From validating concepts and building MVPs to fundraising, legal setup, and scaling operations — this course gives aspiring entrepreneurs in Africa the practical toolkit to launch and grow startups.',
      published: true,
    }
  });

  console.log('Course created: ' + course.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // LESSON 1: The Entrepreneurial Mindset: Traits, Myths & Realities
  // ═══════════════════════════════════════════════════════════════════════════

  const lesson1 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'The Entrepreneurial Mindset: Traits, Myths & Realities',
      order: 1,
      durationMinutes: 300,
      content: `<h3>Introduction</h3>
<p>Entrepreneurship is often romanticized as a lightning bolt of inspiration — a lone genius with a revolutionary idea who changes the world overnight. The reality is far more nuanced, complex, and accessible than popular culture suggests. The entrepreneurial mindset is not a mysterious gift bestowed upon a select few; it is a collection of learnable skills, attitudes, and habits that anyone can develop with deliberate practice and the right guidance. For aspiring entrepreneurs across Africa — a continent where young people are launching businesses at unprecedented rates and where the informal economy accounts for over 60% of GDP in many countries — understanding what truly drives entrepreneurial success is the critical first step on the journey from idea to impact.</p>
<p>Africa is home to the world's youngest population, with over 60% of its 1.4 billion people under the age of 25. This demographic reality, combined with expanding mobile connectivity, growing digital literacy, and increasing access to funding, has created an environment where entrepreneurship is not just an option but an economic imperative. The African Development Bank estimates that the continent needs to create 12 million jobs annually to absorb its growing workforce, and startups and small businesses are the primary engine of this job creation. Yet for every successful entrepreneur like Safaricom's Michael Joseph, Flutterwave's Olugbenga Agboola, or Jumia's Sacha Poignonnec, there are thousands whose ventures never get off the ground — not because their ideas were bad, but because they lacked the mindset and skills to execute effectively.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to define entrepreneurship and distinguish it from self-employment, identify the core traits and attitudes of successful entrepreneurs, debunk common myths about entrepreneurship, understand the African entrepreneurial ecosystem, and develop a personal entrepreneurial mindset assessment.</p>

<h3>What Is Entrepreneurship?</h3>
<p>At its essence, entrepreneurship is the process of identifying problems, designing solutions, and mobilizing resources to create value — typically under conditions of uncertainty and risk. This definition contains several critical elements. First, entrepreneurship starts with a problem, not a product. The most successful entrepreneurs are those who deeply understand a problem they are trying to solve, not those who have invented a cool technology and are looking for someone to sell it to. Second, entrepreneurship involves mobilizing resources — money, people, technology, relationships — in new combinations to create value that did not exist before. Third, entrepreneurship operates under uncertainty. Unlike a salaried job where the parameters are defined, an entrepreneur must make decisions with incomplete information, learning and adapting as they go.</p>
<p>It is important to distinguish entrepreneurship from self-employment. Self-employment involves working for yourself, typically providing a service directly to clients — a freelance graphic designer, a taxi driver, a consultant. While self-employment requires initiative and risk-taking, it typically does not involve building a scalable system that can grow beyond the individual. Entrepreneurship, by contrast, involves building an organization — even if it starts with just one person — that creates value through systems, processes, and eventually teams. An entrepreneur builds something that can operate independently of their direct involvement, creating leverage and scale.</p>
<p>In the African context, this distinction matters enormously. Across the continent, millions of people are self-employed in the informal sector — market traders, artisans, transport operators. While these individuals demonstrate remarkable entrepreneurial spirit and resilience, the opportunity for greater economic impact lies in helping them formalize and scale their businesses. Nigeria's Tony Elumelu Foundation, for example, has invested over $100 million in supporting 10,000 African entrepreneurs, many of whom are transitioning from self-employment to genuine entrepreneurship by building systems, hiring teams, and accessing formal markets.</p>

<h3>Core Traits of Successful Entrepreneurs</h3>
<p>Research across thousands of successful entrepreneurs reveals consistent patterns in their attitudes and behaviors. While no single trait guarantees success, the combination of these characteristics creates the foundation upon which entrepreneurial ventures are built.</p>
<p><strong>Opportunity Recognition.</strong> Successful entrepreneurs see problems as opportunities. Where most people see a frustrating inconvenience — the long bank queues that characterize many African financial institutions, the difficulty of sending money across borders, the lack of reliable last-mile delivery — entrepreneurs see a business waiting to be built. This is not about being optimistic; it is about having a trained eye for patterns, gaps, and unmet needs. Safaricom's M-Pesa is perhaps the most celebrated example: the observation that millions of Kenyans needed to send money to family members in rural areas but had no convenient, affordable way to do so became the foundation of a mobile money revolution that now serves over 50 million users across Africa.</p>
<p><strong>Resilience and Grit.</strong> Entrepreneurship is fundamentally an exercise in managing failure. Every entrepreneur encounters setbacks — rejected pitches, failed product launches, lost customers, cash flow crises, partnership breakdowns. What separates those who succeed from those who give up is not the absence of failure but the ability to persist through it. Flutterwave's Olugbenga Agboola built the company after multiple failed startup attempts and years of working in corporate finance. His persistence in the face of repeated rejection — and his willingness to learn from each failure — was instrumental in building one of Africa's most valuable fintech companies, now valued at over $3 billion.</p>
<p><strong>Adaptability and Learning Agility.</strong> The ability to learn quickly, adapt to changing circumstances, and pivot when necessary is perhaps the most critical entrepreneurial trait. Markets shift, customer needs evolve, competitors emerge, and economic conditions change. Entrepreneurs who rigidly cling to their original vision without responding to market feedback rarely survive. Jumia, often called "the Amazon of Africa," started as a Groupon-style daily deals site before pivoting to a full e-commerce marketplace based on customer behavior data. This willingness to fundamentally change the business model based on real market feedback was crucial to Jumia's survival and eventual listing on the New York Stock Exchange.</p>
<p><strong>Resourcefulness.</strong> Especially in the African context, where access to capital, infrastructure, and talent is often constrained, resourcefulness — the ability to accomplish more with less — is a defining entrepreneurial characteristic. Chipper Cash, the cross-border payments company, was initially built by its founders in San Francisco with a tiny team, limited funding, and a scrappy approach to development. They used free cloud services, open-source tools, and lean methodology to build a product that now serves millions of users across seven African countries.</p>
<p><strong>Customer Obsession.</strong> Successful entrepreneurs are obsessed with understanding their customers — not what they think customers want, but what customers actually do, need, and value. This requires getting out of the building, talking to real people, observing real behavior, and being willing to abandon assumptions. Twiga Foods, the Kenyan B2B food distribution company, built its entire business by spending months in Nairobi's markets, observing how vendors sourced produce, understanding their pain points around pricing, quality, and logistics, and designing a technology platform that solved those specific problems.</p>
<p><strong>Comfort with Ambiguity and Risk.</strong> Unlike employment, where roles are defined and outcomes are relatively predictable, entrepreneurship requires making decisions with incomplete information and accepting that the outcome is uncertain. This does not mean being reckless — it means developing the ability to assess risk, make calculated bets, and take action even when you don't have all the answers. Successful entrepreneurs develop a healthy relationship with uncertainty, treating it as a space for creative problem-solving rather than a paralyzing threat.</p>
<p><strong>Systems Thinking.</strong> The ability to see how different parts of a business connect — how marketing drives sales, how operations affects quality, how cash flow determines survival — is essential for building sustainable ventures. Entrepreneurs who focus on only one dimension of their business (a great product but no marketing, strong sales but poor financial management) typically struggle to build sustainable businesses.</p>

<h3>Debunking Entrepreneurship Myths</h3>
<p><strong>Myth 1: You need a brilliant, unique idea.</strong> The reality is that most successful businesses are not built on revolutionary ideas but on the superior execution of existing concepts adapted to local contexts. M-Pesa did not invent mobile payments — it adapted the concept to the specific needs and constraints of the Kenyan market. Jumia did not invent e-commerce — it built the logistics and payment infrastructure needed to make e-commerce work in Africa. The value is rarely in the idea itself but in how well you understand the problem, how effectively you execute the solution, and how quickly you adapt based on feedback.</p>
<p><strong>Myth 2: You need lots of money to start.</strong> While some businesses require significant upfront investment (manufacturing, real estate), many successful companies started with minimal capital. Flutterwave started with a small amount of savings. Many successful African tech companies were initially funded by the founders' personal resources and early customer revenue. The key is to find a business model that can generate revenue quickly and grow organically, rather than waiting for large external investment.</p>
<p><strong>Myth 3: Entrepreneurship is about working alone.</strong> The "lone wolf" entrepreneur myth is one of the most damaging. Successful entrepreneurship is fundamentally a team sport. Even the most celebrated founders — Mark Zuckerberg, Elon Musk, Jeff Bezos — built their companies with co-founders and early teams. In the African context, the Ubuntu philosophy — "I am because we are" — resonates deeply with the reality that building successful ventures requires community, collaboration, and mutual support.</p>
<p><strong>Myth 4: You need to be technical.</strong> While technical skills are valuable, many successful entrepreneurs built non-technical businesses or relied on co-founders and teams for technical capabilities. What matters more is the ability to understand customers, solve problems, and lead people.</p>
<p><strong>Myth 5: If you build it, they will come.</strong> This is perhaps the most dangerous myth. Building a product or service is only the beginning. Getting customers to use it, pay for it, and recommend it requires marketing, sales, customer service, and constant iteration. Many great products have failed because their creators assumed that quality alone would attract customers.</p>

<h3>The African Entrepreneurial Ecosystem</h3>
<p>Africa's entrepreneurial ecosystem has evolved dramatically over the past decade. Lagos, Nairobi, Cape Town, Cairo, and Kigali have emerged as vibrant startup hubs. The ecosystem includes accelerators and incubators (Y Combinator's Africa investments, the Tony Elumelu Foundation Entrepreneurship Programme, Village Capital), venture capital firms (TLcom Capital, Partech Africa, Norrsken22), development finance institutions (IFC, CDC Group, KfW), and increasingly, corporate venture arms from Africa's largest companies.</p>
<p>The mobile-first nature of African markets has created unique opportunities for entrepreneurs. With over 600 million smartphone users across the continent and mobile money adoption far exceeding traditional banking, entrepreneurs can reach customers through channels that already exist in their hands. This has enabled the rise of mobile-first businesses in fintech, healthtech, agritech, edtech, and logistics.</p>

<h3>Case Study: The Rise of Chipper Cash</h3>
<p>Chipper Cash was founded in 2018 by Ham Serunjogi and Maijid Moujaled, two Ugandan-born friends who met while working in Silicon Valley. The company started with a simple observation: sending money between African countries was expensive, slow, and frustrating. Traditional remittance services charged fees of 10-15% and took days to process transfers. The founders saw an opportunity to use mobile technology to enable instant, free cross-border money transfers.</p>
<p>The company's journey illustrates several key entrepreneurial principles. First, they started by deeply understanding the problem. Second, they built an MVP that solved the core problem simply and elegantly. Third, they launched in markets where they had personal connections and cultural understanding. Fourth, they remained adaptable — adding features based on customer demand. Fifth, they built a strong team that combined local market knowledge with global technology expertise.</p>
<p>By 2023, Chipper Cash had raised over $300 million in funding, served millions of users across seven African countries, and processed billions of dollars in transactions annually.</p>

<h3>Practical Exercise: Mindset Assessment</h3>
<p>Complete an honest self-assessment of your entrepreneurial mindset. Rate yourself from 1 (weak) to 5 (strong) on each of the core traits discussed: opportunity recognition, resilience, adaptability, resourcefulness, customer obsession, comfort with ambiguity, and systems thinking. For each trait, write down a specific example from your life that demonstrates your current level. Then identify the trait where you have the greatest gap and create a specific action plan for developing that trait over the next 30 days.</p>

<h3>Key Takeaways</h3>
<p>The entrepreneurial mindset is a learnable collection of skills, attitudes, and habits — not an innate gift. Successful entrepreneurs share core traits including opportunity recognition, resilience, adaptability, resourcefulness, customer obsession, comfort with ambiguity, and systems thinking. The myths of entrepreneurship are misleading and can prevent aspiring entrepreneurs from starting. Africa's entrepreneurial ecosystem is vibrant and growing, offering unprecedented opportunities for those who combine the right mindset with the right execution.</p>`
    }
  });

  console.log('Created lesson 1: ' + lesson1.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // LESSON 2: Idea Validation: Finding Problems Worth Solving
  // ═══════════════════════════════════════════════════════════════════════════

  const lesson2 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Idea Validation: Finding Problems Worth Solving',
      order: 2,
      durationMinutes: 300,
      content: `<h3>Introduction</h3>
<p>The graveyard of failed startups is filled not with bad ideas, but with unvalidated ones. Every year, thousands of aspiring entrepreneurs across Africa invest their time, money, and energy building products and services that nobody wants, needs, or is willing to pay for. The tragedy is that most of these failures were preventable. Idea validation — the systematic process of testing whether your idea solves a real problem for real people who are willing to pay for the solution — is the single most important step in the entrepreneurial journey, yet it is also the most frequently skipped. Too many entrepreneurs fall in love with their solution before they have deeply understood the problem they are trying to solve.</p>
<p>In the African context, idea validation takes on additional complexity and importance. Markets across the continent vary enormously in terms of infrastructure, regulation, consumer behavior, payment systems, and cultural norms. A solution that works brilliantly in Lagos may fail in Nairobi, and vice versa. The informal economy, which employs the majority of Africans, operates by different rules than the formal sector. Understanding these nuances requires not just desk research but deep engagement with the communities you intend to serve.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to distinguish between assumptions, hypotheses, and validated facts, apply structured validation methods including customer interviews, surveys, and experiments, design a validation framework for your own business idea, understand common validation mistakes and how to avoid them, and evaluate whether your idea passes the validation threshold for proceeding to development.</p>

<h3>The Cost of Skipping Validation</h3>
<p>CB Insights analyzed 101 startup post-mortems and found that 42% of failed startups cited "no market need" as the primary reason for failure — more than running out of cash, losing to competition, or any other factor. In the African startup ecosystem, the challenge is compounded by limited access to capital, meaning that each failed attempt represents a larger proportion of an entrepreneur's available resources.</p>
<p>The validation process is not about proving that your idea is perfect — it is about gathering enough evidence to make informed decisions about whether to proceed, pivot, or abandon the idea. Think of validation as the entrepreneurial equivalent of scientific experimentation: you form hypotheses about the problem, the customer, and the solution, then design experiments to test those hypotheses with real data.</p>

<h3>The Problem Hypothesis</h3>
<p>Every business idea begins with a hypothesis about a problem. Before you think about solutions, you must deeply understand and validate the problem itself. The problem hypothesis has three components: Who has the problem? What exactly is the problem? How painful is the problem for them right now?</p>
<p><strong>Identifying the customer segment.</strong> "Everyone" is not a customer segment. Successful entrepreneurs are specific about who they are serving. Instead of "small business owners in Africa," consider "market traders in Nairobi's Gikomba market who sell fresh produce and struggle with inventory management."</p>
<p><strong>Articulating the problem.</strong> A problem is not a product category or a solution. A problem is a specific unmet need or pain point. "Small business owners in Gikomba lose an average of 15% of their perishable inventory each week because they cannot accurately predict demand" is a specific, measurable problem.</p>
<p><strong>Measuring problem severity.</strong> Not all problems are worth solving. A problem is worth solving if it is frequent (happens regularly), painful (causes significant cost), and urgent (people are actively looking for solutions). Problems scoring below 10 on a 1-5 frequency/pain/urgency scale typically do not justify building a business around them.</p>

<h3>Customer Discovery Interviews</h3>
<p>The most powerful validation tool is the customer discovery interview — a structured conversation with potential customers designed to understand their problems, behaviors, and willingness to adopt a solution. The goal is not to pitch your idea or ask "would you use this?" but to understand their current behavior and pain points.</p>
<p><strong>Interview structure:</strong> Start by understanding the person and their context (5 minutes). Then explore the problem area (15 minutes). Discuss the specific problem you are targeting (10 minutes). Finally, explore potential solutions (10 minutes).</p>
<p><strong>Interview best practices:</strong> Ask open-ended questions. Listen more than you talk — aim for 80/20. Do not pitch your solution. Look for patterns across interviews. Conduct at least 30 interviews before drawing conclusions.</p>
<p><strong>Red flags during interviews:</strong> If everyone says they love your idea but nobody follows up when you ask them to try a prototype, their words are not aligned with their actions. If people cannot clearly describe the problem, it may not be a real problem for them.</p>

<h3>Surveys and Quantitative Validation</h3>
<p>While interviews provide deep qualitative insights, surveys allow you to validate patterns across a larger sample. A well-designed survey can help you quantify the size of the problem, understand the distribution of pain points, and estimate the potential market size.</p>
<p><strong>Survey design principles:</strong> Start with screening questions. Ask about current behavior before asking about your solution. Use rating scales for quantifiable questions. Include at least one question that measures willingness to pay. Keep surveys to 10-15 questions maximum.</p>

<h3>Competitive Analysis and Market Mapping</h3>
<p>Understanding the competitive landscape is a critical part of validation. <strong>Direct competitors</strong> offer the same solution to the same customer segment. <strong>Indirect competitors</strong> solve the same problem differently. <strong>Replacement competitors</strong> are the current ways customers solve the problem (including doing nothing).</p>

<h3>Case Study: Validating Twiga Foods</h3>
<p>Twiga Foods was born from a rigorous validation process. Founder Grant Brooke spent months in Nairobi's markets, observing how vendors sourced produce. He discovered that vendors were paying high prices due to multiple intermediaries, receiving inconsistent quality, and facing unreliable supply chains. Rather than immediately building a technology solution, Brooke first validated the problem by manually connecting vendors with farmers. This hands-on validation informed the design of Twiga's technology platform, which now connects farmers directly with vendors, reducing costs by 30-40%.</p>

<h3>Practical Exercise: Validation Sprint</h3>
<p>Conduct a 5-day validation sprint for your business idea. Day 1: Define your problem hypothesis and identify 10 potential customers to interview. Day 2-3: Conduct 10 customer discovery interviews. Day 4: Design and distribute a survey to at least 50 people. Day 5: Analyze findings and decide: proceed, modify, or abandon.</p>

<h3>Key Takeaways</h3>
<p>Idea validation is the most important step in the entrepreneurial journey. 42% of failed startups cite "no market need" as the primary reason. Validation involves testing your problem hypothesis and your solution hypothesis using interviews, surveys, and experiments. The goal is not to prove your idea is perfect but to gather evidence to make informed decisions.</p>`
    }
  });

  console.log('Created lesson 2: ' + lesson2.title);

  const lesson3 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Business Model Design: The Lean Canvas Approach',
      order: 3,
      durationMinutes: 300,
      content: `<h3>Introduction</h3>
<p>A great idea without a viable business model is like a car without fuel — it might look impressive, but it is not going anywhere. The business model is the fundamental logic of how your venture creates, delivers, and captures value. It describes who your customers are, what you offer them, how you deliver it, and how you make money in the process. Yet many aspiring entrepreneurs skip the business model design phase entirely, jumping straight from idea to execution. This lesson introduces the Lean Canvas — a powerful, practical tool for designing and iterating business models.</p>
<p>The Lean Canvas was developed by Ash Maurya as an adaptation of Alexander Osterwalder's Business Model Canvas, specifically designed for startups operating under conditions of uncertainty. For African entrepreneurs navigating complex, rapidly evolving markets with limited resources, the Lean Canvas provides a structured yet flexible framework for thinking through the essential elements of a business model.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to construct a complete Lean Canvas for your business idea, identify the riskiest assumptions in your business model, design experiments to test those assumptions, understand how different business models generate revenue, and adapt your business model based on market feedback.</p>

<h3>The Nine Building Blocks of the Lean Canvas</h3>
<p><strong>1. Problem (Top Left).</strong> List the top 1-3 problems your target customers face. These should be problems you have validated through research. Each should be specific, measurable, and experienced by a clearly defined customer segment.</p>
<p><strong>2. Customer Segments (Top Right).</strong> Define who your early adopters are — the specific group who experience the problem most acutely and are most likely to try your solution first. Be specific: not "small businesses" but "market vendors selling fresh produce with daily inventory of $50-200."</p>
<p><strong>3. Unique Value Proposition (Center).</strong> The single, clear, compelling message that states why you are different and worth buying. It should be understandable in 5 seconds or less. The format: "For [target customer] who [has the problem], [product] is a [category] that [benefit]. Unlike [alternative], we [differentiator]."</p>
<p><strong>4. Solution (Center Left).</strong> List the top 3 features that deliver your unique value proposition. Keep this simple — focus on the minimum set of capabilities needed to deliver the core value.</p>
<p><strong>5. Channels (Center Right).</strong> How will you reach your customers? In Africa, channels might include mobile apps, USSD codes, WhatsApp, social media, field agents, market associations, and partnerships with existing businesses.</p>
<p><strong>6. Revenue Streams (Bottom Right).</strong> How will you make money? Common models include transaction fees, subscription fees, advertising, commissions, licensing, and freemium. The key question: will customers pay for this?</p>
<p><strong>7. Cost Structure (Bottom Left).</strong> What are your major costs? Technology development, customer acquisition, operations, and people are typically the primary costs.</p>
<p><strong>8. Key Metrics (Bottom Center).</strong> What numbers tell you how your business is performing? Use the AARRR framework: Acquisition, Activation, Retention, Revenue, Referral. Pick 3-5 metrics that matter most at your current stage.</p>
<p><strong>9. Unfair Advantage (Bottom Center).</strong> What do you have that cannot be easily copied or bought? For African entrepreneurs, unfair advantages often include deep community relationships, cultural understanding, local market knowledge, and existing distribution networks.</p>

<h3>Identifying Riskiest Assumptions</h3>
<p>Every business model is built on assumptions. Prioritize assumptions using two dimensions: how uncertain are you, and how critical is this assumption to your business model? Assumptions that score high on both should be tested first.</p>

<h3>Revenue Models in the African Context</h3>
<p><strong>Transaction fees</strong> are the most common revenue model for African fintech companies. <strong>Subscription models</strong> are growing but face challenges where income is irregular. <strong>Freemium models</strong> can drive rapid user acquisition but require careful conversion design. <strong>Commission models</strong> are common in marketplace businesses.</p>

<h3>Case Study: The Lean Canvas of Safaricom M-Pesa</h3>
<p>Problem: Kenyans needed to send money to family in rural areas but traditional methods were slow, expensive, and unsafe. Customer segment: Urban Kenyan workers. UVP: Send money to anyone with a phone, instantly and affordably. Revenue: Transaction fees. Unfair advantage: Safaricom's existing subscriber base and distribution network. M-Pesa now processes more transactions annually than Western Union.</p>

<h3>Key Takeaways</h3>
<p>The Lean Canvas provides a structured framework for designing business models. Its nine building blocks cover the essential elements of any business model. The most important skill is identifying and testing your riskiest assumptions. Revenue models must be adapted to local market conditions. The Lean Canvas is a living document that should evolve as you learn.</p>`
    }
  });

  console.log('Created lesson 3: ' + lesson3.title);

  const lesson4 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Building Your MVP: From Concept to First Customer',
      order: 4,
      durationMinutes: 300,
      content: `<h3>Introduction</h3>
<p>The Minimum Viable Product (MVP) is one of the most important concepts in modern entrepreneurship, yet it is also one of the most misunderstood. An MVP is not a half-built product, a prototype, or a beta version with missing features. An MVP is the simplest possible version of your product that allows you to start the learning loop with real customers — building, measuring, and learning as quickly as possible. The purpose of an MVP is not to build a perfect product but to test your most critical assumptions with the least amount of effort.</p>
<p>The concept was popularized by Eric Ries in "The Lean Startup," but the underlying principle has been used by entrepreneurs for centuries. The key insight is that you do not need to build the complete product before you can start learning from customers. In fact, building the complete product before getting customer feedback is one of the most common and costly mistakes entrepreneurs make.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to define what an MVP is and what it is not, choose the right type of MVP for your situation, design an MVP that tests your riskiest assumptions, build an MVP quickly and cost-effectively, and transition from MVP to scaled product.</p>

<h3>Types of MVPs</h3>
<p><strong>Landing Page MVP.</strong> A single web page describing your product's value proposition with a call to action. This is the fastest and cheapest way to test interest. A conversion rate above 5-10% typically indicates genuine interest.</p>
<p><strong>Concierge MVP.</strong> You manually deliver the service to a small number of customers. The customer experiences the value, but the technology does not exist yet. This tests whether customers value the outcome, not just the concept.</p>
<p><strong>Wizard of Oz MVP.</strong> Similar to concierge, but the customer believes they are interacting with an automated system. Behind the scenes, humans do all the work.</p>
<p><strong>Single-Feature MVP.</strong> You build only the one feature that delivers your core value proposition. Facebook started as a single-feature MVP — a directory of Harvard students with photos.</p>
<p><strong>Pre-Sales MVP.</strong> You sell the product before it is built. This is the strongest form of validation because customers put real money behind their interest.</p>

<h3>Designing Your MVP</h3>
<p>The key is identifying the single most important assumption and designing the simplest possible test for that assumption. Use the Build-Measure-Learn loop: build the minimum version, measure customer response, learn from data, and iterate. Each cycle should be as short as possible — ideally days or weeks.</p>

<h3>Building MVPs in the African Context</h3>
<p><strong>Infrastructure constraints</strong> mean MVPs must often work offline, via USSD, or on feature phones. <strong>Trust and cultural factors</strong> mean MVPs that leverage face-to-face interactions and partnerships with trusted institutions often have higher adoption. <strong>Leveraging existing platforms</strong> — WhatsApp, USSD, mobile money — dramatically reduces adoption friction. <strong>Cost-effective development</strong> through local developers, open-source tools, and cloud services can keep costs low.</p>

<h3>Case Study: Flutterwave's MVP Journey</h3>
<p>Flutterwave's initial product was a payments API that allowed businesses to accept payments from African customers using local payment methods. The MVP was a single API endpoint that could process card payments in Nigeria — nothing else. By focusing exclusively on this single use case, they built a product that solved a real problem. Once they achieved product-market fit for card payments, they expanded to mobile money, bank transfers, and other payment methods across 30+ African countries.</p>

<h3>Measuring MVP Success</h3>
<p>Establish clear success criteria before launching. If your MVP tested interest (landing page), the key metric is conversion rate. If it tested usage, the key metrics are activation and retention. If it tested willingness to pay (pre-sales), the key metric is paying customers. Be honest about what the data tells you.</p>

<h3>Key Takeaways</h3>
<p>An MVP is the simplest version of your product that allows you to start the learning loop. It is not a half-built product but a carefully designed experiment. The key is identifying and testing your riskiest assumption. In Africa, successful MVPs leverage existing platforms and account for infrastructure constraints. The build-measure-learn loop should be as fast as possible.</p>`
    }
  });

  console.log('Created lesson 4: ' + lesson4.title);

  const lesson5 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Financial Literacy for Entrepreneurs: Revenue, Costs & Cash Flow',
      order: 5,
      durationMinutes: 300,
      content: `<h3>Introduction</h3>
<p>Money is the lifeblood of any business, yet financial literacy remains one of the most significant gaps for entrepreneurs across Africa. The African Development Bank estimates that over 70% of small businesses in Africa fail within their first five years, and poor financial management is consistently among the top three reasons for failure. Understanding revenue, costs, cash flow, pricing, and financial planning is not optional for entrepreneurs — it is as essential as understanding your customer or your market.</p>
<p>This lesson provides the financial foundation every entrepreneur needs. Whether you are running a small market stall, launching a tech startup, or building a manufacturing operation, the financial principles are the same. The numbers may differ, but the logic of revenue, costs, margins, and cash flow applies universally.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to distinguish between revenue, profit, and cash flow, read and create basic financial statements, understand and calculate gross margin, net margin, and break-even point, apply pricing strategies appropriate for your business, and create a simple financial plan with realistic projections.</p>

<h3>Revenue: Understanding How Money Comes In</h3>
<p>Revenue is the total amount of money your business receives from selling goods or services. Understanding revenue requires understanding several sub-concepts. <strong>Revenue recognition</strong> — when do you count revenue? For most businesses, revenue is recognized when the service is delivered or the product transferred, not when the customer pays. <strong>Revenue streams</strong> — most businesses have multiple sources. <strong>Recurring vs. one-time revenue</strong> — recurring revenue (subscriptions) is more valuable because it provides predictability.</p>

<h3>Costs: Understanding How Money Goes Out</h3>
<p>Costs are categorized as fixed or variable. <strong>Fixed costs</strong> remain the same regardless of sales — rent, salaries, insurance. <strong>Variable costs</strong> change in proportion to sales — raw materials, shipping, transaction fees. Understanding <strong>unit economics</strong> is essential: Cost of Goods Sold (COGS), Customer Acquisition Cost (CAC), and Customer Lifetime Value (CLV). The fundamental rule: CLV must be greater than CAC, ideally at least 3x.</p>

<h3>Profit vs. Cash Flow: The Critical Distinction</h3>
<p>This is perhaps the most important concept for entrepreneurs. <strong>Profit</strong> is the difference between revenue and costs. <strong>Cash flow</strong> is the actual movement of money. A business can be profitable on paper but run out of cash — and running out of cash means the business dies. Consider this: you sell a product for $10,000 that costs $6,000 to produce (profit of $4,000), but the customer pays in 90 days. During those 90 days, you must pay expenses. If you don't have cash reserves, the business can fail despite the profitable sale. Cash flow timing is the primary cause of business failure in Africa.</p>

<h3>Pricing Strategies</h3>
<p>Pricing is one of the most important decisions entrepreneurs make. <strong>Cost-plus pricing</strong> — calculating costs and adding a margin — is simplest but does not account for customer value. <strong>Value-based pricing</strong> — setting prices based on value received — is more sophisticated and often more profitable. <strong>Competitive pricing</strong> — based on competitor charges — is common but risky. In Africa, pricing must account for the informal economy and varying income levels. Test different price points with real customers.</p>

<h3>Financial Statements</h3>
<p>The <strong>Income Statement</strong> shows revenue, costs, and profit over a period. The <strong>Cash Flow Statement</strong> shows how cash moved in and out. The <strong>Balance Sheet</strong> shows assets, liabilities, and equity at a point in time. You need to understand these well enough to make informed decisions about pricing, spending, and growth.</p>

<h3>Case Study: Financial Management at Jumia</h3>
<p>Jumia's financial journey illustrates the importance of understanding unit economics. When Jumia launched in Nigeria in 2012, it invested heavily in customer acquisition and logistics, generating significant losses. The leadership team carefully tracked unit economics — the cost of acquiring each customer, revenue per customer, and the trajectory toward profitability. As the company scaled, it achieved operating leverage: revenue grew faster than costs. The key lesson: understanding unit economics from the beginning allows informed decisions about growth vs. efficiency.</p>

<h3>Key Takeaways</h3>
<p>Financial literacy is as essential as customer understanding. Revenue, costs, and cash flow are the three pillars of business finance. Profit and cash flow are different — a profitable business can fail if it runs out of cash. Unit economics (CLV > CAC) determine long-term viability. Pricing should be based on value, costs, and market testing. Financial statements are the language of business — every entrepreneur must understand them.</p>`
    }
  });

  console.log('Created lesson 5: ' + lesson5.title);

  const lesson6 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Funding Your Startup: Bootstrapping, Grants, Angels & VCs in Africa',
      order: 6,
      durationMinutes: 300,
      content: `<h3>Introduction</h3>
<p>Funding is often the most discussed and least understood aspect of entrepreneurship. Popular media creates the impression that raising venture capital is the default path to building a successful startup, but the reality is far more nuanced. The vast majority of successful businesses are bootstrapped — built using personal savings, revenue from customers, and creative resource management. Understanding the full spectrum of funding options is a critical entrepreneurial skill.</p>
<p>Africa's funding landscape has evolved dramatically. Total venture capital investment in African startups grew from $1 billion in 2019 to over $5 billion in 2022, though it declined in 2023. Despite this growth, funding remains concentrated in a few markets (Nigeria, Kenya, South Africa, Egypt) and a few sectors (fintech, logistics, healthtech).</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to evaluate the pros and cons of different funding sources, determine which option is appropriate for your stage, prepare a compelling pitch, understand startup valuation basics, and develop a funding strategy.</p>

<h3>Bootstrapping: Building with Your Own Resources</h3>
<p>Bootstrapping means building your business using personal savings, revenue from early customers, and creative resource management. Advantages: maintain full ownership, no investor accountability, forced to build a sustainable model. Disadvantages: growth limited by internal resources, concentrated personal financial risk. For most first-time entrepreneurs, bootstrapping is the recommended starting point.</p>

<h3>Grants and Non-Dilutive Funding</h3>
<p>Grants are funds that do not require repayment or equity. Key sources include the Tony Elumelu Foundation ($5,000 seed capital plus mentorship), Google for Startups Accelerator Africa, the Mastercard Foundation, and various national innovation funds. Grants are best used for specific projects or early-stage development — not as ongoing business funding.</p>

<h3>Angel Investors</h3>
<p>Angel investors are wealthy individuals who invest personal money in early-stage startups in exchange for equity. They typically invest $10,000 to $500,000 and often provide mentorship. Advantages: access to capital without institutional requirements, personal guidance, flexible terms. Disadvantages: limited capital, potential misalignment, time-consuming to find the right angel.</p>

<h3>Venture Capital</h3>
<p>VC firms invest institutional money in startups with high growth potential. African VC firms include TLcom Capital, Partech Africa, and Norrsken22. VC is appropriate for businesses with potential for $100M+ in annual revenue. Advantages: significant capital, strategic guidance, network effects. Disadvantages: significant equity dilution, pressure to grow rapidly, loss of decision-making autonomy.</p>

<h3>Understanding Startup Valuation</h3>
<p>Valuation determines how much equity you give up. If your company is valued at $1 million and you raise $200,000, you give up approximately 17%. At $5 million valuation, the same $200,000 costs only about 4%. Understanding valuation is essential for negotiating fair deals.</p>

<h3>Case Study: Flutterwave's Funding Journey</h3>
<p>Flutterwave raised $1.7 million seed round in 2017 from Y Combinator, then over $300 million total, reaching a $3 billion valuation. The founders were strategic about when and from whom they raised money, ensuring each round served a specific purpose. The lesson: funding is a tool, not a goal — raise money when you need it, from investors who understand your market.</p>

<h3>Key Takeaways</h3>
<p>Funding is a tool, not a goal. Most successful businesses are built without VC. Bootstrapping forces discipline. Grants provide non-dilutive funding but are competitive. Angel investors provide early-stage capital plus mentorship. VC is appropriate for very large scale potential but with significant trade-offs. The best funding strategy aligns capital sources with your business model, stage, and goals.</p>`
    }
  });

  console.log('Created lesson 6: ' + lesson6.title);

  const lesson7 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Legal Foundations: Registering Your Business & Protecting IP',
      order: 7,
      durationMinutes: 300,
      content: `<h3>Introduction</h3>
<p>The legal framework of your business is like the foundation of a building — invisible when everything is going well, but catastrophic when it is weak or absent. Yet legal considerations are among the most neglected aspects of entrepreneurship in Africa. Many entrepreneurs operate without formal registration, without proper contracts, and without protecting their intellectual property. Understanding the legal foundations of business is not about hiring expensive lawyers — it is about knowing enough to make informed decisions and protect your venture.</p>
<p>Africa's legal landscape varies enormously across 54 countries. Business registration in Rwanda takes less than 24 hours online; in some countries, it can take months. This lesson provides a general framework applicable across most African markets.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to choose the appropriate legal structure, understand the registration process, protect your intellectual property, draft and understand basic business contracts, and identify common legal pitfalls.</p>

<h3>Choosing Your Legal Structure</h3>
<p><strong>Sole Proprietorship.</strong> Simplest structure — you are the business. Easy to set up, minimal paperwork, full control. However, you are personally liable for all business debts. Best for very small, low-risk businesses.</p>
<p><strong>Partnership.</strong> Two or more people share ownership. A written partnership agreement is essential, defining profit sharing, decision-making, and what happens when a partner leaves.</p>
<p><strong>Limited Liability Company (LLC).</strong> The company is a separate legal entity from its owners, protecting personal assets. Easier to raise investment. Higher administrative requirements. Recommended for most startups planning to grow or raise funding.</p>

<h3>Business Registration Process</h3>
<p>General steps: Choose and reserve your business name. Prepare founding documents. Register with the business registry (CAC in Nigeria, Registrar of Companies in Kenya, CIPC in South Africa). Obtain necessary licenses and permits. Open a business bank account. Register for applicable taxes. Many African countries have streamlined processes — Rwanda allows online registration in under 24 hours.</p>

<h3>Intellectual Property Protection</h3>
<p><strong>Trademarks</strong> protect your brand name and logo. <strong>Patents</strong> protect inventions but are complex and expensive. <strong>Copyrights</strong> protect original creative works including software code — protection is automatic in most countries. <strong>Trade secrets</strong> protect confidential business information that gives competitive advantage.</p>

<h3>Essential Contracts</h3>
<p>Every entrepreneur needs: <strong>Employment/contractor agreements</strong> defining the relationship and responsibilities. <strong>Non-disclosure agreements</strong> protecting confidential information. <strong>Co-founder agreements</strong> defining ownership and roles. <strong>Customer and supplier agreements</strong> defining terms of engagement.</p>

<h3>Key Takeaways</h3>
<p>The legal structure affects liability, taxes, and ability to raise funding. For most startups, a private limited company is recommended. Business registration processes are increasingly streamlined. Intellectual property must be actively protected. Essential contracts should be in writing. Investing in legal foundations early prevents costly problems later.</p>`
    }
  });

  console.log('Created lesson 7: ' + lesson7.title);

  const lesson8 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Growth & Scaling: Customer Acquisition, Team Building & Pivoting',
      order: 8,
      durationMinutes: 300,
      content: `<h3>Introduction</h3>
<p>Growth is the stage where the entrepreneurial journey becomes truly exciting — and truly dangerous. After validating your idea, building an MVP, and generating initial traction, the challenge shifts to acquiring customers at scale, building a team that can execute, and growing the business sustainably. Yet this is also the stage where many startups fail. Rapid growth without the right systems, team, and processes can be as deadly as no growth at all.</p>
<p>This lesson covers three critical dimensions: customer acquisition, team building, and pivoting — knowing when and how to change direction.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to design a customer acquisition strategy, understand sustainable scaling principles, build and manage a growing team, recognize when and how to pivot, and avoid common pitfalls of rapid growth.</p>

<h3>Customer Acquisition</h3>
<p>The fundamental equation: acquire customers for less than the revenue they generate (CAC < CLV). <strong>Word of mouth and referrals</strong> are often the most powerful channels in Africa, where trust is critical. Design your product to be worth talking about. <strong>Digital marketing</strong> — social media, SEO, content marketing, paid advertising — is increasingly important. <strong>Community building</strong> creates organic growth. <strong>Partnerships</strong> with established businesses can dramatically accelerate acquisition. <strong>Content and thought leadership</strong> positions your brand as a trusted authority.</p>

<h3>Scaling: Growing Without Breaking</h3>
<p>Scaling is different from growth — it means adding revenue while maintaining or improving efficiency. <strong>Systems and processes</strong> allow the business to operate without the founder's direct involvement. <strong>Technology leverage</strong> — automation, scalable infrastructure, data analytics — enables serving more customers without proportionally increasing costs. <strong>Financial discipline</strong> — growing revenue faster than costs, maintaining positive unit economics.</p>

<h3>Team Building: Building the Organization</h3>
<p><strong>Hiring the right people.</strong> In early stages, hire for adaptability, learning ability, and cultural fit rather than specific skills. Skills can be taught; attitude cannot. <strong>Delegation and empowerment.</strong> The ability to delegate is essential for scaling. Create clear roles and give team members authority and resources to succeed. <strong>Culture as a scaling tool.</strong> A strong culture maintains consistency and quality as you grow. <strong>Leadership development.</strong> Invest in developing leadership skills throughout the team.</p>

<h3>Pivoting: Knowing When and How to Change Direction</h3>
<p>A pivot is a fundamental change in strategy based on validated learning. Pivoting is not failure — it is evidence-based adaptation. Instagram started as a location-based check-in app. YouTube started as a video dating site. Jumia pivoted from daily deals to a full e-commerce marketplace.</p>
<p><strong>Signs it may be time to pivot:</strong> Customer acquisition costs are too high. Customer retention is poor. Unit economics don't work at scale. Market conditions have changed. You've learned something through experiments that contradicts your assumptions.</p>
<p><strong>Types of pivots:</strong> Customer segment pivot, customer need pivot, platform pivot, business model pivot, technology pivot.</p>

<h3>Case Study: Jumia's Growth and Pivots</h3>
<p>Jumia started as a daily deals site in Nigeria in 2012 before pivoting to a full e-commerce marketplace. The pivot required building logistics infrastructure, payment systems, and seller tools from scratch. The company grew across 11 African countries, facing enormous challenges: logistics costs in markets with poor infrastructure, payment fraud, and varying regulations. Jumia's 2019 IPO on the NYSE — the first African tech company to achieve this — demonstrated that African startups can scale to global significance.</p>

<h3>Key Takeaways</h3>
<p>Growth is about acquiring customers; scaling is about doing it efficiently. Customer acquisition strategies must be tailored to your market. Building systems and processes is essential for scaling beyond the founder. Team building requires hiring for attitude, delegating, and building culture. Pivoting is evidence-based adaptation. Sustainable growth requires balancing speed with financial discipline.</p>`
    }
  });

  console.log('Created lesson 8: ' + lesson8.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // QUIZZES — 8 lessons × 10 questions each (8 MC + 2 OPEN)
  // ═══════════════════════════════════════════════════════════════════════════

  // ── QUIZ 1: The Entrepreneurial Mindset ──
  const quiz1 = await prisma.quiz.create({ data: { lessonId: lesson1.id, title: lesson1.title } });

  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'What is the primary difference between entrepreneurship and self-employment?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Entrepreneurs work longer hours'},{id:'b',text:'Entrepreneurs build systems and organizations that can operate independently'},{id:'c',text:'Self-employed people earn more money'},{id:'d',text:'Entrepreneurs need a university degree'}]),
    correctOption: 'b', explanation: 'Entrepreneurship involves building an organization with systems and processes that create leverage and scale, while self-employment typically involves the individual providing services directly.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'What was the primary observation that led to the creation of M-Pesa?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Banks were charging too much for international transfers'},{id:'b',text:'Millions of Kenyans needed to send money to family in rural areas but had no convenient way'},{id:'c',text:'Mobile phone penetration was low in Kenya'},{id:'d',text:'Safaricom wanted to increase airtime sales'}]),
    correctOption: 'b', explanation: 'M-Pesa was created to address the specific problem of expensive, slow, and unsafe money transfers between urban workers and their rural families.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'According to CB Insights, what was the number one reason startups fail?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Running out of cash'},{id:'b',text:'Losing to competition'},{id:'c',text:'No market need (42%)'},{id:'d',text:'Wrong team'}]),
    correctOption: 'c', explanation: '42% of failed startups cited no market need as the primary reason for failure.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'Which is NOT listed as a core trait of successful entrepreneurs?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Opportunity recognition'},{id:'b',text:'Technical expertise in coding'},{id:'c',text:'Resilience and grit'},{id:'d',text:'Customer obsession'}]),
    correctOption: 'b', explanation: 'The lesson emphasizes traits like opportunity recognition, resilience, adaptability, and customer obsession rather than specific technical expertise.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'What percentage of Africa\'s population is under 25 years old?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'40%'},{id:'b',text:'50%'},{id:'c',text:'60%'},{id:'d',text:'75%'}]),
    correctOption: 'c', explanation: 'Over 60% of Africa\'s 1.4 billion people are under the age of 25.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'How much has the Tony Elumelu Foundation invested in African entrepreneurs?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'$10 million'},{id:'b',text:'$50 million'},{id:'c',text:'$100 million'},{id:'d',text:'$500 million'}]),
    correctOption: 'c', explanation: 'The Tony Elumelu Foundation has invested over $100 million in supporting 10,000 African entrepreneurs.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'What is the "lone wolf" myth of entrepreneurship?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'That entrepreneurs need to work alone to be successful'},{id:'b',text:'That entrepreneurs must be aggressive competitors'},{id:'c',text:'That entrepreneurs need to work in isolation'},{id:'d',text:'That entrepreneurship is a solo endeavor without team collaboration'}]),
    correctOption: 'd', explanation: 'The lone wolf myth suggests entrepreneurship is a solo endeavor, but successful entrepreneurship is fundamentally a team sport.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'What was the valuation of Flutterwave?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'$500 million'},{id:'b',text:'$1 billion'},{id:'c',text:'$3 billion'},{id:'d',text:'$10 billion'}]),
    correctOption: 'c', explanation: 'Flutterwave was valued at over $3 billion, making it one of Africa\'s most valuable fintech companies.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'Complete a self-assessment of your entrepreneurial mindset. Rate yourself on the seven core traits and create a 30-day action plan for your weakest trait.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should rate all seven traits with specific personal examples. Should identify the biggest gap and provide a concrete, measurable 30-day action plan with specific activities and success criteria.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'Explain why "if you build it, they will come" is a dangerous myth. What should entrepreneurs do instead?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain that building a product is only the beginning — marketing, sales, customer service, and distribution are equally important. Should discuss understanding distribution channels and being as passionate about reaching customers as building the product.' }});

  console.log('Created quiz 1 with 10 questions');

  // ── QUIZ 2: Idea Validation ──
  const quiz2 = await prisma.quiz.create({ data: { lessonId: lesson2.id, title: lesson2.title } });

  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'What percentage of failed startups cited no market need as the primary reason?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'25%'},{id:'b',text:'35%'},{id:'c',text:'42%'},{id:'d',text:'55%'}]),
    correctOption: 'c', explanation: '42% of failed startups cited no market need as the primary reason.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'What are the three components of a problem hypothesis?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Product, price, place'},{id:'b',text:'Who has the problem, what the problem is, how painful it is'},{id:'c',text:'Market size, growth rate, competition'},{id:'d',text:'Revenue, costs, profits'}]),
    correctOption: 'b', explanation: 'A problem hypothesis has three components: who has the problem, what exactly is the problem, and how painful is it.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'What is the recommended minimum number of customer discovery interviews?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'5'},{id:'b',text:'10'},{id:'c',text:'30'},{id:'d',text:'100'}]),
    correctOption: 'c', explanation: 'The lesson recommends at least 30 customer discovery interviews before drawing conclusions.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'What is a red flag during customer discovery interviews?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Customers describe the problem in detail'},{id:'b',text:'Everyone loves your idea but nobody follows up to try a prototype'},{id:'c',text:'Customers have tried multiple solutions before'},{id:'d',text:'Customers describe their current behavior'}]),
    correctOption: 'b', explanation: 'If people say they love your idea but don\'t follow up to try a prototype, their words aren\'t aligned with their actions.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'What should you ask about BEFORE asking about your solution in a survey?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'How much they would pay'},{id:'b',text:'What features they want'},{id:'c',text:'Their current behavior and how they solve the problem now'},{id:'d',text:'Whether they would recommend your product'}]),
    correctOption: 'c', explanation: 'Surveys should ask about current behavior before asking about your solution.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'How much did Twiga Foods reduce costs for market vendors?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'10-15%'},{id:'b',text:'20-25%'},{id:'c',text:'30-40%'},{id:'d',text:'50-60%'}]),
    correctOption: 'c', explanation: 'Twiga Foods reduced costs by 30-40% by connecting vendors directly with farmers.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'What makes a problem worth solving?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'It affects many people'},{id:'b',text:'It is frequent, painful, and urgent'},{id:'c',text:'It has no existing solutions'},{id:'d',text:'It can be solved with technology'}]),
    correctOption: 'b', explanation: 'A problem is worth solving if it is frequent, painful, and urgent.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'What are the three types of competitors to analyze?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Big, medium, and small'},{id:'b',text:'Direct, indirect, and replacement'},{id:'c',text:'Local, national, and international'},{id:'d',text:'Online, offline, and hybrid'}]),
    correctOption: 'b', explanation: 'Direct competitors (same solution), indirect competitors (different solution, same problem), and replacement competitors (current ways customers solve the problem).', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'Design a validation framework for an agritech platform connecting farmers with buyers. Include problem hypothesis, validation methods, and success criteria.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include specific problem hypothesis, at least three validation methods, specific success criteria, and a clear decision framework (proceed, pivot, or abandon).' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'Explain why "there is nobody doing this" can be as dangerous as "the market is crowded."', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain: no competition may indicate no demand. Crowded market indicates proven demand but requires differentiation. Should discuss how to investigate both scenarios.' }});

  console.log('Created quiz 2 with 10 questions');

  // ── QUIZ 3: Business Model Design ──
  const quiz3 = await prisma.quiz.create({ data: { lessonId: lesson3.id, title: lesson3.title } });

  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'Who developed the Lean Canvas?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Peter Drucker'},{id:'b',text:'Alexander Osterwalder'},{id:'c',text:'Ash Maurya'},{id:'d',text:'Steve Blank'}]),
    correctOption: 'c', explanation: 'Ash Maurya developed the Lean Canvas as an adaptation of the Business Model Canvas for startups.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'Which Lean Canvas block is hardest to fill but most important?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Problem'},{id:'b',text:'Solution'},{id:'c',text:'Revenue Streams'},{id:'d',text:'Unfair Advantage'}]),
    correctOption: 'd', explanation: 'The Unfair Advantage block is hardest to fill because it requires something that cannot be easily copied.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'What does AARRR stand for?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'A financial management framework'},{id:'b',text:'Acquisition, Activation, Retention, Revenue, Referral'},{id:'c',text:'A marketing strategy'},{id:'d',text:'An accounting method'}]),
    correctOption: 'b', explanation: 'AARRR is the key metrics framework: Acquisition, Activation, Retention, Revenue, Referral.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'What is the fundamental rule for unit economics?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Revenue must exceed costs'},{id:'b',text:'CLV must be greater than CAC'},{id:'c',text:'Profit margin must be above 50%'},{id:'d',text:'Monthly recurring revenue must grow'}]),
    correctOption: 'b', explanation: 'Customer Lifetime Value must exceed Customer Acquisition Cost for sustainability.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'What is M-Pesa\'s unique value proposition?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Send money instantly and affordably to anyone with a phone'},{id:'b',text:'The cheapest mobile money service in Africa'},{id:'c',text:'The most secure payment platform'},{id:'d',text:'The largest agent network in Kenya'}]),
    correctOption: 'a', explanation: 'M-Pesa\'s UVP is sending money to anyone with a phone, instantly and affordably.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'What is the most common revenue model for African fintech?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Advertising only'},{id:'b',text:'Transaction fees'},{id:'c',text:'Subscription fees only'},{id:'d',text:'Product sales'}]),
    correctOption: 'b', explanation: 'Transaction fees are the most common revenue model for African fintech companies.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'What should you do before filling in the Lean Canvas?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Write a business plan'},{id:'b',text:'Validate assumptions through customer research'},{id:'c',text:'Raise funding'},{id:'d',text:'Build the product'}]),
    correctOption: 'b', explanation: 'The Lean Canvas should be filled based on validated assumptions from customer research.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'How should you prioritize assumptions for testing?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Test the easiest first'},{id:'b',text:'Test those most uncertain AND most critical'},{id:'c',text:'Test all simultaneously'},{id:'d',text:'Test in canvas order'}]),
    correctOption: 'b', explanation: 'Prioritize assumptions that are both most uncertain and most critical to the business model.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'Create a complete Lean Canvas for a food delivery startup targeting university students in Lagos.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include all nine blocks with specific, Lagos-appropriate details: specific problem, customer segment, clear UVP, realistic solution, appropriate channels, viable revenue model, realistic costs, relevant metrics, and genuine unfair advantage.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'Explain why pricing based on competitor charges is not always best. What should entrepreneurs consider instead?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain: competitor pricing may not reflect value, may not account for cost structure. Should discuss value-based pricing, cost-plus pricing, and testing different price points with real customers.' }});

  console.log('Created quiz 3 with 10 questions');

  // ── QUIZ 4: Building Your MVP ──
  const quiz4 = await prisma.quiz.create({ data: { lessonId: lesson4.id, title: lesson4.title } });

  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'What is the primary purpose of an MVP?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'To build the complete product'},{id:'b',text:'To test critical assumptions with real customers with minimum effort'},{id:'c',text:'To raise investment from investors'},{id:'d',text:'To impress early adopters'}]),
    correctOption: 'b', explanation: 'An MVP tests your most critical assumptions with real customers using the least amount of effort.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'Which MVP type involves humans doing the work behind the scenes while the customer believes it is automated?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Landing Page MVP'},{id:'b',text:'Concierge MVP'},{id:'c',text:'Wizard of Oz MVP'},{id:'d',text:'Pre-Sales MVP'}]),
    correctOption: 'c', explanation: 'A Wizard of Oz MVP simulates the automated experience while humans do all the work behind the scenes.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'What conversion rate for a landing page MVP suggests genuine interest?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Above 1%'},{id:'b',text:'Above 5-10%'},{id:'c',text:'Above 25%'},{id:'d',text:'Above 50%'}]),
    correctOption: 'b', explanation: 'A conversion rate above 5-10% typically indicates genuine interest.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'What should your MVP focus on building?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'All features customers might want'},{id:'b',text:'The single feature that tests your riskiest assumption'},{id:'c',text:'The most technically impressive features'},{id:'d',text:'Features that competitors offer'}]),
    correctOption: 'b', explanation: 'Your MVP should focus on the single feature that tests your most critical and uncertain assumption.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'What is the Build-Measure-Learn loop?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'A project management methodology'},{id:'b',text:'An iterative cycle of building, measuring customer response, and learning'},{id:'c',text:'A software development framework'},{id:'d',text:'A fundraising strategy'}]),
    correctOption: 'b', explanation: 'The Build-Measure-Learn loop is the iterative process of building, measuring, and learning.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'What was Flutterwave\'s initial MVP?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'A full payment platform with 10+ methods'},{id:'b',text:'A single API endpoint for card payments in Nigeria'},{id:'c',text:'A mobile payment app'},{id:'d',text:'A complete e-commerce payment solution'}]),
    correctOption: 'b', explanation: 'Flutterwave started with a single API endpoint for card payments in Nigeria — nothing else.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'What is a key challenge for building MVPs in Africa?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Too many developers available'},{id:'b',text:'Infrastructure constraints like unreliable internet'},{id:'c',text:'Customers are too willing to try new products'},{id:'d',text:'Too much venture capital available'}]),
    correctOption: 'b', explanation: 'Infrastructure constraints — unreliable internet, limited smartphone penetration — are key challenges.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'How long should an MVP development cycle ideally take?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'6-12 months'},{id:'b',text:'3-6 months'},{id:'c',text:'Days to weeks'},{id:'d',text:'1-2 years'}]),
    correctOption: 'c', explanation: 'Each build-measure-learn cycle should be as short as possible — ideally days or weeks.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'Design an MVP for a boda boda ride-hailing service in Kampala. Specify the MVP type, core feature, success metrics, and 4-week timeline.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should specify appropriate MVP type, single core feature, realistic success metrics, and detailed timeline accounting for Kampala-specific context (boda boda culture, mobile money, feature phones).' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'Explain why building a complete product before customer feedback is costly. What is the alternative?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain that building the complete product assumes you know what customers want. The alternative is the MVP approach: build minimum, test with real customers, and iterate based on validated learning.' }});

  console.log('Created quiz 4 with 10 questions');

  // ── QUIZ 5: Financial Literacy ──
  const quiz5 = await prisma.quiz.create({ data: { lessonId: lesson5.id, title: lesson5.title } });

  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'What is the difference between profit and cash flow?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'They are the same thing'},{id:'b',text:'Profit is revenue minus costs; cash flow is actual money movement'},{id:'c',text:'Profit is more important'},{id:'d',text:'Cash flow only matters for large businesses'}]),
    correctOption: 'b', explanation: 'Profit is the accounting difference; cash flow is the actual timing of money movement. A profitable business can fail if it runs out of cash.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'What is the fundamental rule for unit economics?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Revenue must be above $1M'},{id:'b',text:'CLV must be greater than CAC, ideally 3x'},{id:'c',text:'Profit margin above 50%'},{id:'d',text:'Monthly costs below revenue'}]),
    correctOption: 'b', explanation: 'CLV must exceed CAC, ideally by a factor of 3 or more.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'What is the primary cause of business failure in Africa?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Lack of customers'},{id:'b',text:'Poor financial management'},{id:'c',text:'Too much competition'},{id:'d',text:'Government regulation'}]),
    correctOption: 'b', explanation: 'Poor financial management is consistently among the top three reasons for business failure.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'What type of revenue is more valuable to a business?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'One-time revenue from product sales'},{id:'b',text:'Recurring revenue from subscriptions'},{id:'c',text:'Revenue from a single large customer'},{id:'d',text:'Revenue from government contracts'}]),
    correctOption: 'b', explanation: 'Recurring revenue provides predictability and reduces the need for constant customer acquisition.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'What is Cost of Goods Sold (COGS)?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Total monthly expenses'},{id:'b',text:'The direct costs of producing one unit'},{id:'c',text:'The cost of office space'},{id:'d',text:'Employee salaries'}]),
    correctOption: 'b', explanation: 'COGS represents the direct costs of producing one unit of your product.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'What are the three fundamental financial statements?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Bank statement, credit card statement, tax return'},{id:'b',text:'Income statement, cash flow statement, balance sheet'},{id:'c',text:'Sales report, expense report, payroll report'},{id:'d',text:'Budget plan, investment plan, retirement plan'}]),
    correctOption: 'b', explanation: 'The three fundamental statements are the Income Statement, Cash Flow Statement, and Balance Sheet.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'What is break-even analysis?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Calculating maximum price'},{id:'b',text:'Determining when revenue covers all costs'},{id:'c',text:'Estimating total market size'},{id:'d',text:'Calculating total investment needed'}]),
    correctOption: 'b', explanation: 'Break-even analysis determines when revenue equals all costs.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'What is the Cash Conversion Cycle?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Converting products to cash through sales'},{id:'b',text:'The time gap between paying for inputs and receiving payment'},{id:'c',text:'Converting cash to investments'},{id:'d',text:'Exchanging currencies'}]),
    correctOption: 'b', explanation: 'The Cash Conversion Cycle measures the time between paying for inputs and receiving payment.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'Create a 12-month cash flow projection for a small restaurant in Nairobi with realistic assumptions.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include realistic monthly revenue projections, fixed and variable costs, startup costs, and clear identification of break-even month. Should demonstrate understanding of cash flow timing.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'Explain why profitable businesses fail due to cash flow problems. Provide an example and three prevention strategies.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain profit is accounting, cash flow is reality. Should provide specific example and strategies: upfront payment, early payment discounts, cash reserves, invoice financing, and negotiating supplier terms.' }});

  console.log('Created quiz 5 with 10 questions');

  // ── QUIZ 6: Funding Your Startup ──
  const quiz6 = await prisma.quiz.create({ data: { lessonId: lesson6.id, title: lesson6.title } });

  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'How much VC was invested in African startups at its peak?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'$1 billion'},{id:'b',text:'$3 billion'},{id:'c',text:'$5 billion'},{id:'d',text:'$10 billion'}]),
    correctOption: 'c', explanation: 'Total VC investment reached over $5 billion in 2022.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'What is the primary advantage of bootstrapping?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Access to large capital'},{id:'b',text:'Maintaining full ownership and control'},{id:'c',text:'Having mentors'},{id:'d',text:'Hiring quickly'}]),
    correctOption: 'b', explanation: 'Bootstrapping allows full ownership and control.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'What does non-dilutive funding mean?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Funding that does not require repayment'},{id:'b',text:'Funding that does not require giving up equity'},{id:'c',text:'Funding from non-profits only'},{id:'d',text:'Funding that is not taxed'}]),
    correctOption: 'b', explanation: 'Non-dilutive funding means you do not give up ownership — grants are the most common form.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'What is the typical angel investor range in Africa?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'$1,000 to $10,000'},{id:'b',text:'$10,000 to $500,000'},{id:'c',text:'$500,000 to $5 million'},{id:'d',text:'$5 million to $50 million'}]),
    correctOption: 'b', explanation: 'Angel investors in Africa typically invest $10,000 to $500,000.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'At what revenue potential is VC funding appropriate?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Any business'},{id:'b',text:'$100M+ annual revenue potential'},{id:'c',text:'Already profitable'},{id:'d',text:'10+ employees'}]),
    correctOption: 'b', explanation: 'VC is appropriate for businesses with potential for $100M+ in annual revenue.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'What is a key disadvantage of raising VC?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Must pay it back with interest'},{id:'b',text:'Significant equity dilution and growth pressure'},{id:'c',text:'No mentorship'},{id:'d',text:'Cannot hire employees'}]),
    correctOption: 'b', explanation: 'VC comes with equity dilution and pressure to grow rapidly.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'If valued at $2M and raising $500K, what percentage do you give up?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'5%'},{id:'b',text:'10%'},{id:'c',text:'20%'},{id:'d',text:'33%'}]),
    correctOption: 'c', explanation: '$500K / ($2M + $500K) = 20%.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'What should you do before accepting money from family/friends?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Nothing — they are family'},{id:'b',text:'Document the investment, agree on terms, communicate regularly'},{id:'c',text:'Ask them to sign away rights'},{id:'d',text:'Promise a return'}]),
    correctOption: 'b', explanation: 'Even with family, document the investment, agree on terms, and communicate regularly.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'Develop a funding strategy for an agritech startup in its first 18 months.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include pre-seed sources (personal savings, grants), seed sources (angels, accelerators), use of funds, specific milestones, and clear timeline.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'Explain why many African entrepreneurs struggle to access VC and what alternatives exist.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should discuss VC concentration, bias toward certain models. Should provide alternatives: bootstrapping, revenue-based financing, grants, DFIs, crowdfunding, microfinance, and partnerships.' }});

  console.log('Created quiz 6 with 10 questions');

  // ── QUIZ 7: Legal Foundations ──
  const quiz7 = await prisma.quiz.create({ data: { lessonId: lesson7.id, title: lesson7.title } });

  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'Which structure provides the best balance for most startups?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Sole proprietorship'},{id:'b',text:'Partnership'},{id:'c',text:'Private limited company (LLC)'},{id:'d',text:'Non-profit'}]),
    correctOption: 'c', explanation: 'A private limited company provides personal asset protection, investment ability, and growth flexibility.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'What is the key disadvantage of a sole proprietorship?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Too much paperwork'},{id:'b',text:'Personal liability for business debts'},{id:'c',text:'Cannot hire employees'},{id:'d',text:'Must register with government'}]),
    correctOption: 'b', explanation: 'You are personally liable for all business debts — personal assets can be seized.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'Which IP protection is automatic and does not require registration?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Trademark'},{id:'b',text:'Patent'},{id:'c',text:'Copyright'},{id:'d',text:'Trade secret'}]),
    correctOption: 'c', explanation: 'Copyright protection is automatic in most countries upon creation of the work.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'In how many hours can you register a business in Rwanda?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'1 hour'},{id:'b',text:'24 hours'},{id:'c',text:'1 week'},{id:'d',text:'1 month'}]),
    correctOption: 'b', explanation: 'Rwanda allows online business registration in under 24 hours.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'What is the most important contract for co-founders?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'NDA'},{id:'b',text:'Co-founder agreement defining ownership, roles, and decision-making'},{id:'c',text:'Customer agreement'},{id:'d',text:'Supplier agreement'}]),
    correctOption: 'b', explanation: 'A co-founder agreement defining ownership, roles, and what happens when someone leaves is essential.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'What is the purpose of an NDA?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Register your business name'},{id:'b',text:'Protect confidential information shared with others'},{id:'c',text:'File for bankruptcy'},{id:'d',text:'Register for taxes'}]),
    correctOption: 'b', explanation: 'NDAs protect confidential business information by legally preventing unauthorized sharing.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'What is best for protecting a software algorithm?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Patent'},{id:'b',text:'Trademark'},{id:'c',text:'Trade secret with NDAs'},{id:'d',text:'Copyright'}]),
    correctOption: 'c', explanation: 'For algorithms, trade secrets with confidentiality measures are often more practical than patents in Africa.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'What is the biggest risk of not registering your business?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Cannot hire employees'},{id:'b',text:'Cannot access formal financing and have no legal protection'},{id:'c',text:'Must pay more taxes'},{id:'d',text:'Cannot use social media'}]),
    correctOption: 'b', explanation: 'Without registration, you cannot access formal financing, have no legal protection, and face personal liability.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'Create a legal readiness checklist for a new tech startup. Include at least 8 specific items.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include: legal structure choice, business registration, licenses/permits, IP protection, contracts (employment, customer, supplier, NDA), tax registration, insurance, and legal advisor relationship.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'Explain why investing in legal foundations early is better than dealing with legal problems later.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should discuss: prevention vs. cure, cost of legal problems (lawsuits, lost IP, regulatory fines), investor requirements, customer trust, and the compounding cost of fixing legal issues after they arise.' }});

  console.log('Created quiz 7 with 10 questions');

  // ── QUIZ 8: Growth & Scaling ──
  const quiz8 = await prisma.quiz.create({ data: { lessonId: lesson8.id, title: lesson8.title } });

  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'What is the fundamental equation for customer acquisition?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Revenue must exceed profit'},{id:'b',text:'CAC must be less than CLV'},{id:'c',text:'Growth must exceed costs'},{id:'d',text:'Customers must exceed competitors'}]),
    correctOption: 'b', explanation: 'You must acquire customers for less than the revenue they generate over their lifetime.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'What is the difference between growth and scaling?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'They are the same thing'},{id:'b',text:'Growth adds customers; scaling adds customers while maintaining or improving efficiency'},{id:'c',text:'Growth is faster than scaling'},{id:'d',text:'Scaling is only for large companies'}]),
    correctOption: 'b', explanation: 'Growth is adding customers and revenue; scaling is adding them while maintaining or improving efficiency and unit economics.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'Why is word of mouth powerful in Africa?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Because advertising is banned'},{id:'b',text:'Because trust is a critical factor in purchasing decisions'},{id:'c',text:'Because internet access is limited'},{id:'d',text:'Because there are no other channels'}]),
    correctOption: 'b', explanation: 'In Africa, trust is critical in purchasing decisions, making word of mouth the most powerful acquisition channel.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'What is the foundation of scaling?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Hiring more salespeople'},{id:'b',text:'Building systems and processes that allow the business to operate independently'},{id:'c',text:'Spending more on marketing'},{id:'d',text:'Opening more offices'}]),
    correctOption: 'b', explanation: 'Systems and processes allow the business to operate without the founder\'s direct involvement in every decision.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'What should you hire for in the early stages?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Specific technical skills only'},{id:'b',text:'Adaptability, learning ability, and cultural fit'},{id:'c',text:'The cheapest labor available'},{id:'d',text:'People with the most experience'}]),
    correctOption: 'b', explanation: 'In early stages, hire for attitude and adaptability. Skills can be taught; character cannot.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'What is a pivot?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Giving up on the business'},{id:'b',text:'A fundamental change in strategy based on validated learning'},{id:'c',text:'Changing the company name'},{id:'d',text:'Firing the team'}]),
    correctOption: 'b', explanation: 'A pivot is a fundamental change in strategy based on validated learning — it is evidence-based adaptation, not failure.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'What might indicate it is time to pivot?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'The product has too many features'},{id:'b',text:'Customer acquisition costs are too high and retention is poor despite optimization'},{id:'c',text:'The founder is tired'},{id:'d',text:'Competitors have raised funding'}]),
    correctOption: 'b', explanation: 'Signs include: high CAC that doesn\'t improve, poor retention, non-viable unit economics, and validated learning contradicting assumptions.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'What was Jumia\'s original business model before pivoting?', type: 'MC',
    options: JSON.stringify([{id:'a',text:'Ride-hailing service'},{id:'b',text:'Groupon-style daily deals site'},{id:'c',text:'Social media platform'},{id:'d',text:'Mobile money service'}]),
    correctOption: 'b', explanation: 'Jumia started as a daily deals site before pivoting to a full e-commerce marketplace based on customer behavior data.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'Design a 12-month growth strategy for a hypothetical agritech startup. Include acquisition channels, cost targets, team plan, and financial projections.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include: prioritized acquisition channels with timeline, CAC targets, team hiring plan, systems to build, revenue/cost projections at 3/6/12 months, and pivot triggers.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'Explain why culture is a scaling tool. How can entrepreneurs build a strong culture as they grow?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain: culture maintains consistency and quality as you grow. Team members make decisions aligned with values without supervision. Should discuss defining culture deliberately, communicating it constantly, and hiring/firing based on cultural alignment.' }});

  console.log('Created quiz 8 with 10 questions');

  // ═══════════════════════════════════════════════════════════════════════════
  // FINAL EXAM — 20 MC questions, 45 minutes, 50% passing
  // ═══════════════════════════════════════════════════════════════════════════

  const exam = await prisma.finalExam.create({ data: {
    courseId: course.id,
    title: 'Entrepreneurship & Startup Fundamentals — Final Examination',
    description: 'Complete this proctored exam to earn your certificate. You must score at least 50% to pass.',
    durationMin: 45,
    passingScore: 50,
  }});

  const finalMC = [
    { q: 'What is the primary difference between entrepreneurship and self-employment?', opts: [{id:'a',text:'Entrepreneurs work longer hours'},{id:'b',text:'Entrepreneurs build scalable systems and organizations'},{id:'c',text:'Self-employed people earn more'},{id:'d',text:'Entrepreneurs need a degree'}], ans: 'b' },
    { q: 'What percentage of failed startups cite no market need as the primary reason for failure?', opts: [{id:'a',text:'25%'},{id:'b',text:'35%'},{id:'c',text:'42%'},{id:'d',text:'55%'}], ans: 'c' },
    { q: 'What is the primary purpose of an MVP?', opts: [{id:'a',text:'Build the complete product'},{id:'b',text:'Test critical assumptions with real customers using minimum effort'},{id:'c',text:'Raise investment'},{id:'d',text:'Impress early adopters'}], ans: 'b' },
    { q: 'What is the fundamental rule for unit economics?', opts: [{id:'a',text:'Revenue must exceed costs'},{id:'b',text:'CLV must be greater than CAC'},{id:'c',text:'Profit margin above 50%'},{id:'d',text:'Monthly revenue must grow'}], ans: 'b' },
    { q: 'What is the difference between profit and cash flow?', opts: [{id:'a',text:'They are the same thing'},{id:'b',text:'Profit is accounting; cash flow is actual money movement'},{id:'c',text:'Profit is more important'},{id:'d',text:'Cash flow only matters for large businesses'}], ans: 'b' },
    { q: 'Who developed the Lean Canvas?', opts: [{id:'a',text:'Peter Drucker'},{id:'b',text:'Alexander Osterwalder'},{id:'c',text:'Ash Maurya'},{id:'d',text:'Steve Blank'}], ans: 'c' },
    { q: 'Which MVP type involves humans doing work behind the scenes while customers believe it is automated?', opts: [{id:'a',text:'Landing Page MVP'},{id:'b',text:'Concierge MVP'},{id:'c',text:'Wizard of Oz MVP'},{id:'d',text:'Pre-Sales MVP'}], ans: 'c' },
    { q: 'What does non-dilutive funding mean?', opts: [{id:'a',text:'No repayment required'},{id:'b',text:'No equity given up'},{id:'c',text:'From non-profits only'},{id:'d',text:'Not taxed'}], ans: 'b' },
    { q: 'What is the typical angel investor range in Africa?', opts: [{id:'a',text:'$1,000 to $10,000'},{id:'b',text:'$10,000 to $500,000'},{id:'c',text:'$500,000 to $5 million'},{id:'d',text:'$5 million to $50 million'}], ans: 'b' },
    { q: 'Which business structure protects personal assets from business debts?', opts: [{id:'a',text:'Sole proprietorship'},{id:'b',text:'Partnership'},{id:'c',text:'Private limited company'},{id:'d',text:'Informal business'}], ans: 'c' },
    { q: 'What is the key disadvantage of a sole proprietorship?', opts: [{id:'a',text:'Too much paperwork'},{id:'b',text:'Personal liability for business debts'},{id:'c',text:'Cannot hire employees'},{id:'d',text:'Must register with government'}], ans: 'b' },
    { q: 'What is the difference between growth and scaling?', opts: [{id:'a',text:'They are the same'},{id:'b',text:'Growth adds customers; scaling adds customers while maintaining efficiency'},{id:'c',text:'Growth is faster'},{id:'d',text:'Scaling is only for large companies'}], ans: 'b' },
    { q: 'What is a pivot?', opts: [{id:'a',text:'Giving up on the business'},{id:'b',text:'A fundamental change in strategy based on validated learning'},{id:'c',text:'Changing the company name'},{id:'d',text:'Firing the team'}], ans: 'b' },
    { q: 'What are the three components of a problem hypothesis?', opts: [{id:'a',text:'Product, price, place'},{id:'b',text:'Who has the problem, what the problem is, how painful it is'},{id:'c',text:'Market size, growth, competition'},{id:'d',text:'Revenue, costs, profits'}], ans: 'b' },
    { q: 'What type of revenue is more valuable to a business?', opts: [{id:'a',text:'One-time revenue'},{id:'b',text:'Recurring revenue from subscriptions'},{id:'c',text:'Revenue from a single customer'},{id:'d',text:'Government contracts'}], ans: 'b' },
    { q: 'How much has the Tony Elumelu Foundation invested in African entrepreneurs?', opts: [{id:'a',text:'$10 million'},{id:'b',text:'$50 million'},{id:'c',text:'$100 million'},{id:'d',text:'$500 million'}], ans: 'c' },
    { q: 'What conversion rate for a landing page MVP suggests genuine interest?', opts: [{id:'a',text:'Above 1%'},{id:'b',text:'Above 5-10%'},{id:'c',text:'Above 25%'},{id:'d',text:'Above 50%'}], ans: 'b' },
    { q: 'What is the foundation of scaling?', opts: [{id:'a',text:'Hiring more salespeople'},{id:'b',text:'Building systems and processes for independent operation'},{id:'c',text:'Spending more on marketing'},{id:'d',text:'Opening more offices'}], ans: 'b' },
    { q: 'What should you hire for in the early stages?', opts: [{id:'a',text:'Technical skills only'},{id:'b',text:'Adaptability, learning ability, and cultural fit'},{id:'c',text:'The cheapest labor'},{id:'d',text:'Most experience'}], ans: 'b' },
    { q: 'What percentage of Africa\'s population is under 25?', opts: [{id:'a',text:'40%'},{id:'b',text:'50%'},{id:'c',text:'60%'},{id:'d',text:'75%'}], ans: 'c' },
  ];

  for (let i = 0; i < finalMC.length; i++) {
    const mq = finalMC[i];
    await prisma.finalExamQuestion.create({ data: {
      examId: exam.id, question: mq.q, type: 'MC',
      options: JSON.stringify(mq.opts), correctOption: mq.ans, order: i + 1
    }});
  }

  console.log('Created final exam with 20 MC questions');
  console.log('Done! Entrepreneurship & Startup Fundamentals course seeded successfully.');
}

main().catch(console.error).finally(() => prisma.$disconnect());
