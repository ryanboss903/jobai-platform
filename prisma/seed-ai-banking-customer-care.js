const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Creating AI for Customer Care in Banking course...');

  // Clean up any existing version
  const existing = await prisma.course.findUnique({ where: { slug: 'ai-banking-customer-care' } });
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
      slug: 'ai-banking-customer-care',
      title: 'AI for Customer Care in Banking',
      provider: 'Job AI Technologies',
      category: 'AILiteracy',
      durationHours: 72,
      certificateType: 'Free Certificate',
      level: 'Beginner to Intermediate',
      description: 'Master AI-powered customer service in the banking sector. Learn chatbot deployment, sentiment analysis, fraud detection, regulatory compliance, and personalized banking experiences through hands-on practical exercises.',
      published: true,
    }
  });

  console.log('Course created: ' + course.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // LESSON 1: Introduction to AI in Banking Customer Service
  // ═══════════════════════════════════════════════════════════════════════════

  const lesson1 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Introduction to AI in Banking Customer Service',
      order: 1,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Artificial Intelligence is fundamentally transforming how banks interact with their customers. What was once a purely human-driven, branch-based service model has evolved into a sophisticated, technology-enabled ecosystem where AI handles everything from answering basic account inquiries to detecting fraudulent transactions in real time. For customer care professionals in the banking sector, understanding AI is no longer optional — it is a core competency that determines career relevance and professional growth. The global banking industry is projected to spend over 44 billion dollars annually on AI by 2030, with customer service representing one of the largest areas of investment. This means that every bank customer care officer, every support staff member, and every fintech customer service team will interact with AI systems daily, whether directly or indirectly.</p>
<p>The transformation is particularly significant in Africa, where banks are rapidly adopting AI to serve increasingly digital customer bases. Banks like KCB in Kenya, First Bank of Nigeria, Standard Bank in South Africa, and Equity Bank in Kenya have all deployed AI-powered customer service tools that handle millions of interactions monthly. These range from simple chatbots that answer frequently asked questions to sophisticated systems that predict customer needs before the customer even makes contact. Understanding how these systems work, their capabilities, and their limitations is essential for anyone working in banking customer service today.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to define Artificial Intelligence and its core subfields relevant to customer service, explain the historical evolution of AI in banking, identify the key drivers pushing banks toward AI adoption, distinguish between different types of AI systems used in customer care, and articulate the opportunities and challenges of AI implementation in African banking contexts.</p>

<h3>What Is Artificial Intelligence?</h3>
<p>At its most fundamental level, Artificial Intelligence refers to computer systems designed to perform tasks that typically require human intelligence. These tasks include understanding natural language, recognizing patterns, making decisions, solving problems, and learning from experience. AI is not a single technology but rather a broad field encompassing several interconnected disciplines.</p>
<p><strong>Machine Learning (ML)</strong> is a subset of AI that enables systems to learn and improve from data without being explicitly programmed for every scenario. In banking customer service, machine learning algorithms analyze thousands of customer interactions to identify patterns — for example, learning that customers who call about "unauthorized transactions" are typically experiencing fraud and should be immediately connected to the fraud department. A machine learning system improves over time: the more data it processes, the more accurate its predictions and responses become.</p>
<p><strong>Natural Language Processing (NLP)</strong> is the branch of AI that enables computers to understand, interpret, and generate human language. This is the technology behind chatbots and virtual assistants. When a customer types "I need to check my account balance," NLP systems parse this sentence, understand the intent (account inquiry), extract the entity (balance check), and formulate an appropriate response. NLP encompasses several capabilities: intent recognition (understanding what the customer wants), entity extraction (identifying specific details like account numbers or amounts), sentiment analysis (detecting whether the customer is happy, frustrated, or angry), and language generation (producing natural-sounding responses).</p>
<p><strong>Computer Vision</strong> enables AI systems to interpret visual information. In banking, this technology powers document verification (scanning and validating identity documents), check deposit via mobile apps (photographing a check for digital processing), and facial recognition for biometric authentication. When you deposit a check by taking a photo with your banking app, computer vision technology analyzes the image, extracts the relevant information, validates the check details, and processes the deposit.</p>
<p><strong>Robotic Process Automation (RPA)</strong> involves software robots that automate repetitive, rule-based tasks. In customer service, RPA handles back-office operations like updating customer records, processing form submissions, generating account statements, and transferring data between systems. When a customer calls to update their address, an RPA bot can automatically update the information across all relevant systems — core banking, CRM, correspondence management — in seconds rather than the minutes or hours it would take a human agent.</p>

<h3>The Evolution of AI in Banking</h3>
<p>The relationship between AI and banking has evolved through several distinct phases. The first phase, from the 1980s to early 2000s, involved rule-based expert systems — pre-programmed decision trees that could answer specific questions or perform specific tasks. These systems were rigid and could only handle scenarios their creators had anticipated. An early example is the telephone banking IVR (Interactive Voice Response) system that asks callers to "press 1 for account balance, press 2 for recent transactions." These systems were efficient but offered no understanding of context or nuance.</p>
<p>The second phase, from the 2000s to 2015, brought machine learning into banking. Banks began analyzing customer data to predict behavior, detect fraud, and personalize services. Credit scoring models became more sophisticated, analyzing hundreds of variables to assess creditworthiness. Customer segmentation moved from simple demographic categories to complex behavioral profiles. However, customer-facing AI remained limited, with most AI applications operating behind the scenes.</p>
<p>The third phase, from 2016 to the present, has been characterized by conversational AI, deep learning, and real-time personalization. The release of GPT models and other large language models revolutionized how banks interact with customers. Chatbots evolved from rigid, script-based systems to conversational agents capable of understanding complex queries, maintaining context across multi-turn conversations, and generating human-like responses. Banks like Absa in South Africa launched AI-powered virtual assistants capable of handling sophisticated banking inquiries in natural language.</p>
<p>The fourth phase, which we are now entering, involves autonomous AI agents capable of not just answering questions but taking actions — processing transactions, resolving complaints, approving routine requests, and proactively reaching out to customers with relevant information. This phase represents a fundamental shift from AI as a tool to AI as a team member, and it is reshaping the roles and responsibilities of human customer service agents.</p>

<h3>Key Drivers of AI Adoption in Banking Customer Service</h3>
<p>Several forces are accelerating AI adoption in banking customer service. <strong>Customer expectations</strong> have fundamentally shifted. Today's banking customers, especially younger demographics, expect instant, 24/7 service across multiple channels. They compare their banking experience not just to other banks but to the best digital experiences they have — from Amazon to Uber to Netflix. A customer who can track a food delivery in real time expects similar transparency and speed for their banking transactions.</p>
<p><strong>Cost pressure</strong> is a powerful driver. The average cost of a human-handled customer service interaction in banking ranges from 5 to 12 dollars, depending on the channel and complexity. An AI-handled interaction costs between 0.50 and 2 dollars. For a bank handling millions of customer inquiries annually, the cost savings from AI adoption are substantial. Standard Chartered Bank reported saving over 100 million dollars annually after implementing AI-powered customer service across its African operations.</p>
<p><strong>Volume and scale</strong> present challenges that only AI can address. African banking is growing rapidly — Nigeria alone added over 30 million new bank accounts between 2020 and 2023. This surge in customers generates enormous volumes of inquiries, complaints, and service requests. No bank can hire enough human agents to handle this volume while maintaining quality and response time. AI provides the scalability needed to serve growing customer bases without proportional increases in headcount.</p>
<p><strong>Competitive pressure</strong> from fintech companies is forcing traditional banks to innovate. Digital-first companies like Monzo, Revolut, and African fintechs like TymeBank and FairMoney are building customer service experiences around AI from the ground up, offering instant responses and seamless digital experiences. Traditional banks must adopt AI to remain competitive or risk losing customers to more agile competitors.</p>

<h3>Types of AI Systems in Banking Customer Service</h3>
<p>AI systems in banking customer service can be categorized by their level of autonomy and sophistication. <strong>AI-assisted systems</strong> support human agents by providing relevant information, suggesting responses, or automatically populating customer data. The human agent remains in full control of the interaction. An example is an AI system that automatically displays a customer's recent transactions, account balance, and previous complaints on the agent's screen when a call comes in, saving the agent time on information gathering.</p>
<p><strong>AI-augmented systems</strong> handle routine interactions autonomously while escalating complex cases to human agents. These systems can answer common questions like account balance inquiries, transaction history requests, and branch location information. They also make decisions within predefined parameters — for example, approving a small overdraft or waiving a minor fee based on the customer's history. When a query exceeds the AI's capabilities, it seamlessly transfers the customer to a human agent along with the full conversation context.</p>
<p><strong>AI-autonomous systems</strong> are the most advanced, capable of handling complex, multi-step processes entirely without human intervention. These systems can process a loan application by verifying documents, checking credit scores, assessing risk, and making a lending decision — all in real time. While these systems handle high-volume, standardized processes, human agents manage exceptions and complex cases requiring judgment, empathy, or negotiation.</p>

<h3>Case Study: KCB Kenya AI Transformation</h3>
<p>KCB Group, one of East Africa's largest banks, launched KCB Self-Service Portal powered by an AI chatbot in 2019. The system was designed to handle the bank's highest-volume customer inquiries — balance checks, mini-statements, fund transfers, and bill payments. Within its first year, the chatbot handled over 2 million interactions, resolving 78% of queries without human intervention. Customer satisfaction scores for the digital channel increased by 34%, and average response time dropped from 4.5 minutes (phone) to under 15 seconds (chatbot). The bank reported annual cost savings of approximately 3.2 million dollars in customer service operations. Critically, the human agents who were previously handling routine queries were redeployed to higher-value roles — relationship management, complex complaint resolution, and proactive financial advisory — resulting in higher job satisfaction and career development opportunities for staff.</p>

<h3>Practical Exercise: AI Readiness Assessment</h3>
<p>Conduct an AI readiness assessment for a banking customer service department. Using the framework below, evaluate the current state and identify opportunities for AI implementation: (1) Map the top 10 customer inquiry types and their current handling process (human, IVR, email, chat). (2) For each inquiry type, estimate the volume, average handling time, and cost per interaction. (3) Categorize each inquiry type as routine (suitable for AI automation), complex (requiring human judgment), or hybrid (AI-assisted human handling). (4) Calculate the potential cost savings and response time improvements from AI implementation. (5) Identify the data requirements for each AI application. Document your findings in a structured report with recommendations for phased AI implementation.</p>

<h3>Key Takeaways</h3>
<p>AI is not replacing human customer service agents — it is augmenting their capabilities and reshaping their roles. The most successful banking customer service operations combine AI efficiency with human empathy and judgment. Understanding AI fundamentals — machine learning, NLP, computer vision, and RPA — is essential for every banking customer care professional. The African banking sector is rapidly adopting AI, creating both opportunities and demands for skilled professionals who can work alongside AI systems.</p>`
    }
  });

  console.log('Created lesson 1: ' + lesson1.title);

  const lesson2 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Understanding Banking Customer Journeys',
      order: 2,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>A customer journey in banking encompasses every touchpoint, interaction, and experience a customer has with their bank — from the moment they first consider opening an account to the day they close it. Understanding these journeys is fundamental to implementing effective AI solutions because AI must be deployed at the right moments, addressing the right pain points, to deliver meaningful value. A customer journey map visualizes the complete sequence of steps a customer takes, the emotions they experience at each stage, the channels they use, and the friction points that cause frustration or abandonment. For banking customer care professionals, mastering journey mapping is the bridge between understanding customer needs and deploying technology that actually solves problems.</p>
<p>The banking customer journey is uniquely complex compared to other industries because financial services involve high stakes (people's money), strong emotions (anxiety about financial security), strict regulations (compliance requirements), and long-term relationships (banking relationships often span decades). A single customer might interact with their bank through a mobile app, an ATM, a branch visit, a phone call, an email, a social media message, and a chatbot in the same week. Each interaction generates data, creates expectations, and shapes the customer's overall perception of the bank. AI systems that understand this complexity can deliver seamless, personalized experiences. Those that do not risk creating fragmented, frustrating experiences that drive customers away.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to map a complete banking customer journey across all channels and touchpoints, identify the key decision points and friction moments in banking journeys, understand how different customer segments experience journeys differently, analyze how AI can enhance each stage of the journey, and apply journey mapping techniques to identify AI implementation opportunities.</p>

<h3>The Seven Stages of the Banking Customer Journey</h3>
<p><strong>Stage 1: Awareness and Consideration.</strong> The customer becomes aware they need a banking product or service and begins researching options. This might involve searching online for "best savings accounts in Nigeria," asking friends for recommendations, comparing interest rates on bank websites, or visiting social media for reviews. At this stage, the customer is forming initial impressions. AI can enhance this stage through personalized marketing that targets potential customers based on their financial behavior and needs, chatbots on bank websites that answer pre-sales questions 24/7, and social media monitoring that identifies potential customers expressing banking needs. For example, an AI system monitoring social media might identify a tweet saying "looking for a bank with good mobile banking" and trigger a personalized response from the bank's social media team.</p>
<p><strong>Stage 2: Onboarding and Account Opening.</strong> The customer decides to become a customer and begins the account opening process. This stage is critical — research shows that 40% of customers who begin an account opening process abandon it before completion, often due to excessive documentation requirements, complicated forms, or slow verification processes. AI can dramatically improve onboarding through automated document verification (using computer vision to validate identity documents in seconds), AI-powered KYC processes that verify customer identities against government databases in real time, pre-filled application forms that use data from previously submitted documents, and chatbot-guided onboarding that walks customers through each step. Banks that have implemented AI-powered onboarding report 60-70% reductions in abandonment rates and 80% faster account opening times.</p>
<p><strong>Stage 3: First Transaction and Early Engagement.</strong> The customer makes their first transactions and begins forming opinions about the bank's service quality. This early experience disproportionately influences long-term loyalty. AI can enhance early engagement through personalized welcome messages that explain relevant features, guided tutorials for first-time mobile banking users, proactive alerts about fees and how to avoid them, and smart recommendations based on the customer's stated financial goals.</p>
<p><strong>Stage 4: Regular Usage and Routine Banking.</strong> The customer settles into regular banking patterns — making payments, receiving salary deposits, checking balances, and using various banking services. This is where AI delivers its greatest value through everyday interactions. AI-powered chatbots handle routine inquiries like balance checks and transaction history requests, predictive analytics identify opportunities to offer relevant products, fraud detection systems monitor transactions in real time to protect customer accounts, and personalized insights help customers manage their finances better.</p>
<p><strong>Stage 5: Problem Resolution.</strong> The customer encounters an issue — a failed transaction, an unauthorized charge, a technical problem with the app, or a billing dispute. This stage is the most critical for customer retention because how a problem is resolved determines whether the customer stays or leaves. Research by Harvard Business Review found that customers who had a problem resolved quickly and satisfactorily were more loyal than customers who never had a problem at all — a phenomenon known as the service recovery paradox. AI can accelerate problem resolution through intelligent triage that routes issues to the right department, automated resolution of common issues, sentiment analysis that identifies frustrated customers and prioritizes them for human agent attention, and AI-powered root cause analysis that identifies systemic issues before they affect large numbers of customers.</p>
<p><strong>Stage 6: Deepening the Relationship.</strong> The customer begins using more banking products — perhaps taking a loan, opening a savings account, or subscribing to insurance. AI enables predictive cross-selling by analyzing customer behavior to identify products they are likely to need, personalized financial advice based on the customer's spending patterns and financial goals, and timing optimization — identifying the optimal moment to offer a product.</p>
<p><strong>Stage 7: Renewal, Advocacy, or Attrition.</strong> The customer decides whether to continue the relationship, recommend the bank to others, or leave. Customer churn — the rate at which customers leave — is one of the most important metrics in banking. Acquiring a new customer costs five to seven times more than retaining an existing one. AI can reduce churn through predictive models that identify customers at risk of leaving, proactive retention interventions, and sentiment analysis of customer feedback to identify and address issues before they drive attrition.</p>

<h3>Customer Journey Mapping for AI Implementation</h3>
<p>Journey mapping is the process of creating a visual representation of the customer's experience across all touchpoints. A well-constructed journey map includes the customer's actions (what they do), thoughts (what they are thinking), emotions (how they feel), pain points (what frustrates them), and opportunities (where AI can add value). To create a journey map for AI implementation, follow these steps: First, define the customer persona — who is the customer, what are their goals, what is their comfort level with technology? Second, list every touchpoint the customer encounters. Third, document the customer's experience at each touchpoint — what goes well, what causes friction, what emotions arise? Fourth, identify data sources available at each touchpoint. Fifth, brainstorm AI solutions for each pain point. Sixth, prioritize opportunities based on impact and feasibility.</p>
<p>A practical journey map for a typical Kenyan banking customer might reveal: The customer checks their balance via USSD code 3 times per week, visits an ATM once per week, calls the customer care line once per month, visits a branch once per quarter, and uses the mobile app daily. Each of these touchpoints represents an AI opportunity — from AI-powered USSD menus that understand natural language to AI analysis of call recordings for quality assurance.</p>

<h3>Case Study: Standard Bank South Africa Journey Transformation</h3>
<p>Standard Bank South Africa undertook a comprehensive customer journey redesign in 2020, mapping over 200 individual journeys across its retail banking segment. The bank identified that the top five customer pain points were: slow account opening (average 7 days), difficulty reaching the right department (average 3 transfers per call), delayed fraud response (average 48 hours for investigation), unclear fee explanations (78% of customers didn't understand their fee structure), and poor mobile app performance during peak hours. Using AI, the bank addressed each pain point: AI-powered KYC reduced account opening from 7 days to 15 minutes, intelligent call routing reduced transfers from 3 to 0.5 per call, real-time fraud detection reduced investigation time from 48 hours to 4 hours, AI-explained fee summaries personalized to each customer's usage, and predictive scaling ensured app performance during peak periods. Within 18 months, customer satisfaction increased by 41%, churn decreased by 23%, and customer service costs decreased by 30%.</p>

<h3>Practical Exercise: Journey Map Development</h3>
<p>Select a specific banking customer journey — for example, "a customer reporting a lost card and requesting a replacement." Create a detailed journey map that includes: (1) Every touchpoint from the moment the customer realizes the card is lost to the moment they receive and activate the replacement. (2) The customer's emotions at each stage. (3) The channels used. (4) The current handling process at each stage. (5) Specific AI opportunities at each stage. (6) Key metrics that would indicate success. Present your journey map as a visual diagram with annotations for AI opportunities.</p>

<h3>Key Takeaways</h3>
<p>The banking customer journey is complex, spanning multiple channels and emotional states over long timeframes. Understanding each stage — from awareness through advocacy — is essential for identifying where AI can add the most value. Journey mapping is a powerful tool that transforms abstract customer needs into concrete AI implementation opportunities. The most successful AI implementations in banking address specific pain points at specific journey stages, rather than deploying AI broadly without clear purpose.</p>`
    }
  });

  console.log('Created lesson 2: ' + lesson2.title);

  const lesson3 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'AI-Powered Chatbots for Banking Support',
      order: 3,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>AI-powered chatbots have become the frontline of banking customer service, handling millions of interactions daily across the globe. A banking chatbot is a software application that uses artificial intelligence — specifically natural language processing and machine learning — to simulate human-like conversations with customers through text or voice interfaces. Unlike traditional rule-based chatbots that follow rigid scripts, AI-powered chatbots understand context, maintain conversation history, handle ambiguity, and learn from interactions to improve over time. For banking customer care professionals, understanding how these systems work is essential because you will either be building, managing, or collaborating with chatbots throughout your career.</p>
<p>The banking chatbot market is projected to reach 7.5 billion dollars globally by 2030, with Africa representing one of the fastest-growing regions for adoption. Banks across the continent have deployed chatbots on multiple channels — WhatsApp, Facebook Messenger, bank apps, USSD, and web chat — recognizing that customers prefer to communicate through the channels they already use. The most effective banking chatbots are not standalone systems but integrated components of a multi-channel customer service strategy that seamlessly hand off complex queries to human agents while handling routine inquiries with speed and accuracy.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain how AI chatbots work including NLP and intent recognition, distinguish between rule-based and AI-powered chatbots, design effective banking chatbot conversation flows, understand chatbot integration with banking systems and data sources, evaluate chatbot performance metrics and optimization strategies, and identify best practices for human-AI handoff in banking support.</p>

<h3>How AI Chatbots Work</h3>
<p>At the core of every AI chatbot is a pipeline of technologies working together to understand and respond to customer messages. The process begins with <strong>intent recognition</strong> — the system analyzes the customer's message to determine what they want to accomplish. When a customer types "I want to transfer 5,000 naira to my friend," the NLP engine identifies the intent as "fund_transfer" and extracts the entities: amount (5,000), currency (naira), and the implied need for recipient details.</p>
<p>The second stage is <strong>dialogue management</strong>, which maintains the context of the conversation and determines the next action. If the customer has not specified a recipient, the dialogue manager prompts for that information. If the customer said "transfer money like last time," the system accesses previous transaction data to identify the likely recipient. Dialogue management handles multi-turn conversations where information is gathered across several exchanges, disambiguates unclear requests, manages conversation state, and handles interruptions and topic changes gracefully.</p>
<p>The third stage is <strong>response generation</strong>, which produces the chatbot's reply. Early chatbots used template-based responses — pre-written messages that were selected based on the identified intent. Modern chatbots use large language models to generate natural, contextually appropriate responses. However, in banking, response generation must be carefully controlled to ensure accuracy, compliance, and brand consistency. Most banking chatbots use a hybrid approach: LLM-generated responses constrained by banking-specific guardrails that prevent hallucinations, unauthorized disclosures, and non-compliant statements.</p>
<p>The fourth stage is <strong>action execution</strong>, where the chatbot performs the requested action by connecting to banking systems. When a customer asks to check their balance, the chatbot makes an API call to the core banking system, retrieves the balance, and presents it securely. This integration layer is critical — a chatbot that can only answer questions but cannot perform actions provides limited value.</p>

<h3>Rule-Based vs. AI-Powered Chatbots</h3>
<p>Rule-based chatbots follow pre-defined conversation flows — essentially decision trees rendered as chat interfaces. They work well for highly structured interactions with limited variation. They are predictable, easy to test, and guarantee consistent responses. However, they break down when customers use unexpected language, ask follow-up questions, or deviate from the expected flow.</p>
<p>AI-powered chatbots use machine learning and NLP to understand natural language, handle variation, and adapt to different conversation styles. They can understand "I lost my card" and "somebody stole my debit card" as expressing the same intent. They handle follow-up questions within context, understand misspellings and colloquial language, and improve over time. The tradeoff is that AI chatbots can sometimes produce unexpected responses, require more training data, and need ongoing monitoring.</p>
<p>The most effective banking chatbots combine both approaches — using AI for understanding and rule-based logic for action execution.</p>

<h3>Designing Banking Chatbot Conversation Flows</h3>
<p>Effective banking chatbot design begins with understanding the most common customer needs. Analysis of millions of banking customer interactions typically reveals that 80% of inquiries fall into just 10 categories: account balance, recent transactions, fund transfers, bill payments, card management (block/unblock, PIN reset), loan inquiries, branch/ATM locations, fee inquiries, complaint filing, and general product information. Designing conversation flows for these top 10 use cases will cover the vast majority of customer interactions.</p>
<p>For each use case, design the conversation flow with these principles: First, <strong>minimize steps</strong> — every additional message reduces completion rates. Second, <strong>provide clear options</strong> — present numbered options rather than open-ended questions. Third, <strong>handle errors gracefully</strong> — apologize and offer alternatives. Fourth, <strong>offer human handoff</strong> — at any point, the customer should be able to request a human agent. Fifth, <strong>maintain context during handoff</strong> — pass the full conversation history to the agent.</p>

<h3>Chatbot Integration with Banking Systems</h3>
<p>A banking chatbot is only as useful as its connections to banking systems. Critical integrations include the core banking system, the payment system, the card management system, the CRM system, the fraud detection system, and the knowledge base. Each integration must be secure, with appropriate authentication, authorization, and audit logging. Customer data accessed by the chatbot must be encrypted in transit and at rest.</p>

<h3>Case Study: Absa Africa Virtual Assistant</h3>
<p>Absa Bank Africa deployed an AI-powered virtual assistant named "Abby" across its operations in Kenya, Tanzania, Uganda, Zambia, and Mozambique. Abby was designed to handle the bank's top 20 customer inquiry types through WhatsApp. Within six months of launch, Abby was handling over 500,000 conversations monthly with an average resolution rate of 82%. Customer satisfaction scores for the chatbot channel averaged 4.2 out of 5, compared to 3.8 for the call center. The bank reported that Abby freed up approximately 150 full-time equivalent human agents to focus on complex advisory and complaint resolution roles.</p>

<h3>Chatbot Performance Metrics</h3>
<p>Measuring chatbot performance requires tracking several key metrics. <strong>Containment rate</strong> measures the percentage of conversations handled entirely by the chatbot without human intervention. A good containment rate for banking is 70-85%. <strong>Resolution rate</strong> measures the percentage of conversations where the customer's issue was successfully resolved. <strong>Customer satisfaction (CSAT)</strong> measures how satisfied customers are with the chatbot interaction. <strong>Goal completion rate</strong> measures the percentage of conversations where the customer completed their intended action. <strong>Average handle time</strong> measures how long conversations take. <strong>Escalation rate</strong> measures how often the chatbot transfers to a human agent.</p>

<h3>Practical Exercise: Chatbot Design Workshop</h3>
<p>Design a chatbot conversation flow for a specific banking use case. Choose one: card replacement request, loan application inquiry, or dispute filing. For your chosen use case: (1) Map the ideal conversation flow. (2) Identify three error scenarios and design recovery flows for each. (3) Define the handoff criteria. (4) Specify the data the chatbot needs to access. (5) Create a test script with 5 different conversation paths. Present your design as a conversation flowchart.</p>

<h3>Key Takeaways</h3>
<p>AI chatbots are transforming banking customer service by providing instant, 24/7 support for routine inquiries while freeing human agents for complex, high-value interactions. The most effective chatbots combine AI understanding with rule-based action execution, integrate deeply with banking systems, and provide seamless handoff to human agents. Designing effective chatbot experiences requires understanding customer needs, minimizing friction, handling errors gracefully, and measuring performance continuously.</p>`
    }
  });

  console.log('Created lesson 3: ' + lesson3.title);

  const lesson4 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Natural Language Processing for Customer Queries',
      order: 4,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Natural Language Processing (NLP) is the technology that enables computers to understand, interpret, and generate human language. In banking customer service, NLP is the foundation that makes AI interactions possible — from chatbots understanding customer queries to email routing systems classifying complaints to voice assistants processing spoken requests. Without NLP, AI systems would be limited to rigid, menu-based interactions that provide little more value than a phone tree. With NLP, AI systems can understand the nuances of human communication, including sarcasm, context, implied meaning, and emotional tone, enabling genuinely intelligent customer service interactions.</p>
<p>For banking customer care professionals, understanding NLP is essential because it determines the quality of AI-assisted interactions. When NLP fails — misinterpreting a customer's intent, missing a critical detail in a complaint, or misunderstanding an accent — the customer experience suffers. Understanding NLP capabilities and limitations helps customer service professionals work effectively with AI systems, identify when AI responses need human intervention, and contribute to improving AI performance through feedback and training data.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain the core NLP components used in banking customer service, understand how intent recognition and entity extraction work in practice, recognize the challenges NLP faces in banking contexts, evaluate NLP system performance, and apply NLP concepts to improve customer query handling.</p>

<h3>Core NLP Components in Banking</h3>
<p><strong>Tokenization</strong> is the first step — breaking the customer's message into individual words or subwords. "I want to transfer 5000 naira to John" becomes ["I", "want", "to", "transfer", "5000", "naira", "to", "John"]. This seemingly simple step is more complex than it appears because banking involves numbers, currencies, account numbers, dates, and multilingual expressions.</p>
<p><strong>Part-of-speech tagging</strong> identifies the grammatical role of each word. In "I need to check my balance," "check" is identified as the verb (the action), "balance" as the noun (the object), and "my" as a possessive pronoun.</p>
<p><strong>Named entity recognition (NER)</strong> identifies and categorizes specific entities — names, dates, monetary amounts, account numbers, product names, and locations. In "transfer 5000 naira to John's account ending in 1234," NER extracts: amount (5000 naira), recipient (John), account identifier (1234).</p>
<p><strong>Intent classification</strong> determines what the customer wants to accomplish. Banking intents include check_balance, transfer_funds, pay_bill, report_fraud, block_card, request_statement, inquire_loan, file_complaint, and dozens more. Modern intent classification uses deep learning models trained on thousands of examples of each intent, enabling them to correctly classify even ambiguous or unusual phrasings.</p>
<p><strong>Sentiment analysis</strong> detects the emotional tone of the customer's message — positive, negative, or neutral, and increasingly, specific emotions like anger, frustration, satisfaction, or urgency. In banking, sentiment analysis is critical for prioritization: a customer expressing anger about an unauthorized transaction should be routed to a senior agent immediately.</p>
<p><strong>Context management</strong> tracks the state of the conversation across multiple exchanges. When a customer says "transfer 5000" and then "to the same person as last time," the system must know that "last time" refers to the most recent transfer recipient and look up that information.</p>

<h3>NLP Challenges in Banking Customer Service</h3>
<p><strong>Multilingual and code-switching</strong> is a major challenge in Africa, where customers frequently switch between languages within a single conversation. A customer in Kenya might type "nataka ku-check balance yangu ya M-Pesa" (mixing Swahili and English). NLP systems must handle code-switching gracefully.</p>
<p><strong>Financial terminology and jargon</strong> creates ambiguity. "Interest" can refer to interest earned on savings, interest charged on loans, or general interest in a product. NLP systems must use context to disambiguate these terms.</p>
<p><strong>Dialect and accent variation</strong> affects voice-based NLP systems. English spoken in Lagos differs from English spoken in Nairobi, which differs from English spoken in Johannesburg. These variations in pronunciation, vocabulary, and grammar can confuse NLP systems.</p>
<p><strong>Security and privacy constraints</strong> limit what NLP systems can do with customer data. NLP systems must process sensitive information while complying with data protection regulations.</p>

<h3>Case Study: GTBank Nigeria Multilingual NLP</h3>
<p>Guaranty Trust Bank (GTBank) Nigeria deployed an NLP-powered customer service system that handles queries in English, Pidgin English, and Yoruba. The system was trained on 2 million historical customer interactions. The NLP system achieved 91% intent classification accuracy in standard English, 84% in Nigerian English, and 79% in Pidgin English. For code-switching queries, accuracy was 82%. After deployment, the bank reported a 45% reduction in misrouted customer queries and a 28% improvement in first-contact resolution rates.</p>

<h3>Practical Exercise: Query Classification</h3>
<p>Analyze a set of 20 real or realistic banking customer queries and classify each by intent, sentiment, and priority level. For each query, identify: (1) The primary intent. (2) The secondary intent. (3) The sentiment. (4) The priority level. (5) Any entities that need to be extracted. (6) Whether the query requires human intervention. Use queries like "my money is missing from my account," "how much is the interest rate for savings," and "I need to speak to a manager about my loan application." Document your classification system.</p>

<h3>Key Takeaways</h3>
<p>NLP is the technology that enables AI systems to understand and respond to human language in banking customer service. Core components — tokenization, entity recognition, intent classification, sentiment analysis, and context management — work together to process customer queries. Banking-specific challenges including multilingual support, financial terminology, and security constraints require specialized NLP approaches.</p>`
    }
  });

  console.log('Created lesson 4: ' + lesson4.title);

  const lesson5 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Sentiment Analysis in Customer Interactions',
      order: 5,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Sentiment analysis, also known as opinion mining, is the AI technique of identifying and categorizing the emotional tone expressed in text, speech, or other forms of communication. In banking customer service, sentiment analysis provides a crucial layer of understanding beyond what the customer is saying to how they are feeling. A customer who writes "I'm disappointed with the service" and a customer who writes "I'm absolutely furious about the unauthorized charges on my account" may both be filing a complaint, but the urgency and emotional intensity are vastly different. Sentiment analysis enables AI systems to detect these differences and respond appropriately — escalating angry customers to senior agents, calming frustrated customers with empathetic responses, and identifying satisfied customers who might be receptive to additional product offers.</p>
<p>For banking customer care professionals, sentiment analysis is a powerful tool that helps prioritize workloads, personalize responses, and identify systemic issues before they escalate. When sentiment analysis across thousands of customer interactions reveals increasing frustration about a particular product or process, it serves as an early warning system that can trigger proactive investigation and remediation.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain how sentiment analysis works in banking contexts, distinguish between different types of sentiment analysis, apply sentiment analysis to prioritize and route customer interactions, use sentiment data to identify systemic customer service issues, and develop empathetic response strategies based on detected sentiment.</p>

<h3>Types of Sentiment Analysis</h3>
<p><strong>Polarity analysis</strong> classifies text as positive, negative, or neutral. While simple, polarity analysis provides valuable high-level insight into customer satisfaction trends. Banks use polarity analysis to track overall sentiment across channels over time, identify interactions requiring immediate attention, and measure the impact of service changes.</p>
<p><strong>Emotion detection</strong> goes beyond polarity to identify specific emotions: anger, frustration, disappointment, anxiety, satisfaction, gratitude, and urgency. Each emotion requires a different response strategy. An angry customer needs immediate acknowledgment and resolution. An anxious customer needs reassurance and clear information.</p>
<p><strong>Aspect-based sentiment analysis</strong> identifies sentiment toward specific aspects of the banking experience rather than the overall message. A customer might write "The mobile app is excellent but the customer service is terrible." Aspect-based analysis correctly identifies positive sentiment toward the mobile app and negative sentiment toward customer service.</p>
<p><strong>Intensity analysis</strong> measures the strength of sentiment on a continuous scale. "I'm slightly annoyed" and "I'm absolutely furious" are both negative, but the intensity difference is significant and should trigger different response protocols.</p>

<h3>Sentiment Analysis Applications in Banking</h3>
<p><strong>Real-time interaction routing</strong> uses sentiment to direct customers to the most appropriate agent. A customer expressing high frustration should be routed to a senior agent with authority to make decisions and offer remedies.</p>
<p><strong>Proactive intervention</strong> uses sentiment trends to identify at-risk customers before they churn. If sentiment analysis shows a declining trend in a customer's interactions, the bank can proactively reach out with personalized offers or issue resolution.</p>
<p><strong>Quality assurance and agent performance</strong> uses sentiment analysis to evaluate how effectively agents handle customer emotions. By analyzing sentiment trajectories throughout conversations, banks can identify agents who excel at de-escalation.</p>
<p><strong>Product and process improvement</strong> uses aggregate sentiment data to identify systemic issues. If sentiment analysis reveals that 78% of customers express negative sentiment when discussing the loan application process, this indicates a systemic problem that needs addressing.</p>

<h3>Case Study: Equity Bank Kenya Sentiment-Driven Service</h3>
<p>Equity Bank Kenya implemented an AI-powered sentiment analysis system across all customer interaction channels in 2021. The system analyzed over 3 million monthly interactions in real time. The bank created a three-tier response protocol based on sentiment scores: green for standard handling, amber for priority handling, and red for immediate escalation. Within 12 months, the bank reported a 37% improvement in complaint resolution times, a 29% increase in customer satisfaction scores, and a 19% reduction in customer churn. The sentiment data also revealed that the top three sources of negative sentiment were ATM downtime (32%), unclear fee explanations (28%), and slow loan processing (22%).</p>

<h3>Practical Exercise: Sentiment Response Design</h3>
<p>Given 15 customer messages across different banking scenarios, design appropriate response strategies based on detected sentiment: (1) For each message, identify the polarity and the specific emotion. (2) Design a response that acknowledges the customer's emotion and addresses their concern. (3) Specify whether the interaction should be handled by AI, a junior agent, or a senior agent. (4) For high-intensity negative messages, design an escalation protocol. Include messages like: "I've been waiting for 2 weeks for my loan to be approved." "Thank you so much for resolving my issue so quickly!" "Someone accessed my account and I don't know what to do."</p>

<h3>Key Takeaways</h3>
<p>Sentiment analysis transforms raw customer communication into actionable emotional intelligence. Different types of sentiment analysis serve different purposes in banking customer service. Sentiment data enables real-time routing, proactive intervention, quality assurance, and product improvement. Understanding and responding to customer emotions with empathy and appropriate action is a skill that complements and enhances AI capabilities.</p>`
    }
  });

  console.log('Created lesson 5: ' + lesson5.title);

  const lesson6 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Fraud Detection and Prevention with AI',
      order: 6,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Fraud is one of the most significant threats facing the banking industry, costing global financial institutions over 40 billion dollars annually. In Africa, where digital banking adoption is surging and new customers are entering the formal financial system for the first time, fraud has become a particularly acute challenge. Traditional rule-based fraud detection systems are increasingly inadequate against sophisticated fraud tactics that adapt to circumvent static rules. AI-powered fraud detection represents a paradigm shift from reactive to predictive fraud prevention, analyzing patterns across millions of transactions in real time to identify suspicious activity before the fraud is completed.</p>
<p>For banking customer care professionals, understanding AI fraud detection is critical because you are often the first point of contact when fraud is suspected — customers call to report suspicious transactions, ask about account security, or need help recovering from fraud. Your ability to recognize fraud indicators, escalate appropriately, and guide customers through the resolution process directly impacts both customer safety and bank losses.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain how AI fraud detection systems work in banking, identify common types of banking fraud and their AI detection methods, understand the balance between fraud prevention and customer experience, apply fraud response protocols effectively, and recognize your role in the bank's fraud prevention ecosystem.</p>

<h3>How AI Fraud Detection Works</h3>
<p>AI fraud detection systems analyze multiple data points simultaneously to assess the risk of each transaction. At the most basic level, the system compares current transaction patterns against historical patterns for the specific customer. If a customer who typically makes transactions of 5,000-20,000 naira in Lagos suddenly initiates a 500,000 naira transfer from an IP address in Eastern Europe, the system flags this as anomalous and potentially fraudulent.</p>
<p>Machine learning models for fraud detection are trained on millions of historical transactions labeled as legitimate or fraudulent. The model learns complex patterns that distinguish legitimate from fraudulent transactions — patterns that would be impossible for humans to identify manually. These patterns include temporal patterns, geographic patterns, behavioral patterns, network patterns, and device patterns.</p>
<p><strong>Supervised learning</strong> models are trained on labeled datasets where past transactions have been classified as fraudulent or legitimate. <strong>Unsupervised learning</strong> models identify unusual patterns without labeled data, clustering transactions into groups of "normal" behavior and flagging outliers. <strong>Deep learning</strong> models can analyze extremely complex, high-dimensional data to identify subtle fraud patterns.</p>

<h3>Common Banking Fraud Types and AI Detection</h3>
<p><strong>Account takeover</strong> occurs when a fraudster gains access to a legitimate customer's account. AI detects this by analyzing login patterns — unusual devices, locations, IP addresses, and behavioral biometrics.</p>
<p><strong>Card fraud</strong> involves unauthorized use of card information. AI detection analyzes transaction velocity, merchant category, geographic spread, and transaction amounts relative to typical behavior.</p>
<p><strong>Application fraud</strong> occurs when someone opens an account using stolen or fabricated identity documents. AI detects this through document verification, cross-referencing application data, and analyzing behavioral patterns during the application process.</p>
<p><strong>Internal fraud</strong> involves bank employees using their access to commit fraud. AI detects this by monitoring employee access patterns, analyzing unusual transaction processing, and identifying statistical anomalies.</p>

<h3>Balancing Fraud Prevention and Customer Experience</h3>
<p>A critical challenge in AI fraud detection is minimizing false positives — legitimate transactions incorrectly flagged as fraudulent. Every false positive creates customer friction. Research found that 43% of consumers experienced a false positive fraud alert in the past year, and 15% abandoned their banking relationship due to excessive fraud friction. AI systems balance security and experience by using risk scoring rather than binary approve/reject decisions, with graduated responses based on risk level.</p>

<h3>Case Study: First Bank Nigeria AI Fraud Detection</h3>
<p>First Bank of Nigeria deployed an AI-powered fraud detection system across its digital banking channels in 2022. The new system analyzed 15 million monthly transactions using a combination of supervised and unsupervised machine learning models. Within six months, the system detected 42% more fraudulent transactions than the previous system while reducing false positive rates by 35%. The system prevented an estimated 12 billion naira in potential fraud losses in its first year. Customer complaints about false declined transactions decreased by 28%.</p>

<h3>Practical Exercise: Fraud Scenario Response</h3>
<p>You are a banking customer care agent. Handle the following fraud scenarios: (1) A customer calls saying they noticed a transaction of 150,000 naira they didn't authorize. Walk through the steps you would take. (2) A customer reports they received a SMS saying their account was debited 50,000 naira for a transfer they didn't make. What questions would you ask? (3) A customer is frustrated because their legitimate transaction was declined by the fraud system while traveling abroad. Document your approach for each scenario.</p>

<h3>Key Takeaways</h3>
<p>AI-powered fraud detection is essential for protecting banks and customers in the digital age. Machine learning models analyze transaction patterns, behavior, and context to identify suspicious activity in real time. The challenge lies in balancing security with customer experience. Banking customer care professionals play a critical role in fraud prevention as the human interface between the AI system and the customer.</p>`
    }
  });

  console.log('Created lesson 6: ' + lesson6.title);

  const lesson7 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'KYC and AML Compliance Automation',
      order: 7,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Know Your Customer (KYC) and Anti-Money Laundering (AML) compliance are legal requirements that every bank must fulfill. KYC regulations require banks to verify the identity of their customers, understand the nature of their activities, and assess their risk profiles. AML regulations require banks to monitor transactions for suspicious activity, report potential money laundering to authorities, and maintain detailed records. These regulations exist to prevent financial crimes including money laundering, terrorist financing, tax evasion, and fraud. However, manual compliance processes are time-consuming, expensive, and prone to human error.</p>
<p>AI is transforming KYC and AML compliance by automating time-consuming processes, improving accuracy, reducing costs, and enabling real-time monitoring. For banking customer care professionals, KYC and AML processes directly affect customers — new customers must complete KYC before accessing services, existing customers may be asked to update their documentation, and transactions may be temporarily held pending AML review.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain KYC and AML regulatory requirements in banking, describe how AI automates and improves compliance processes, understand the customer impact of KYC and AML processes, handle customer inquiries related to compliance, and recognize the balance between regulatory compliance and customer experience.</p>

<h3>AI-Powered KYC Processes</h3>
<p><strong>Automated document verification</strong> uses computer vision and AI to validate identity documents in real time. When a customer uploads a photo of their national ID, AI systems analyze the document for authenticity — checking security features, verifying it hasn't been altered, confirming it hasn't expired, and extracting key information to compare against the customer's application data.</p>
<p><strong>Biometric verification</strong> uses facial recognition, fingerprint scanning, or voice recognition to verify that the person opening the account matches the photo on their ID document. Modern biometric AI systems can perform liveness detection, ensuring the person is physically present.</p>
<p><strong>Watchlist screening</strong> automatically checks new customers against international sanctions lists, politically exposed persons (PEP) databases, and adverse media databases. This screening, which previously required manual database searches, now happens in milliseconds.</p>
<p><strong>Risk scoring</strong> uses AI to assign risk ratings to customers based on multiple factors: occupation, geographic location, transaction patterns, source of funds, and other data. Higher-risk customers receive enhanced monitoring and more frequent KYC reviews.</p>

<h3>AI-Powered AML Monitoring</h3>
<p><strong>Transaction monitoring</strong> uses AI to analyze customer transactions in real time, flagging patterns that may indicate money laundering. AI-based monitoring uses machine learning models trained on historical patterns of both legitimate and suspicious transactions, identifying subtle patterns that rule-based systems miss — like structuring, layering, and unusual transaction patterns.</p>
<p><strong>Customer behavior profiling</strong> creates dynamic profiles of each customer's normal banking behavior. When behavior deviates significantly from the profile, the system generates an alert for investigation.</p>
<p><strong>Network analysis</strong> uses graph-based AI to identify relationships between accounts, entities, and transactions, mapping the flow of funds across multiple accounts and flagging suspicious structures.</p>

<h3>Customer Experience and Compliance</h3>
<p>The challenge for customer service professionals is explaining compliance requirements to customers who may find them burdensome. Effective communication involves explaining the purpose of compliance, emphasizing that these measures are for the customer's protection, providing clear timelines for resolution, and minimizing the burden by using AI-powered self-service tools.</p>

<h3>Case Study: Stanbic IBTC Nigeria Automated KYC</h3>
<p>Stanbic IBTC Bank Nigeria deployed an AI-powered digital KYC platform in 2022. The platform combined automated document verification, biometric matching, and real-time watchlist screening. Average account opening time dropped from 3 days to under 10 minutes, KYC-related customer complaints decreased by 62%, and the bank achieved 99.7% regulatory compliance accuracy. Customer satisfaction with the onboarding process increased from 3.1 to 4.6 out of 5.</p>

<h3>Practical Exercise: KYC Inquiry Handling</h3>
<p>Practice handling common customer KYC and compliance inquiries: (1) A customer calls asking why their account has been restricted. Draft your response, including explanation, empathy, and resolution steps. (2) A customer asks why they need to provide proof of address when they already provided their national ID. Explain the different KYC document requirements. (3) A customer is upset because their international transfer was held for review. How do you balance compliance requirements with customer needs?</p>

<h3>Key Takeaways</h3>
<p>KYC and AML compliance are non-negotiable regulatory requirements that AI can significantly improve in terms of speed, accuracy, and customer experience. AI automates document verification, biometric matching, watchlist screening, transaction monitoring, and risk scoring. Banking customer care professionals play a critical role in explaining compliance requirements to customers and ensuring that mandatory processes are completed with minimal customer friction.</p>`
    }
  });

  console.log('Created lesson 7: ' + lesson7.title);

  const lesson8 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Personalized Banking Experiences with AI',
      order: 8,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Personalization is the practice of tailoring banking products, services, communications, and experiences to individual customers based on their unique characteristics, behaviors, and preferences. In an era where customers are bombarded with generic marketing messages, personalization differentiates banks that truly understand their customers from those that treat everyone the same. AI makes personalization possible at scale — analyzing millions of data points about each customer to deliver relevant, timely, and valuable experiences. McKinsey research shows that personalization in banking can increase revenue by 10-15% and improve customer satisfaction by 20-30%.</p>
<p>For banking customer care professionals, personalization transforms every customer interaction. Instead of reading from a script, you have access to AI-generated insights about each customer — their financial goals, recent activity, potential needs, and preferred communication style. This enables conversations that feel genuinely helpful rather than transactional.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain how AI enables banking personalization, understand the types of data used for personalization, identify personalization opportunities across the customer lifecycle, design personalized customer interactions, and address privacy and ethical considerations in banking personalization.</p>

<h3>How AI Enables Personalization</h3>
<p><strong>Data integration</strong> brings together data from multiple sources — transaction history, browsing behavior, product usage, customer service interactions, demographic information, and external data — to create a comprehensive view of each customer. AI integrates these siloed data sources into a unified customer profile.</p>
<p><strong>Pattern recognition</strong> uses machine learning to identify patterns in customer behavior that indicate needs, preferences, and intentions. A customer who regularly receives salary deposits and then makes large transfers to a property developer might be saving for a home.</p>
<p><strong>Predictive modeling</strong> uses historical patterns to predict future behavior and needs. Predictive models can estimate when a customer is likely to need a loan, when they might be at risk of churn, and what products they are most likely to respond to.</p>

<h3>Types of Personalization in Banking</h3>
<p><strong>Product recommendations</strong> suggest relevant banking products based on customer behavior and needs. A customer with a growing savings balance might be recommended a term deposit. A customer who frequently overdrafts might be offered an overdraft facility.</p>
<p><strong>Communication personalization</strong> tailors when, where, and how the bank communicates with each customer. Some prefer SMS, others prefer email, others prefer in-app notifications. AI identifies each customer's communication preferences.</p>
<p><strong>Service personalization</strong> adapts the customer service experience based on the customer's history and profile. A high-value customer might receive priority routing to senior agents.</p>
<p><strong>Financial insights personalization</strong> provides customers with personalized financial insights based on their spending patterns. AI can categorize transactions and provide insights like "You spent 30% more on dining out this month."</p>

<h3>Case Study: TymeBank South Africa Personalization</h3>
<p>TymeBank, South Africa's first fully digital bank, built its entire customer experience around AI-powered personalization. The bank's personalization engine analyzes transaction patterns to provide customized savings goals, personalized spending insights, and targeted product recommendations. In its first two years, TymeBank acquired over 3 million customers, with 68% citing personalized service as a key reason for choosing the bank. Customer satisfaction scores for personalized features averaged 4.4 out of 5, and customers who engaged with personalized insights had 40% higher product holdings and 25% lower churn rates.</p>

<h3>Practical Exercise: Personalization Opportunity Mapping</h3>
<p>Given a customer profile, identify personalization opportunities: Customer profile: 28-year-old professional in Lagos, salary account with 250,000 naira monthly deposits, regular mobile app user, recently started making international transfers to the UK, savings account with 500,000 naira balance, no loans or credit card. (1) Identify three product recommendations. (2) Design a personalized communication strategy. (3) Create three personalized financial insights. (4) Identify one potential risk indicator and how the bank should respond.</p>

<h3>Key Takeaways</h3>
<p>AI-powered personalization transforms banking from a product-centric to a customer-centric business. By integrating data, recognizing patterns, and predicting needs, banks can deliver relevant, timely, and valuable experiences at scale. The key to successful personalization is providing genuine value to customers — personalization that feels helpful rather than intrusive builds loyalty and trust.</p>`
    }
  });

  console.log('Created lesson 8: ' + lesson8.title);

  const lesson9 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Voice AI and IVR Systems in Banking',
      order: 9,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Despite the rise of digital channels, voice remains the most natural and preferred communication method for many banking customers, particularly for complex or emotionally charged interactions. The phone call continues to account for 40-60% of all banking customer service interactions in Africa. Voice AI — encompassing speech recognition, natural language understanding, and text-to-speech synthesis — is transforming how banks handle voice interactions. Modern voice AI systems can understand spoken queries, process requests, and respond in natural, human-like speech, enabling conversational phone experiences that go far beyond the rigid "press 1, press 2" menus of traditional IVR systems.</p>
<p>For banking customer care professionals, voice AI has dual significance. First, understanding how voice AI works helps you collaborate more effectively with AI systems — many banks now use AI to assist human agents with real-time transcription, sentiment detection, and suggested responses during calls. Second, as voice AI handles more routine calls, human agents are increasingly focused on complex, emotionally charged, and high-value interactions that require genuine empathy, creativity, and judgment.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain how voice AI and modern IVR systems work, understand the evolution from traditional IVR to conversational AI, identify how voice AI enhances the customer service experience, leverage AI-powered agent assist tools during calls, and understand the limitations and considerations of voice AI in banking.</p>

<h3>Evolution of Voice Systems in Banking</h3>
<p><strong>Traditional IVR</strong> systems use DTMF signals — the tones produced when pressing phone keys — or basic speech recognition to navigate menus. These systems are rigid, frustrating for customers with complex needs, and have high abandonment rates. Research shows that 67% of customers hang up when they encounter a complex IVR menu.</p>
<p><strong>Speech-enabled IVR</strong> systems use speech recognition to allow customers to speak their requests rather than pressing keys. This improves the experience but still operates within predefined menu structures.</p>
<p><strong>Conversational AI voice systems</strong> represent the current state of the art. These systems use advanced speech recognition, natural language understanding, and text-to-speech synthesis to enable genuinely conversational phone interactions. A customer can call their bank and describe a complex issue in natural language, and the AI system processes it, identifies the intent and entities, and either resolves the issue directly or routes the call to an appropriate human agent with full context.</p>

<h3>How Voice AI Works in Banking</h3>
<p>The voice AI pipeline consists of four stages. <strong>Automatic Speech Recognition (ASR)</strong> converts the customer's spoken words into text. Modern ASR systems use deep learning to achieve over 95% accuracy across accents and speaking styles. <strong>Natural Language Understanding (NLU)</strong> processes the transcribed text to understand intent, entities, and sentiment. <strong>Dialogue management</strong> determines the next action based on the understood intent and conversation context. <strong>Text-to-Speech (TTS) synthesis</strong> generates the system's spoken responses with natural-sounding speech.</p>

<h3>AI Agent Assist Tools</h3>
<p>While voice AI handles routine calls independently, it also provides powerful tools for human agents. <strong>Real-time transcription</strong> provides agents with live text transcriptions. <strong>Sentiment alerts</strong> notify agents when the customer's emotional state changes. <strong>Suggested responses</strong> provide AI-generated response options based on conversation context. <strong>Knowledge retrieval</strong> automatically surfaces relevant information as the conversation progresses. <strong>Automated after-call work</strong> generates call summaries and CRM updates automatically.</p>

<h3>Case Study: Standard Chartered Voice Banking</h3>
<p>Standard Chartered Bank deployed a conversational AI voice assistant named "Aura" across its operations in Kenya, Uganda, and Tanzania. Aura handles voice calls understanding natural language queries in English and Swahili. Within its first year, Aura handled over 1.2 million calls with a 72% autonomous resolution rate. The system reduced average call handling time from 4.5 minutes to 1.8 minutes for AI-resolved calls. For calls escalated to human agents, the AI provided real-time transcription and suggested responses, reducing average agent handling time by 25%.</p>

<h3>Practical Exercise: Voice AI Call Handling</h3>
<p>Simulate handling a banking customer call using AI agent assist tools. Practice: (1) A customer calls to dispute a transaction with AI providing real-time transcription. (2) A customer calls with a complex loan inquiry that the AI cannot fully resolve — practice the handoff process. (3) A frustrated customer calls about repeated failed transactions with AI alerting you to negative sentiment — practice de-escalation techniques while leveraging AI-provided context.</p>

<h3>Key Takeaways</h3>
<p>Voice AI is transforming banking phone service from rigid menu navigation to natural conversation. AI agent assist tools enhance human agent capabilities without replacing the empathy and judgment that complex interactions require. Understanding both voice AI technology and human interaction skills positions you for success in the evolving banking customer service landscape.</p>`
    }
  });

  console.log('Created lesson 9: ' + lesson9.title);

  const lesson10 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Multilingual Customer Support with AI',
      order: 10,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Africa is home to over 2,000 distinct languages, making it the most linguistically diverse continent on Earth. Major banking markets like Nigeria, Kenya, South Africa, and Tanzania have multiple official languages and even more widely spoken regional languages. In Nigeria alone, over 500 languages are spoken, with English, Hausa, Yoruba, and Igbo being the most widely used. A bank serving customers across these markets cannot provide adequate customer service in English alone — yet traditionally, banking customer service has been predominantly English-based, leaving millions of customers underserved.</p>
<p>AI-powered multilingual support is breaking down language barriers in banking customer service. Modern NLP systems can understand and respond in multiple languages, translate conversations in real time, and handle code-switching — the common practice of switching between languages within a single conversation. For banking customer care professionals, multilingual AI tools mean that language is no longer a barrier to providing excellent service.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain how AI enables multilingual customer support, understand the challenges of supporting African languages with AI, design multilingual customer service strategies, use AI translation tools effectively, and address cultural considerations in multilingual banking service.</p>

<h3>AI Multilingual Technologies</h3>
<p><strong>Machine translation</strong> uses AI to translate text or speech from one language to another in real time. Modern neural machine translation systems can produce translations that approach human quality for common language pairs. In banking, machine translation enables real-time translation of chat conversations and document translation for KYC processes.</p>
<p><strong>Multilingual NLP</strong> enables chatbots and virtual assistants to understand and respond in multiple languages. Modern multilingual models like mBERT and XLM-R can process text in over 100 languages using a single model. For banking, this means a chatbot can understand queries in English, Swahili, Yoruba, and many other languages.</p>
<p><strong>Code-switching detection and handling</strong> is particularly important in Africa, where multilingual speakers routinely switch languages within conversations. AI systems that handle code-switching must detect when the language changes, maintain understanding across languages, and respond in the appropriate language.</p>
<p><strong>Voice AI multilingual support</strong> extends these capabilities to phone-based interactions. Modern speech recognition systems can identify the language being spoken and switch speech models accordingly.</p>

<h3>Challenges of Supporting African Languages</h3>
<p><strong>Limited training data</strong> is the primary challenge. Languages like English have billions of text examples available for training. Many African languages have far fewer digital resources. <strong>Dialect and regional variation</strong> complicates AI training. <strong>Limited standardized orthography</strong> means the same word may be spelled differently. <strong>Cultural and contextual nuances</strong> are difficult for AI to capture.</p>

<h3>Case Study: OPay Nigeria Multilingual Chatbot</h3>
<p>OPay, one of Nigeria's leading fintech platforms, deployed a multilingual chatbot supporting English, Yoruba, Hausa, Igbo, and Pidgin English. The chatbot was trained on 1.5 million customer interactions annotated for language identification. The chatbot handled over 8 million conversations monthly, with 62% of users choosing to interact in a language other than English. Customer satisfaction for non-English channels averaged 4.0 out of 5, and enabling multilingual support increased digital banking adoption among previously underserved customer segments by 35%.</p>

<h3>Practical Exercise: Multilingual Service Design</h3>
<p>Design a multilingual customer service strategy for a bank operating in a market with three major languages. (1) Identify the three languages and their relative customer base proportions. (2) Determine which channels should support each language. (3) Design a language detection and switching flow. (4) Create a conversation flow for a common inquiry in each language. (5) Identify cultural considerations for each language.</p>

<h3>Key Takeaways</h3>
<p>Multilingual AI support is essential for serving Africa's linguistically diverse population. Machine translation, multilingual NLP, code-switching detection, and multilingual voice AI enable banks to serve customers in their preferred language. Successful multilingual support requires not just technology but also cultural understanding and a commitment to serving all customers regardless of language.</p>`
    }
  });

  console.log('Created lesson 10: ' + lesson10.title);

  const lesson11 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'AI-Driven Customer Feedback Analysis',
      order: 11,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Customer feedback is the lifeblood of service improvement, yet most banks are drowning in feedback data they cannot effectively analyze. A single large bank might receive 50,000+ survey responses, 10,000+ social media mentions, 5,000+ app reviews, and thousands of call center interactions monthly — all containing valuable insights about customer experience. Manually analyzing this volume of unstructured feedback is impossible. AI-powered feedback analysis transforms this overwhelming data stream into actionable insights, identifying trends, detecting emerging issues, and quantifying customer sentiment at a speed and scale that human analysts cannot match.</p>
<p>For banking customer care professionals, AI feedback analysis tools provide immediate, practical value. Instead of waiting for quarterly reports, you can access real-time dashboards showing how customers feel about recent changes, which issues are trending, and which service improvements are having the greatest impact.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain how AI analyzes customer feedback across channels, understand different types of feedback analysis, extract actionable insights from AI feedback reports, design feedback collection strategies, and implement feedback-driven improvements in customer service.</p>

<h3>AI Feedback Analysis Capabilities</h3>
<p><strong>Sentiment analysis at scale</strong> processes thousands of feedback items to create an overall sentiment score for the bank, individual products, specific services, or particular branches. AI sentiment analysis detects nuance — distinguishing between "somewhat satisfied" and "enthusiastically satisfied."</p>
<p><strong>Topic modeling and categorization</strong> automatically identifies the main themes discussed in customer feedback without predefined categories. Using techniques like Latent Dirichlet Allocation or neural topic models, AI can discover that a sudden spike in feedback contains four main topics: mobile app login issues, new fee changes, ATM availability, and loan processing delays.</p>
<p><strong>Aspect-based analysis</strong> identifies sentiment toward specific aspects. Instead of knowing that "mobile app feedback is generally negative," aspect-based analysis reveals that customers love the app's design but hate the login process and slow loading times.</p>
<p><strong>Trend detection</strong> identifies emerging issues before they become crises. AI can detect that complaints about a particular ATM location have increased 300% in the past week.</p>
<p><strong>Competitive analysis</strong> monitors customer feedback about competing banks, enabling benchmarking and identification of competitive advantages and threats.</p>

<h3>Feedback Channels and AI Analysis</h3>
<p><strong>Post-interaction surveys</strong> provide structured feedback immediately after a customer service interaction. <strong>Social media monitoring</strong> captures unsolicited, spontaneous customer feedback. <strong>App store reviews</strong> provide feedback about the bank's digital products. <strong>Call center transcripts</strong> contain rich, detailed feedback embedded within conversations.</p>

<h3>Case Study: KCB Feedback Intelligence Platform</h3>
<p>KCB Group implemented an AI-powered customer feedback intelligence platform that aggregated and analyzed feedback from all customer channels. The platform processed over 100,000 feedback items monthly. Within six months, the platform identified that the top driver of customer dissatisfaction was the time required to resolve disputes (average 14 days) with lack of communication during the process as a primary frustration. KCB implemented a proactive status update system providing customers with daily updates. Within three months, dispute-related customer satisfaction improved by 47%, and the bank's overall Net Promoter Score increased by 12 points.</p>

<h3>Practical Exercise: Feedback Analysis Project</h3>
<p>Conduct a mini feedback analysis project using a sample dataset of 50 customer feedback items: (1) Categorize each feedback item by channel, topic, and sentiment. (2) Identify the top 3 themes. (3) Quantify frequency and average sentiment intensity for each theme. (4) Identify one critical issue and one emerging trend. (5) Propose three actionable recommendations. (6) Design a monitoring plan for tracking impact.</p>

<h3>Key Takeaways</h3>
<p>AI transforms customer feedback from an overwhelming data stream into actionable intelligence. Sentiment analysis, topic modeling, aspect-based analysis, trend detection, and competitive monitoring provide insights that drive service improvement. The key is translating insights into concrete, measurable improvements in customer service.</p>`
    }
  });

  console.log('Created lesson 11: ' + lesson11.title);

  const lesson12 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Predictive Analytics for Customer Needs',
      order: 12,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Predictive analytics uses historical data, statistical algorithms, and machine learning techniques to forecast future outcomes. In banking customer service, predictive analytics enables a fundamental shift from reactive to proactive service — instead of waiting for customers to contact the bank with problems or needs, the bank anticipates customer needs and reaches out proactively with solutions. This shift transforms customer service from a cost center to a value driver, creating revenue opportunities while simultaneously improving customer satisfaction.</p>
<p>For banking customer care professionals, predictive analytics changes the nature of your work. Instead of spending all your time responding to incoming queries, you can use predictive insights to reach out to customers with relevant, timely, and personalized information.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain how predictive analytics works in banking, identify key predictive models used in customer service, understand how to use predictions to proactively serve customers, design proactive outreach campaigns, and measure the impact of predictive analytics on customer service outcomes.</p>

<h3>Key Predictive Models in Banking Customer Service</h3>
<p><strong>Churn prediction</strong> models identify customers who are likely to leave the bank within a defined future period. These models analyze multiple factors: declining transaction frequency, decreasing account balances, reduced app usage, recent complaints, competitive offers, and changes in interaction patterns. Armed with this prediction, the bank can deploy targeted retention strategies before the customer leaves.</p>
<p><strong>Next-best-action prediction</strong> determines the most valuable action the bank can take for each customer at any given moment. Using machine learning models trained on historical customer behavior, the system predicts which product, service, or communication is most likely to result in a positive outcome.</p>
<p><strong>Service need prediction</strong> forecasts when customers are likely to need specific services based on life events and behavioral patterns. A customer who has recently changed their address might need to update their debit card delivery address.</p>
<p><strong>Fraud risk prediction</strong> scores each transaction in real time based on the likelihood that it is fraudulent. Unlike rule-based fraud detection, predictive models assess risk holistically — considering the transaction amount, location, timing, merchant, device, and historical behavior.</p>

<h3>Proactive Customer Service with Predictive Analytics</h3>
<p>Proactive customer service examples include: <strong>Balance alerts</strong> — predicting when a customer's account balance will fall below a threshold. <strong>Bill reminders</strong> — predicting when a customer's payment is due and sending a reminder with one-tap payment. <strong>Product transitions</strong> — predicting when a customer has outgrown their current account type and proactively suggesting an upgrade. <strong>Service recovery</strong> — predicting which customers are likely to be affected by a service outage and proactively notifying them.</p>

<h3>Case Study: Absa Predictive Service</h3>
<p>Absa Bank implemented a predictive analytics platform generating real-time predictions for customer churn, next-best-product, and service need across its African retail banking portfolio. The platform processed data from 8 million customers, generating over 2 million actionable predictions daily. Within 12 months, the bank achieved a 22% reduction in customer churn, a 15% increase in cross-sell conversion rates, and a 31% improvement in proactive service contact rates. Customer satisfaction with proactive outreach averaged 4.3 out of 5, significantly higher than satisfaction with reactive service (3.6 out of 5).</p>

<h3>Practical Exercise: Predictive Insight Application</h3>
<p>Given a set of predictive analytics outputs, design proactive customer service actions: (1) A customer has a churn risk score of 85% with a monthly balance of 500,000 naira. Design a retention strategy. (2) The model suggests a customer has a 72% likelihood of being interested in a home loan. Design a proactive outreach. (3) The model predicts a customer's account will be overdrawn in 3 days. Design an alert and resolution options. (4) The system identifies a customer as high-risk for fraud. Design a security intervention.</p>

<h3>Key Takeaways</h3>
<p>Predictive analytics transforms banking customer service from reactive to proactive. Churn prediction, next-best-action prediction, service need prediction, and fraud risk prediction enable banks to anticipate and address customer needs before they become problems. Proactive customer service driven by predictive insights delivers higher satisfaction, better retention, and increased revenue.</p>`
    }
  });

  console.log('Created lesson 12: ' + lesson12.title);

  const lesson13 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'AI in Loan and Credit Customer Service',
      order: 13,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Loans and credit products are among the most important — and most complex — services banks offer. For customers, applying for a loan is often a significant financial decision involving anxiety, uncertainty, and detailed documentation requirements. For banks, lending involves balancing customer experience with risk management, regulatory compliance, and profitability. AI is transforming every aspect of the lending customer journey — from initial inquiry through application, approval, disbursement, servicing, and collections.</p>
<p>For banking customer care professionals, the lending process is one of the highest-impact areas for AI-assisted service. Loan applicants typically have more questions, need more guidance, and experience more anxiety than customers using basic banking products. Understanding how AI enhances the lending process enables you to provide more informed, efficient, and empathetic service.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain how AI transforms the loan customer journey, understand AI-powered credit assessment and its customer impact, handle loan-related customer inquiries effectively, explain credit decisions with transparency, and understand responsible lending practices in the context of AI.</p>

<h3>AI in the Loan Customer Journey</h3>
<p><strong>Pre-application guidance</strong> uses AI to help customers understand their borrowing options before they formally apply. AI-powered tools can analyze a customer's financial profile to provide personalized estimates of how much they could borrow, at what rate, and what the monthly payments would be.</p>
<p><strong>Application processing</strong> uses AI to streamline the application experience. Instead of requiring customers to manually fill out lengthy forms, AI can pre-populate applications, extract information from uploaded documents using OCR, and validate information in real time.</p>
<p><strong>Credit assessment</strong> uses AI to evaluate loan applications faster and more accurately. AI credit scoring models analyze hundreds of variables — including traditional credit data and alternative data like mobile money usage and utility payment patterns — to assess creditworthiness. This is particularly important in Africa, where many potential borrowers lack formal credit histories.</p>
<p><strong>Decision communication</strong> uses AI to explain credit decisions clearly and empathetically. When a loan application is declined, the AI can provide specific, actionable explanations rather than generic responses.</p>
<p><strong>Loan servicing</strong> uses AI to support customers throughout the life of their loan. AI can predict when a customer might experience difficulty making payments and proactively offer solutions before the customer misses a payment.</p>

<h3>AI-Powered Collections</h3>
<p>AI is transforming debt collection — one of the most sensitive areas of banking customer service. AI-powered collections use predictive analytics to identify the optimal time, channel, and approach for contacting customers with outstanding payments. AI models analyze factors like when the customer is most likely to answer calls, which communication channel is most effective, and what tone of message is most likely to result in payment. AI can also identify customers experiencing genuine financial hardship and route them to appropriate support programs.</p>

<h3>Case Study: Carbon Nigeria AI Lending</h3>
<p>Carbon (formerly Paylater), a leading Nigerian digital lender, built its entire lending business on AI-powered credit assessment and customer service. The company's AI system analyzes over 2,000 data points for each loan application, including smartphone data, social media activity, employment information, and transaction history. The AI completes credit assessment in under 3 minutes. Carbon serves over 2 million customers, with a default rate of approximately 8%, significantly below the industry average. The company's AI-powered customer service handles loan inquiries through an in-app chatbot that resolves 85% of queries without human intervention. Customer satisfaction with the loan process averages 4.2 out of 5.</p>

<h3>Practical Exercise: Loan Inquiry Handling</h3>
<p>Practice handling loan-related customer inquiries with AI support: (1) A customer asks why their loan application was declined. Draft an empathetic, specific, and actionable response. (2) A customer is struggling to make their loan payment. Explain restructuring options. (3) A customer wants to know if they qualify for a larger loan. Use AI pre-qualification data to explain options. (4) A customer is upset about the interest rate on their existing loan. Explain how the rate was determined and whether refinancing is available.</p>

<h3>Key Takeaways</h3>
<p>AI transforms the entire loan customer journey — from pre-application guidance through credit assessment, decision communication, loan servicing, and collections. AI-powered lending enables faster, more transparent, and more personalized service while improving risk assessment and reducing defaults. Banking customer care professionals play a critical role in providing empathetic, informed support throughout the lending process.</p>`
    }
  });

  console.log('Created lesson 13: ' + lesson13.title);

  const lesson14 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Real-Time Issue Resolution with AI',
      order: 14,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Speed of resolution is one of the most critical determinants of customer satisfaction in banking. Research found that 64% of customers expect companies to respond and resolve issues in real time, and 75% will switch to a competitor after a single negative service experience. In banking, where issues often involve financial loss, security concerns, or urgent needs, the stakes are even higher. AI-powered real-time issue resolution enables banks to resolve customer problems at the moment they occur — sometimes even before the customer is aware of the issue.</p>
<p>This lesson covers the technologies and strategies that enable real-time issue detection, automated resolution, and intelligent escalation when human intervention is needed.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain how AI enables real-time issue detection and resolution, understand automated resolution workflows, design escalation protocols, measure and optimize resolution speed and quality, and implement continuous improvement processes for issue resolution.</p>

<h3>Real-Time Issue Detection</h3>
<p><strong>System monitoring AI</strong> continuously monitors banking systems for performance issues and anomalies. When the mobile app response time increases, when ATM availability drops, or when payment processing success rates decline, the AI detects the anomaly in real time and triggers appropriate responses.</p>
<p><strong>Transaction failure detection</strong> identifies failed transactions as they occur and initiates immediate resolution. When a customer's transfer fails, the AI system determines the cause and takes appropriate action — retrying the transaction, releasing held funds, or sending an explanatory notification.</p>
<p><strong>Customer behavior anomaly detection</strong> identifies when a customer's behavior deviates from normal patterns in ways that suggest a problem.</p>

<h3>Automated Resolution Workflows</h3>
<p>Many common banking issues can be resolved entirely by AI. <strong>Card blocking</strong> — when a customer reports a lost or stolen card, AI can immediately block the card, initiate replacement, and provide a virtual card for immediate use. <strong>Password and PIN resets</strong> — AI can verify identity through biometric authentication and reset passwords instantly. <strong>Transaction reversals</strong> — for failed transactions where funds were deducted, AI can verify and reverse charges automatically. <strong>Account unlocking</strong> — when accounts are locked due to failed login attempts, AI can verify identity and unlock accounts through secure self-service.</p>
<p><strong>Intelligent ticket routing</strong> ensures that issues requiring human attention reach the right agent as quickly as possible. AI analyzes issue type, customer priority, agent skills, current workload, and estimated handling time.</p>

<h3>Case Study: Ecobank Pan-African AI Resolution</h3>
<p>Ecobank, operating in 33 African countries, deployed an AI-powered issue resolution system across its pan-African operations. The system integrated with Ecobank's core banking, card management, mobile banking, and payment systems across all 33 countries. Within its first year, the system automatically resolved 58% of all reported issues without human intervention, with an average resolution time of 3.2 minutes (compared to 4.8 hours for human-resolved issues). Customer satisfaction for AI-resolved issues averaged 4.4 out of 5. The system also identified systemic issues before they affected larger numbers of customers.</p>

<h3>Practical Exercise: Issue Resolution Design</h3>
<p>Design a real-time issue resolution workflow for three banking scenarios: (1) A customer's international transfer has been pending for 24 hours. Design the detection, investigation, and resolution workflow. (2) Multiple customers report that the mobile app is not loading. Design the system monitoring, customer communication, and resolution workflow. (3) A customer's account shows a transaction they don't recognize. Design a workflow that protects the customer while avoiding unnecessary restrictions.</p>

<h3>Key Takeaways</h3>
<p>Real-time issue resolution transforms banking customer service from reactive to immediate. AI enables real-time detection of system issues, transaction failures, and customer behavior anomalies. Automated resolution handles common issues in minutes without human intervention, while intelligent routing ensures complex issues reach the right agent quickly.</p>`
    }
  });

  console.log('Created lesson 14: ' + lesson14.title);

  const lesson15 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Data Privacy and Security in AI Banking',
      order: 15,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>As banks deploy AI systems that process vast amounts of customer data — transaction histories, personal information, communication patterns, behavioral data, and biometric information — data privacy and security become paramount concerns. A data breach in banking can expose millions of customers to identity theft, financial fraud, and privacy violations, with consequences including regulatory fines, reputational damage, loss of customer trust, and legal liability. For banking customer care professionals, data privacy and security are daily operational realities that affect how you handle customer data, what you can share during interactions, and how you ensure that AI systems protect customer privacy.</p>
<p>Africa has seen rapid development of data protection legislation, with Nigeria's NDPA, South Africa's POPIA, Kenya's Data Protection Act, and similar legislation across the continent establishing clear requirements for how banks must collect, process, store, and protect customer data.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain key data privacy regulations affecting AI in banking, understand how AI systems process and protect customer data, identify privacy risks specific to AI in banking, apply data protection best practices in daily operations, and respond appropriately to data privacy incidents.</p>

<h3>Key Privacy Regulations</h3>
<p><strong>Nigeria Data Protection Act (NDPA)</strong> requires banks to obtain explicit consent before collecting personal data, limit data collection to what is necessary, ensure data accuracy, store data securely, and delete data when no longer needed. Banks must conduct Data Protection Impact Assessments for high-risk processing activities.</p>
<p><strong>South Africa's POPIA</strong> establishes eight conditions for lawful data processing: accountability, processing limitation, purpose specification, further processing limitation, information quality, openness, security safeguards, and data subject participation.</p>
<p><strong>Kenya's Data Protection Act 2019</strong> aligns closely with GDPR, establishing principles of lawfulness, fairness, and transparency; purpose limitation; data minimization; accuracy; storage limitation; integrity and confidentiality; and accountability.</p>

<h3>AI-Specific Privacy Challenges</h3>
<p><strong>Data minimization vs. AI effectiveness</strong> creates tension. AI models perform better with more data, but privacy regulations require collecting only what is necessary. Techniques like federated learning and differential privacy help address this tension.</p>
<p><strong>Explainability and transparency</strong> are required by many regulations but challenging for complex AI models. When an AI system denies a loan application or flags a transaction as suspicious, the customer has a right to understand why.</p>
<p><strong>Consent management</strong> for AI processing is complex. Customers may consent to their data being used for banking services but not for AI model training. Banks must implement granular consent management.</p>
<p><strong>Data retention and deletion</strong> requirements affect AI systems that learn from historical data. If a customer requests deletion, the bank must remove it from AI training datasets — not just from customer-facing systems.</p>

<h3>Case Study: Standard Bank South Africa POPIA Compliance</h3>
<p>Standard Bank South Africa implemented a comprehensive data privacy framework for its AI systems in compliance with POPIA. The framework included automated data discovery and classification, consent management integration, explainable AI modules, and data retention automation. The implementation resulted in zero privacy incidents related to AI systems in the first 18 months. Customer trust scores related to data privacy increased by 23%, and the bank received regulatory commendation for its proactive approach.</p>

<h3>Practical Exercise: Privacy Compliance Checklist</h3>
<p>Create a data privacy compliance checklist for a banking customer service team using AI tools. Include: (1) What customer data can agents access and share? (2) What data can be shared with AI chatbots? (3) How should agents handle a customer's request to access their personal data? (4) What are the steps for a suspected data breach? (5) How should agents respond when customers ask about AI data usage? (6) What training do agents need on data privacy?</p>

<h3>Key Takeaways</h3>
<p>Data privacy and security are foundational requirements for AI in banking. Regulations like NDPA, POPIA, and Kenya's DPA establish clear requirements for data protection. AI-specific challenges include balancing data minimization with model effectiveness, providing explainability, managing consent, and complying with deletion requests. Banking customer care professionals must understand and apply data privacy best practices in every interaction.</p>`
    }
  });

  console.log('Created lesson 15: ' + lesson15.title);

  const lesson16 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Measuring AI Customer Service Performance (KPIs)',
      order: 16,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>You cannot improve what you cannot measure. In AI-powered banking customer service, performance measurement is essential for understanding whether AI systems are delivering value, identifying areas for improvement, and demonstrating return on investment. Effective measurement requires tracking the right key performance indicators (KPIs) across multiple dimensions — customer experience, operational efficiency, financial impact, and AI system quality. Too many banks deploy AI in customer service without establishing clear measurement frameworks.</p>
<p>For banking customer care professionals, understanding KPIs is essential because you are both measured by and can influence these metrics. Knowing how AI performance is measured helps you understand your role in the system and identify opportunities to improve.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to identify and define the key KPIs for AI customer service in banking, understand how to interpret KPI data, design KPI dashboards, apply continuous improvement methodologies based on KPI insights, and balance competing KPIs to optimize overall quality.</p>

<h3>Customer Experience KPIs</h3>
<p><strong>Customer Satisfaction Score (CSAT)</strong> measures overall satisfaction with a service interaction, typically on a 1-5 scale. For AI interactions, CSAT above 4.0 is generally considered good. <strong>Net Promoter Score (NPS)</strong> measures customer loyalty by asking "How likely are you to recommend our bank?" on a 0-10 scale. <strong>Customer Effort Score (CES)</strong> measures how easy it was for the customer to resolve their issue. <strong>First Contact Resolution (FCR)</strong> measures the percentage of issues resolved in the first interaction. A good FCR rate for AI is 75-85%.</p>

<h3>Operational Efficiency KPIs</h3>
<p><strong>Containment Rate</strong> measures the percentage of interactions handled entirely by AI without human escalation. A rate of 70-85% is typical. <strong>Average Handle Time (AHT)</strong> measures the average duration of a customer interaction. AI should significantly reduce AHT for routine inquiries. <strong>Cost Per Interaction (CPI)</strong> measures the total cost of handling an interaction. AI interactions typically cost 60-80% less than human-only interactions. <strong>Agent Utilization</strong> measures how effectively human agents are being used after AI implementation.</p>

<h3>AI System Quality KPIs</h3>
<p><strong>Intent Recognition Accuracy</strong> measures the percentage of customer messages correctly classified. Banking AI systems should achieve 90%+. <strong>False Positive Rate</strong> measures how often the AI incorrectly identifies a legitimate action as suspicious. <strong>Response Quality Score</strong> measures the accuracy, helpfulness, and appropriateness of AI responses.</p>

<h3>Case Study: FNB South Africa KPI Framework</h3>
<p>First National Bank (FNB) South Africa implemented a comprehensive KPI framework tracking over 40 metrics across four categories. The bank created a real-time KPI dashboard with automated alerts. Over 18 months, the framework helped FNB achieve a 35% improvement in customer satisfaction, 28% reduction in cost per interaction, and 22% improvement in first contact resolution.</p>

<h3>Practical Exercise: KPI Dashboard Design</h3>
<p>Design a KPI dashboard for monitoring AI customer service performance: (1) Define 10 key metrics across customer experience, operational efficiency, and AI quality. (2) Set performance thresholds for each metric. (3) Design the visual layout. (4) Define alert conditions and escalation procedures. (5) Create a weekly reporting template. (6) Identify three KPIs for senior leadership versus operational metrics for frontline managers.</p>

<h3>Key Takeaways</h3>
<p>Effective KPI measurement is essential for optimizing AI customer service. Customer experience, operational efficiency, and AI quality metrics together provide a comprehensive view. The key is using metrics to drive continuous improvement — identifying issues, testing solutions, and measuring impact. A well-designed KPI framework transforms AI customer service from a technology deployment into a continuously improving system.</p>`
    }
  });

  console.log('Created lesson 16: ' + lesson16.title);

  const lesson17 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Human-AI Collaboration in Banking Support',
      order: 17,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>The future of banking customer service is not AI replacing humans or humans avoiding AI — it is humans and AI working together in a collaborative partnership that leverages the strengths of each. AI excels at processing vast amounts of data, identifying patterns, handling routine tasks with consistency, and operating 24/7 without fatigue. Humans excel at empathy, creative problem-solving, ethical judgment, building relationships, and navigating complex emotional situations. The most effective banking customer service operations are those that design workflows, systems, and roles to maximize the synergy between human and AI capabilities.</p>
<p>For banking customer care professionals, understanding human-AI collaboration is essential because it defines your role, your workflow, and your career development. The professionals who thrive in this new environment are those who learn to work effectively with AI — using it as a tool that amplifies their capabilities rather than viewing it as a threat to their employment.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain the principles of effective human-AI collaboration, identify which tasks are best handled by AI versus humans, design collaborative workflows that leverage both capabilities, develop skills that complement AI capabilities, and understand the evolving role of human agents in AI-augmented customer service.</p>

<h3>Principles of Human-AI Collaboration</h3>
<p><strong>Complementary strengths</strong> — AI handles what it does best (data processing, pattern recognition, routine tasks) while humans handle what they do best (empathy, judgment, relationship building). The goal is not to have AI do everything or to have humans do everything, but to assign each task to the party best suited for it.</p>
<p><strong>Seamless handoff</strong> — when a task moves from AI to human (or vice versa), the transition should be smooth and invisible to the customer. The customer should not feel that they are being passed between separate systems. Context, conversation history, and relevant information must flow seamlessly across the handoff.</p>
<p><strong>Continuous learning</strong> — humans and AI should learn from each other. Humans provide feedback that improves AI performance (flagging incorrect responses, suggesting better answers, identifying edge cases). AI provides humans with insights, suggestions, and data that improve their effectiveness.</p>
<p><strong>Trust and transparency</strong> — human agents must understand what the AI can and cannot do, when to trust its suggestions, and when to override them. AI systems must be transparent about their confidence levels and limitations, flagging situations where human judgment is needed.</p>

<h3>Task Allocation: AI vs. Human</h3>
<p><strong>Tasks best handled by AI:</strong> Routine inquiries (balance checks, transaction history), simple transactions (password resets, card blocking), information retrieval (branch locations, product details), initial triage and routing, real-time data analysis and alerts, after-call documentation and CRM updates.</p>
<p><strong>Tasks best handled by humans:</strong> Complex complaint resolution, emotional and sensitive situations (bereavement, fraud victim support), high-value relationship management, ethical judgment calls, negotiation and compromise, creative problem-solving for unique situations, regulatory decisions requiring discretion.</p>
<p><strong>Tasks best handled collaboratively:</strong> Complex inquiry resolution (AI provides data, human provides judgment), fraud investigation (AI identifies patterns, human makes decisions), loan processing (AI assesses risk, human evaluates context), customer retention (AI identifies risk, human executes retention strategy).</p>

<h3>Designing Collaborative Workflows</h3>
<p>Effective collaborative workflows follow a pattern: AI handles initial contact, triage, and routine resolution. For queries requiring human intervention, AI gathers information, provides context, and suggests responses before the handoff. The human agent receives the customer with full context, leverages AI suggestions while applying personal judgment, and the AI captures the interaction details for future reference. Post-interaction, AI generates summaries, updates customer profiles, and identifies patterns for process improvement.</p>

<h3>Case Study: KCB Human-AI Collaboration Model</h3>
<p>KCB Kenya implemented a structured human-AI collaboration model across its customer service operations. The model defined four tiers: Tier 1 (AI-only) handles 65% of inquiries — routine queries resolved entirely by chatbot. Tier 2 (AI-assisted human) handles 20% — AI provides real-time suggestions and data while the human agent handles the conversation. Tier 3 (Human with AI support) handles 12% — human agent handles complex issues with AI providing background research and recommended solutions. Tier 4 (Human-only) handles 3% — sensitive situations requiring pure human judgment and empathy. Within 12 months of implementation, agent productivity increased by 35% (more value per agent-hour), customer satisfaction improved by 28%, and agent job satisfaction increased by 22% (agents reported less burnout from routine tasks and more engagement with meaningful work).</p>

<h3>Developing AI-Complementary Skills</h3>
<p>As AI handles more routine tasks, human agents must develop skills that complement AI capabilities. <strong>Emotional intelligence</strong> — the ability to understand, manage, and respond to customer emotions — becomes more valuable as AI handles rational, transactional interactions. <strong>Complex problem-solving</strong> — the ability to analyze multifaceted situations, consider multiple stakeholders, and develop creative solutions — is essential for the non-routine cases that reach human agents. <strong>Communication excellence</strong> — clear, empathetic, professional communication becomes the primary differentiator for human agents. <strong>AI literacy</strong> — understanding how AI works, what it can and cannot do, and how to work effectively with AI tools — is a foundational skill for all customer service professionals. <strong>Regulatory knowledge</strong> — understanding compliance requirements, ethical considerations, and regulatory nuances that require human judgment.</p>

<h3>Practical Exercise: Collaboration Design</h3>
<p>Design a human-AI collaboration workflow for a specific banking customer service process — choose one: customer complaint handling, loan application processing, or account security incident response. For your chosen process: (1) Map the end-to-end workflow. (2) Identify which steps are handled by AI, which by humans, and which collaboratively. (3) Design the handoff points — what information flows from AI to human and vice versa. (4) Define the criteria for escalation from AI to human. (5) Create a feedback loop for continuous improvement. (6) Identify the skills human agents need for this workflow and how they would develop them.</p>

<h3>Key Takeaways</h3>
<p>Human-AI collaboration is the future of banking customer service. The most effective operations leverage AI for what it does best (speed, consistency, data processing) while humans handle what they do best (empathy, judgment, relationships). Designing effective collaboration requires clear task allocation, seamless handoffs, continuous learning, and trust and transparency. Developing AI-complementary skills — emotional intelligence, complex problem-solving, communication excellence, and AI literacy — is essential for career success in banking customer service.</p>`
    }
  });

  console.log('Created lesson 17: ' + lesson17.title);

  const lesson18 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'AI Training and Change Management for Bank Staff',
      order: 18,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Implementing AI in banking customer service is as much a people challenge as a technology challenge. The most sophisticated AI system will fail if the staff who interact with it do not understand it, trust it, or know how to use it effectively. Change management — the process of helping people adapt to new ways of working — is critical for successful AI implementation. Research by McKinsey found that 70% of digital transformation failures are due to people issues, not technology problems. In banking customer service, where AI directly affects how agents do their jobs, effective training and change management are essential for realizing the promised benefits of AI investment.</p>
<p>For banking customer care professionals, this lesson addresses a reality you will almost certainly face: your role will change as AI is introduced. Understanding how to prepare for and navigate these changes — and how to help your colleagues do the same — positions you as a leader in the transformation rather than a passive recipient of it.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to explain the principles of effective change management for AI implementation, design comprehensive AI training programs for customer service staff, address common resistance to AI adoption, measure the success of AI training and change management initiatives, and develop strategies for continuous learning and adaptation.</p>

<h3>Understanding Resistance to AI</h3>
<p>Resistance to AI adoption in banking customer service typically stems from several sources. <strong>Fear of job loss</strong> is the most common concern. When AI is introduced, many agents worry that they will be replaced. Research shows that AI in banking customer service has historically created more jobs than it has eliminated, but the nature of jobs changes significantly. Addressing this fear requires transparent communication about how AI will change roles, clear career development paths for AI-augmented roles, and evidence from other banks about how AI implementation affected staffing levels.</p>
<p><strong>Technology anxiety</strong> affects agents who are less comfortable with technology. These agents may feel overwhelmed by new systems,担心 they will make mistakes, or worry that their performance will be measured differently. Training must address this anxiety through patient, hands-on instruction and ongoing support.</p>
<p><strong>Distrust of AI accuracy</strong> is common among experienced agents who have developed expertise through years of practice. These agents may question why they should follow AI suggestions when they know better. Effective training demonstrates the AI's capabilities honestly — including its limitations — and positions the agent as the final decision-maker who uses AI as a tool, not a master.</p>
<p><strong>Workflow disruption</strong> occurs when AI implementation changes established processes. Agents who have developed efficient routines over years may resist changes that temporarily reduce their productivity during the transition period. Clear communication about the transition timeline and support during the adjustment period is essential.</p>

<h3>Designing AI Training Programs</h3>
<p>Effective AI training for banking customer service staff follows a structured approach. <strong>Foundation training</strong> covers what AI is, how it works at a conceptual level, and what it can and cannot do. This builds understanding and trust. <strong>Tool-specific training</strong> covers the specific AI tools agents will use — how to interpret AI suggestions, when to override AI recommendations, how to provide feedback to improve AI performance, and how to handle situations where the AI doesn't have an answer. <strong>Skill development training</strong> focuses on the human skills that become more valuable in an AI-augmented environment — emotional intelligence, complex problem-solving, communication excellence, and creative thinking. <strong>Ongoing learning</strong> provides regular updates on AI system improvements, new features, and best practices for human-AI collaboration.</p>

<h3>Change Management Framework</h3>
<p>Successful AI change management follows a structured framework. <strong>Awareness</strong> — help staff understand why AI is being introduced and what benefits it will bring to them and to customers. <strong>Desire</strong> — create motivation for staff to embrace AI by demonstrating personal benefits (less repetitive work, more interesting tasks, career development opportunities). <strong>Knowledge</strong> — provide the training and information staff need to work effectively with AI. <strong>Ability</strong> — give staff opportunities to practice using AI tools in safe environments before live deployment. <strong>Reinforcement</strong> — recognize and reward staff who embrace AI collaboration, provide ongoing support, and continuously communicate success stories.</p>

<h3>Case Study: Standard Bank South Africa AI Training</h3>
<p>Standard Bank South Africa implemented a comprehensive AI training and change management program for its 2,000+ customer service agents when deploying AI-powered tools. The program included: a 4-week phased training curriculum (2 hours per week), dedicated AI champions in each team who provided peer support, a safe practice environment where agents could interact with AI tools using simulated customer scenarios, weekly "AI feedback sessions" where agents shared their experiences and suggested improvements, and a career development framework showing how roles would evolve with AI. Within 6 months of full deployment, 89% of agents reported confidence in working with AI tools, agent productivity increased by 32%, and customer satisfaction improved by 18%. Staff turnover decreased by 15%, as agents reported higher job satisfaction in their evolved roles.</p>

<h3>Practical Exercise: Training Program Design</h3>
<p>Design a comprehensive AI training program for a banking customer service team of 100 agents. Include: (1) A phased training curriculum — what topics are covered in each phase and how long does each phase last? (2) Training methods — classroom instruction, e-learning, hands-on practice, peer mentoring, or other approaches? (3) Assessment methods — how will you verify that agents have learned the material? (4) Support mechanisms — what ongoing support will agents receive after initial training? (5) Success metrics — how will you measure whether the training program is effective? (6) Change communication plan — how will you keep all staff informed and motivated throughout the transition?</p>

<h3>Key Takeaways</h3>
<p>Successful AI implementation in banking customer service depends as much on people as on technology. Understanding and addressing resistance to AI, designing comprehensive training programs, and implementing structured change management are essential for realizing AI's benefits. The goal is not just training agents to use new tools but transforming the entire customer service culture to embrace human-AI collaboration. Investing in people alongside technology is the difference between AI implementation that fails and AI implementation that transforms.</p>`
    }
  });

  console.log('Created lesson 18: ' + lesson18.title);

  const lesson19 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Case Studies: African Banking AI Success Stories',
      order: 19,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>Theoretical knowledge of AI in banking is valuable, but understanding how real banks across Africa have implemented AI in their customer service operations provides practical insights that theory alone cannot deliver. This lesson examines detailed case studies from banks and fintech companies across the African continent — from Nigeria to Kenya, South Africa to Ghana — exploring what they implemented, how they did it, what challenges they faced, and what results they achieved. These case studies provide actionable lessons that you can apply in your own banking customer service context, whether you are implementing AI for the first time or optimizing an existing deployment.</p>
<p>Each case study follows a consistent structure: background and context, the specific AI challenge addressed, the solution implemented, the results achieved, the challenges and lessons learned, and actionable takeaways for your own practice. The banks featured range from large pan-African institutions to nimble fintech startups, demonstrating that AI implementation is achievable at any scale.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to analyze real-world AI implementations in African banking, extract practical lessons from successful case studies, identify common patterns and best practices across implementations, adapt lessons learned to your own banking context, and develop realistic expectations for AI implementation timelines and outcomes.</p>

<h3>Case Study 1: Equity Bank Kenya — AI-Powered Financial Inclusion</h3>
<p>Equity Bank Kenya, serving over 15 million customers across East Africa, faced a fundamental challenge: how to provide quality customer service to a rapidly growing customer base that includes significant populations with limited formal education and digital literacy. Traditional customer service models — requiring customers to navigate complex menus or visit branches — were failing to serve these customers effectively.</p>
<p>The bank deployed an AI-powered customer service ecosystem consisting of three integrated components: a WhatsApp-based chatbot called "Equity Assistant" that handles routine inquiries in English and Swahili, an AI-powered call center system that provides real-time translation and sentiment analysis for phone-based interactions, and a predictive analytics engine that identifies customers likely to need assistance and proactively reaches out with relevant information.</p>
<p>The results were transformative. Within 18 months, the chatbot handled over 10 million conversations, resolving 74% without human intervention. Customer satisfaction for digital channels increased from 3.1 to 4.3 out of 5. The bank's customer base grew by 23% while customer service headcount remained flat — demonstrating AI's scalability. Most significantly, the bank reported a 40% increase in financial product adoption among previously underserved customer segments, suggesting that AI-powered service was enabling financial inclusion in ways that traditional service could not. The key lesson from Equity Bank is that AI can simultaneously improve service quality, reduce costs, and expand financial inclusion — the triple win that every African bank aspires to achieve.</p>

<h3>Case Study 2: TymeBank South Africa — Digital-First AI Banking</h3>
<p>TymeBank, South Africa's first fully digital bank, launched in 2019 with AI at the core of its customer service strategy. Unlike traditional banks that bolted AI onto existing operations, TymeBank designed its entire customer experience around AI from day one. The bank's AI strategy centered on three pillars: predictive personalization (anticipating customer needs before they arise), conversational AI (handling 80% of customer interactions through chatbots), and AI-powered financial wellness (providing personalized financial insights and advice).</p>
<p>The technical implementation was ambitious. TymeBank built a custom AI platform that integrated with its core banking system, real-time payment processing, card management, and KYC systems. The platform's personalization engine analyzed transaction patterns, account balances, and customer demographics to generate personalized savings goals, spending insights, and product recommendations.</p>
<p>The results exceeded expectations. Within three years, TymeBank acquired over 6 million customers — remarkable for a digital-only bank in a market dominated by established players. Customer satisfaction scores averaged 4.2 out of 5, with personalization features rated highest. The bank achieved a cost-to-income ratio of 55% — significantly below the South African banking industry average of 65-70% — largely due to AI-driven operational efficiency. Customer churn was 18%, below the industry average of 25%, with customers citing personalized service as the primary retention factor. The key lesson from TymeBank is that building AI into the foundation of customer service, rather than retrofitting it, produces superior outcomes in both customer experience and operational efficiency.</p>

<h3>Case Study 3: GTBank Nigeria — AI Fraud Prevention at Scale</h3>
<p>Guaranty Trust Bank (GTBank) Nigeria, one of Africa's most profitable banks, faced a growing challenge: as its digital banking volumes surged, so did fraud attempts. In 2021, the bank experienced a 45% increase in digital fraud attempts compared to the previous year, while its existing rule-based fraud detection system generated over 90% false positives — flagging legitimate transactions as suspicious and creating massive friction for customers.</p>
<p>GTBank deployed a machine learning-based fraud detection system that analyzed 8 million daily transactions across mobile, internet banking, POS, and ATM channels. The system used an ensemble of supervised and unsupervised learning models that could detect both known fraud patterns and emerging threats. The AI system was trained on three years of historical transaction data, including confirmed fraud cases, and was updated daily with new transaction data to adapt to evolving fraud tactics.</p>
<p>The results were dramatic. Within six months, the AI system detected 58% more confirmed fraud cases than the previous system while reducing false positive alerts by 42%. The bank prevented an estimated 8.5 billion naira in potential fraud losses in its first year. Customer complaints about declined transactions decreased by 35%, demonstrating improved balance between security and customer experience. The system also identified a previously undetected fraud ring that had been operating across multiple accounts for over 18 months, leading to the recovery of 2.3 billion naira in fraudulent transfers. The key lesson from GTBank is that AI fraud detection dramatically outperforms rule-based systems in both detection accuracy and customer experience, but requires significant investment in training data and model maintenance.</p>

<h3>Case Study 4: Ecobank Pan-African Operations</h3>
<p>Ecobank, operating in 33 African countries, faced a unique challenge: providing consistent, high-quality customer service across an incredibly diverse set of markets with different languages, regulations, customer expectations, and technology infrastructure levels. The bank deployed an AI-powered customer service platform that could operate across all 33 countries while adapting to local requirements.</p>
<p>The platform's most innovative feature was its multilingual AI capability, supporting 12 African languages in addition to English and French. The system used transfer learning — leveraging models trained on high-resource languages to improve performance on low-resource languages. The platform also implemented country-specific compliance modules that automatically adapted AI responses to local regulatory requirements.</p>
<p>The results demonstrated the power of AI at pan-African scale. The platform handled over 50 million customer interactions annually across all 33 countries, with an overall containment rate of 71%. Customer satisfaction improved by 25% across all markets, with the largest improvements in previously underserved markets where multilingual support was most impactful. The bank achieved cost savings of approximately 45 million dollars annually through operational efficiency. The key lesson from Ecobank is that AI can solve the immense challenge of providing consistent, multilingual customer service across Africa's diverse markets, but requires significant investment in language technology and local adaptation.</p>

<h3>Case Study 5: FairMoney Nigeria — AI-Native Digital Lending</h3>
<p>FairMoney Nigeria, a leading digital lender, built its entire lending business on AI from inception. The company's AI system handles the complete lending lifecycle: customer acquisition through targeted digital marketing, application processing through automated document verification, credit assessment through machine learning models analyzing alternative data, loan servicing through AI-powered communication and collections, and customer service through an AI chatbot handling 90% of routine inquiries.</p>
<p>The company's credit assessment model analyzes over 1,500 data points per application, including mobile phone usage patterns (with permission), employment verification, bank statement analysis, and social network analysis. The model achieves a default rate of 6.5% — significantly below the 15-20% industry average for unsecured digital lending in Nigeria.</p>
<p>FairMoney has served over 2 million customers and disbursed over 200 billion naira in loans. Customer satisfaction with the lending process averages 4.3 out of 5, with customers citing speed (average 3-minute approval), transparency (clear terms with no hidden fees), and fairness (AI-based assessment rather than bias-prone manual review) as primary strengths. The key lesson from FairMoney is that AI-native business models can achieve superior outcomes in both risk management and customer experience, particularly in markets where traditional banking infrastructure is limited.</p>

<h3>Common Patterns Across Case Studies</h3>
<p>Several patterns emerge across these successful implementations: <strong>Start with high-impact, high-volume use cases</strong> — all five banks started with the customer service areas where AI could deliver the most value. <strong>Invest in data infrastructure</strong> — successful AI implementations required clean, integrated, accessible data. <strong>Design for local context</strong> — the most successful implementations adapted AI to local languages, regulations, and customer behaviors rather than importing generic solutions. <strong>Measure and iterate</strong> — all five banks established clear KPIs and continuously optimized their AI systems based on performance data. <strong>Invest in people alongside technology</strong> — the most successful implementations included comprehensive training and change management programs. <strong>Maintain human oversight</strong> — all five banks maintained human agents for complex, emotional, and high-value interactions while using AI for routine tasks.</p>

<h3>Practical Exercise: Case Study Application</h3>
<p>Choose the case study most relevant to your banking context and develop an implementation plan: (1) Identify the specific AI solution from the case study that would be most applicable to your bank's situation. (2) Adapt the implementation approach to your bank's size, customer base, and technology infrastructure. (3) Identify the data requirements and infrastructure investments needed. (4) Estimate the timeline and resource requirements for implementation. (5) Define success metrics based on the case study results, adjusted for your context. (6) Identify potential challenges specific to your bank and market, and develop mitigation strategies.</p>

<h3>Key Takeaways</h3>
<p>Real-world case studies from across Africa demonstrate that AI in banking customer service delivers measurable, significant benefits — improved customer satisfaction, reduced costs, enhanced security, and expanded financial inclusion. The most successful implementations share common elements: strategic use cases, strong data foundations, local adaptation, continuous optimization, investment in people, and maintained human oversight. These case studies provide a roadmap for AI implementation that balances ambition with practicality.</p>`
    }
  });

  console.log('Created lesson 19: ' + lesson19.title);

  const lesson20 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Building Your AI-Powered Banking Career',
      order: 20,
      durationMinutes: 216,
      content: `<h3>Introduction</h3>
<p>The integration of AI into banking customer service is creating entirely new career paths and transforming existing ones. Roles that didn't exist five years ago — AI trainers, chatbot designers, conversation analysts, AI ethics specialists, and human-AI collaboration managers — are now among the most sought-after positions in banking. Meanwhile, traditional customer service roles are evolving to require AI literacy, data interpretation skills, and the ability to work effectively alongside intelligent systems. For banking customer care professionals, understanding these career opportunities and preparing for them is essential for long-term professional success.</p>
<p>This final lesson synthesizes everything you have learned throughout this course and provides a practical framework for building a career in AI-powered banking customer service. Whether you are just starting your career, transitioning from another field, or looking to advance in your current role, the skills and knowledge you have developed position you uniquely for the opportunities that AI is creating in banking.</p>

<h3>Learning Objectives</h3>
<p>By the end of this lesson, you will be able to identify the career opportunities created by AI in banking customer service, assess your current skills and identify development needs, create a personal development plan for an AI-powered banking career, understand the career progression paths available, and develop strategies for continuous learning and adaptation in a rapidly evolving field.</p>

<h3>New Career Roles in AI-Powered Banking</h3>
<p><strong>AI Customer Service Manager</strong> oversees the integration of AI tools into customer service operations, managing the relationship between AI systems and human agents, analyzing performance data, and optimizing the balance between AI automation and human interaction. This role requires deep understanding of both customer service operations and AI capabilities.</p>
<p><strong>Conversation Designer</strong> designs the chatbot and voice AI experiences that customers interact with. This role combines UX design, linguistics, banking domain knowledge, and an understanding of AI capabilities to create conversational flows that are natural, effective, and compliant with banking regulations.</p>
<p><strong>AI Trainer and Quality Analyst</strong> trains and monitors AI systems, providing feedback that improves AI performance, analyzing conversation data to identify improvement opportunities, and ensuring AI responses meet quality and compliance standards. This role requires strong analytical skills, attention to detail, and deep knowledge of banking products and services.</p>
<p><strong>Human-AI Collaboration Specialist</strong> designs and optimizes the workflows that enable effective collaboration between human agents and AI systems. This role requires understanding both human factors (psychology, ergonomics, motivation) and AI capabilities (what AI does well, where it struggles, how to design effective handoffs).</p>
<p><strong>AI Ethics and Compliance Officer</strong> ensures that AI systems in banking customer service comply with regulations, respect customer privacy, avoid bias, and maintain transparency. This role requires knowledge of data protection regulations, AI fairness principles, and banking compliance requirements.</p>

<h3>Skills Assessment and Development</h3>
<p>To identify your development priorities, assess your current proficiency across five skill domains. <strong>Technical AI literacy</strong> — do you understand how AI systems work, what they can and cannot do, and how to interpret their outputs? <strong>Banking domain knowledge</strong> — do you have deep knowledge of banking products, services, regulations, and customer needs? <strong>Customer service excellence</strong> — do you have strong communication, empathy, problem-solving, and de-escalation skills? <strong>Data literacy</strong> — can you interpret performance metrics, identify trends, and use data to make decisions? <strong>Digital tool proficiency</strong> — can you effectively use CRM systems, AI-powered tools, analytics dashboards, and other digital platforms?</p>
<p>Rate yourself on each domain from 1 (beginner) to 5 (expert), then prioritize your development based on the gaps between your current level and the level required for your target role. Focus your development efforts on the domain where you can make the most progress with the least investment — quick wins build momentum.</p>

<h3>Career Progression Paths</h3>
<p><strong>Path 1: Customer Service Specialist to AI Customer Service Manager.</strong> Start as a customer service agent, develop AI literacy and data skills, specialize in AI-assisted customer service, take on team leadership responsibilities, and progress to managing AI-integrated customer service operations.</p>
<p><strong>Path 2: Customer Service to Conversation Design.</strong> Start as a customer service agent (building domain knowledge), develop UX design and NLP fundamentals, transition to designing chatbot and voice AI experiences, and progress to leading AI experience design teams.</p>
<p><strong>Path 3: Customer Service to AI Quality and Training.</strong> Start as a customer service agent (building domain expertise), develop analytical skills and AI understanding, transition to AI training and quality monitoring, and progress to leading AI quality assurance programs.</p>
<p><strong>Path 4: Customer Service to AI Ethics and Compliance.</strong> Start as a customer service agent (understanding customer needs and pain points), develop regulatory knowledge and AI ethics understanding, transition to AI compliance roles, and progress to leading AI ethics programs.</p>

<h3>Building Your Personal Brand</h3>
<p>In a field that is rapidly evolving, your personal brand — your reputation, expertise, and visibility — is a critical career asset. Build your brand through: <strong>Deep expertise</strong> in a specific area of AI-powered customer service. <strong>Thought leadership</strong> — share your insights and experiences through writing, speaking, or mentoring. <strong>Network building</strong> — connect with other professionals in AI and banking customer service. <strong>Certification and education</strong> — pursue relevant certifications and continuous learning. <strong>Portfolio development</strong> — document your projects, achievements, and contributions.</p>

<h3>Case Study: Career Transformation in Practice</h3>
<p>Meet three professionals who transformed their careers through AI in banking customer service. Sarah started as a call center agent at a Kenyan bank in 2018. When the bank deployed AI chatbots in 2020, she volunteered for the AI training team, helping to train the chatbot's conversation flows based on her knowledge of common customer issues. Her expertise led to a promotion to AI Conversation Designer, and she now leads a team of 5 designing the bank's conversational AI experiences. Her salary increased by 120% and her job satisfaction from 3/5 to 4.8/5.</p>
<p>Emmanuel started as a customer service supervisor at a Nigerian bank. When the bank implemented AI quality monitoring, he developed expertise in analyzing AI performance data and identifying improvement opportunities. He transitioned to AI Quality Analyst, then to AI Training and Quality Manager, overseeing the bank's AI customer service quality program. His career trajectory accelerated as his unique combination of customer service domain knowledge and AI analytical skills proved highly valuable.</p>
<p>Amina started as a compliance officer at a South African bank. When the bank deployed AI in customer service, she took the initiative to understand AI ethics, bias, and regulatory implications. She became the bank's first AI Ethics and Compliance Officer, responsible for ensuring all AI customer service systems complied with POPIA and internal policies. Her proactive approach to understanding AI's ethical dimensions positioned her as a leader in a rapidly growing field.</p>

<h3>Practical Exercise: Career Development Plan</h3>
<p>Create a comprehensive career development plan for your AI-powered banking career: (1) Complete a skills assessment across the five domains. (2) Identify your target role within 2-3 years. (3) Create a skills development plan with specific learning activities and timelines. (4) Identify three networking opportunities (conferences, online communities, professional associations). (5) Set specific, measurable career milestones for the next 12 months. (6) Identify a mentor or advisor who can guide your career development. (7) Create a 90-day action plan with specific steps you will take in the next three months. Document your plan and review it monthly to track progress.</p>

<h3>Key Takeaways</h3>
<p>AI is creating unprecedented career opportunities in banking customer service. New roles — conversation design, AI training, human-AI collaboration, AI ethics — are emerging alongside evolving traditional roles. Building a successful career requires assessing your current skills, identifying development priorities, choosing a career path, and committing to continuous learning. The professionals who thrive will be those who combine deep customer service domain knowledge with AI literacy, data skills, and the uniquely human capabilities — empathy, creativity, ethical judgment — that AI cannot replicate. Your career in AI-powered banking customer service is just beginning, and the opportunities ahead are extraordinary.</p>`
    }
  });

  console.log('Created lesson 20: ' + lesson20.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // QUIZZES — 20 lessons × 10 questions each (8 MC + 2 OPEN)
  // ═══════════════════════════════════════════════════════════════════════════

  // ── QUIZ 1: Introduction to AI in Banking Customer Service ──
  const quiz1 = await prisma.quiz.create({ data: { lessonId: lesson1.id, title: lesson1.title } });

  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'What does NLP stand for in the context of AI-powered customer service?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Network Learning Protocol' }, { id: 'b', text: 'Natural Language Processing' }, { id: 'c', text: 'Neural Logic Programming' }, { id: 'd', text: 'Natural Learning Process' }]),
    correctOption: 'b', explanation: 'NLP stands for Natural Language Processing, the AI branch that enables computers to understand, interpret, and generate human language.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'Which AI subset enables systems to learn from data without explicit programming?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Robotic Process Automation' }, { id: 'b', text: 'Computer Vision' }, { id: 'c', text: 'Machine Learning' }, { id: 'd', text: 'Expert Systems' }]),
    correctOption: 'c', explanation: 'Machine Learning enables systems to learn and improve from data without being explicitly programmed for every scenario.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'What is the average cost difference between a human-handled and AI-handled banking customer service interaction?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Human costs about twice as much' }, { id: 'b', text: 'Human costs 3-6 times more' }, { id: 'c', text: 'They cost approximately the same' }, { id: 'd', text: 'AI costs more due to technology investment' }]),
    correctOption: 'b', explanation: 'Human interactions cost 5-12 dollars while AI interactions cost 0.50-2 dollars, making human interactions 3-6 times more expensive.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'What is Robotic Process Automation (RPA) primarily used for in banking customer service?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Understanding customer emotions' }, { id: 'b', text: 'Automating repetitive, rule-based back-office tasks' }, { id: 'c', text: 'Generating marketing content' }, { id: 'd', text: 'Designing chatbot interfaces' }]),
    correctOption: 'b', explanation: 'RPA automates repetitive, rule-based tasks like updating records, processing forms, and transferring data between systems.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'Which type of AI system handles complex, multi-step processes entirely without human intervention?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'AI-assisted systems' }, { id: 'b', text: 'AI-augmented systems' }, { id: 'c', text: 'AI-autonomous systems' }, { id: 'd', text: 'Rule-based systems' }]),
    correctOption: 'c', explanation: 'AI-autonomous systems can handle complex, multi-step processes entirely without human intervention, such as processing loan applications.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'How much is the global banking industry projected to spend on AI annually by 2030?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '10 billion dollars' }, { id: 'b', text: '22 billion dollars' }, { id: 'c', text: '44 billion dollars' }, { id: 'd', text: '80 billion dollars' }]),
    correctOption: 'c', explanation: 'The global banking industry is projected to spend over 44 billion dollars annually on AI by 2030.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'What is the primary function of Computer Vision in banking?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Processing text messages' }, { id: 'b', text: 'Interpreting visual information like documents and photos' }, { id: 'c', text: 'Analyzing audio recordings' }, { id: 'd', text: 'Managing database queries' }]),
    correctOption: 'b', explanation: 'Computer Vision enables AI systems to interpret visual information, powering document verification, check deposits via mobile apps, and facial recognition.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'Which bank reported saving over 100 million dollars annually after implementing AI-powered customer service across Africa?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Equity Bank Kenya' }, { id: 'b', text: 'Standard Chartered Bank' }, { id: 'c', text: 'GTBank Nigeria' }, { id: 'd', text: 'Standard Bank South Africa' }]),
    correctOption: 'b', explanation: 'Standard Chartered Bank reported saving over 100 million dollars annually after implementing AI-powered customer service across its African operations.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'Explain the difference between AI-assisted, AI-augmented, and AI-autonomous systems in banking customer service, with examples of each.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'A strong answer should define each type: AI-assisted (supports human agents with data/suggestions), AI-augmented (handles routine interactions autonomously, escalates complex cases), AI-autonomous (handles multi-step processes without human intervention). Should provide banking-specific examples for each type.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz1.id, question: 'Describe three key drivers pushing African banks toward AI adoption in customer service and explain how each driver affects the banking sector.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'A strong answer should discuss at least three drivers such as: customer expectations (instant, 24/7 service), cost pressure (reducing per-interaction costs), volume and scale (growing customer bases), competitive pressure (fintech competition). Should explain how each driver specifically impacts African banking.' }});

  console.log('Created quiz 1 with 10 questions');

  // ── QUIZ 2: Understanding Banking Customer Journeys ──
  const quiz2 = await prisma.quiz.create({ data: { lessonId: lesson2.id, title: lesson2.title } });

  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'What percentage of customers abandon account opening processes before completion?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '10%' }, { id: 'b', text: '25%' }, { id: 'c', text: '40%' }, { id: 'd', text: '60%' }]),
    correctOption: 'c', explanation: 'Research shows that 40% of customers who begin an account opening process abandon it before completion.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'What is the service recovery paradox in customer service?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Customers prefer no problems over resolved problems' }, { id: 'b', text: 'Customers who had a problem resolved satisfactorily are more loyal than those who never had a problem' }, { id: 'c', text: 'Recovery from service failure is impossible' }, { id: 'd', text: 'Service quality always declines after recovery' }]),
    correctOption: 'b', explanation: 'The service recovery paradox states that customers who had a problem resolved quickly and satisfactorily were more loyal than customers who never had a problem at all.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'How many times more does it cost to acquire a new customer versus retaining an existing one?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '2 times more' }, { id: 'b', text: '3 times more' }, { id: 'c', text: '5-7 times more' }, { id: 'd', text: '10 times more' }]),
    correctOption: 'c', explanation: 'Acquiring a new customer costs five to seven times more than retaining an existing one.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'Which stage of the banking customer journey is most critical for customer retention?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Awareness' }, { id: 'b', text: 'Onboarding' }, { id: 'c', text: 'Problem Resolution' }, { id: 'd', text: 'Deepening the Relationship' }]),
    correctOption: 'c', explanation: 'Problem Resolution is the most critical stage for retention because how a problem is resolved determines whether the customer stays or leaves.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'What is the purpose of journey mapping in banking AI implementation?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'To track customer spending patterns' }, { id: 'b', text: 'To visualize customer experience across touchpoints and identify AI opportunities' }, { id: 'c', text: 'To measure employee performance' }, { id: 'd', text: 'To predict stock prices' }]),
    correctOption: 'b', explanation: 'Journey mapping visualizes the customer experience across all touchpoints and identifies where AI can add value by addressing pain points.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'How did Standard Bank South Africa reduce account opening time using AI?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'By hiring more staff' }, { id: 'b', text: 'By implementing AI-powered KYC reducing it from 7 days to 15 minutes' }, { id: 'c', text: 'By closing physical branches' }, { id: 'd', text: 'By reducing documentation requirements' }]),
    correctOption: 'b', explanation: 'Standard Bank implemented AI-powered KYC that reduced account opening time from 7 days to 15 minutes.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'What are the seven stages of the banking customer journey?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Research, Apply, Open, Use, Complain, Upgrade, Close' }, { id: 'b', text: 'Awareness, Onboarding, First Transaction, Regular Usage, Problem Resolution, Deepening, Renewal/Attrition' }, { id: 'c', text: 'Marketing, Sales, Service, Support, Retention, Growth, Exit' }, { id: 'd', text: 'Discovery, Registration, Activation, Engagement, Support, Expansion, Termination' }]),
    correctOption: 'b', explanation: 'The seven stages are: Awareness, Onboarding, First Transaction, Regular Usage, Problem Resolution, Deepening the Relationship, and Renewal/Advocacy/Attrition.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'By what percentage did customer satisfaction increase at Standard Bank after their journey transformation?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '15%' }, { id: 'b', text: '28%' }, { id: 'c', text: '41%' }, { id: 'd', text: '55%' }]),
    correctOption: 'c', explanation: 'Standard Bank South Africa reported a 41% increase in customer satisfaction after their comprehensive customer journey transformation.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'Create a journey map for a customer opening a new bank account, identifying at least 5 touchpoints and AI opportunities at each.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should identify at least 5 touchpoints (research, application, verification, activation, first use). At each touchpoint, should specify customer emotions, pain points, and specific AI opportunities. Should demonstrate understanding of both the journey and AI capabilities.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz2.id, question: 'Explain how AI can enhance the Problem Resolution stage of the banking customer journey, providing specific examples of AI applications at this stage.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'A strong answer should discuss intelligent triage (routing issues to right department), automated resolution of common issues, sentiment analysis for prioritization, proactive root cause analysis, and real-time status updates. Should provide specific banking examples for each.' }});

  console.log('Created quiz 2 with 10 questions');

  // ── QUIZ 3: AI-Powered Chatbots for Banking Support ──
  const quiz3 = await prisma.quiz.create({ data: { lessonId: lesson3.id, title: lesson3.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'What is the typical containment rate range for well-implemented banking chatbots?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '30-50%' }, { id: 'b', text: '50-65%' }, { id: 'c', text: '70-85%' }, { id: 'd', text: '90-95%' }]),
    correctOption: 'c', explanation: 'A good containment rate for banking chatbots is 70-85%. Below 70% suggests the AI cannot handle enough queries; above 85% may indicate insufficient escalation.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'What is the key advantage of combining rule-based logic with AI in banking chatbots?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'It costs less to develop' }, { id: 'b', text: 'AI handles understanding while rules ensure controlled, auditable action execution' }, { id: 'c', text: 'It eliminates the need for human agents' }, { id: 'd', text: 'It requires less training data' }]),
    correctOption: 'b', explanation: 'Combining AI understanding with rule-based action execution ensures the chatbot can understand what the customer wants while performing actions in a controlled, auditable way.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'What percentage of banking customer service interactions typically fall into the top 10 inquiry categories?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '50%' }, { id: 'b', text: '65%' }, { id: 'c', text: '80%' }, { id: 'd', text: '95%' }]),
    correctOption: 'c', explanation: 'Analysis shows that 80% of banking customer inquiries fall into just 10 categories, making them prime candidates for chatbot automation.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'What is the primary purpose of dialogue management in a chatbot?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Generating responses' }, { id: 'b', text: 'Converting speech to text' }, { id: 'c', text: 'Maintaining conversation context and determining next actions' }, { id: 'd', text: 'Storing customer data' }]),
    correctOption: 'c', explanation: 'Dialogue management maintains conversation context across multiple exchanges and determines the appropriate next action based on the conversation state.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'How many conversations per month did Absa bank\'s "Abby" chatbot handle?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '50,000' }, { id: 'b', text: '200,000' }, { id: 'c', text: '500,000' }, { id: 'd', text: '2,000,000' }]),
    correctOption: 'c', explanation: 'Absa bank\'s virtual assistant "Abby" handled over 500,000 conversations monthly across its African operations.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'What is action execution in a banking chatbot?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'The chatbot sending a text response' }, { id: 'b', text: 'The chatbot performing a requested banking action through system integration' }, { id: 'c', text: 'The customer typing a message' }, { id: 'd', text: 'The chatbot learning from interactions' }]),
    correctOption: 'b', explanation: 'Action execution is when the chatbot performs the requested banking action by connecting to banking systems — like checking a balance or processing a transfer.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'Why is maintaining conversation context during human handoff critical?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'It reduces the chatbot\'s workload' }, { id: 'b', text: 'It ensures the customer doesn\'t have to repeat themselves' }, { id: 'c', text: 'It makes the human agent\'s job easier' }, { id: 'd', text: 'It improves the chatbot\'s learning' }]),
    correctOption: 'b', explanation: 'Maintaining context during handoff ensures the customer doesn\'t have to repeat their issue, which is a major source of frustration.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'What was the resolution rate for Absa\'s chatbot "Abby"?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '52%' }, { id: 'b', text: '68%' }, { id: 'c', text: '82%' }, { id: 'd', text: '95%' }]),
    correctOption: 'c', explanation: 'Absa\'s "Abby" achieved an average resolution rate of 82% for customer conversations.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'Design a chatbot conversation flow for a customer reporting a lost debit card. Include at least 3 steps and one error recovery scenario.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include: identity verification, card blocking action, replacement options, error handling (e.g., customer changes mind, system unavailable). Should demonstrate understanding of both chatbot design principles and banking security requirements.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz3.id, question: 'Explain the four stages of how an AI chatbot processes a customer message in banking. What happens at each stage?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should describe: (1) Intent recognition (understanding what the customer wants), (2) Dialogue management (maintaining context and determining next action), (3) Response generation (producing the reply), (4) Action execution (performing the banking action). Should explain each stage with banking-specific examples.' }});

  console.log('Created quiz 3 with 10 questions');

  // ── QUIZ 4: NLP for Customer Queries ──
  const quiz4 = await prisma.quiz.create({ data: { lessonId: lesson4.id, title: lesson4.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'What is Named Entity Recognition (NER) used for in banking NLP?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Translating languages' }, { id: 'b', text: 'Identifying specific entities like amounts, names, and account numbers in text' }, { id: 'c', text: 'Generating chatbot responses' }, { id: 'd', text: 'Storing conversation history' }]),
    correctOption: 'b', explanation: 'NER identifies and categorizes specific entities in text — names, dates, monetary amounts, account numbers, and product names.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'What is code-switching in the context of African banking NLP?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Switching between different AI models' }, { id: 'b', text: 'Switching between languages within a single conversation' }, { id: 'c', text: 'Changing the chatbot\'s personality' }, { id: 'd', text: 'Switching between text and voice channels' }]),
    correctOption: 'b', explanation: 'Code-switching is the practice of switching between languages within a single conversation, common in multilingual African markets.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'What accuracy did GTBank achieve for intent classification in standard English?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '75%' }, { id: 'b', text: '84%' }, { id: 'c', text: '91%' }, { id: 'd', text: '97%' }]),
    correctOption: 'c', explanation: 'GTBank\'s NLP system achieved 91% intent classification accuracy in standard English.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'Why does financial terminology create ambiguity for NLP systems?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Because financial terms are too long' }, { id: 'b', text: 'Because words like "interest" and "credit" have multiple meanings in banking contexts' }, { id: 'c', text: 'Because financial terms are only used in formal writing' }, { id: 'd', text: 'Because NLP systems cannot process numbers' }]),
    correctOption: 'b', explanation: 'Financial terms often have multiple meanings — "interest" can mean savings interest, loan interest, or general interest — requiring context to disambiguate.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'What is sentiment analysis primarily used for in banking NLP?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Translating customer messages' }, { id: 'b', text: 'Detecting the emotional tone of customer messages for prioritization' }, { id: 'c', text: 'Generating marketing content' }, { id: 'd', text: 'Processing payment transactions' }]),
    correctOption: 'b', explanation: 'Sentiment analysis detects emotional tone (positive, negative, neutral, angry, frustrated) to prioritize and route customer interactions appropriately.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'How many historical customer interactions was GTBank\'s NLP system trained on?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '100,000' }, { id: 'b', text: '500,000' }, { id: 'c', text: '2 million' }, { id: 'd', text: '10 million' }]),
    correctOption: 'c', explanation: 'GTBank\'s NLP system was trained on 2 million historical customer interactions annotated for language identification.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'What was GTBank\'s intent classification accuracy for code-switching queries?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '65%' }, { id: 'b', text: '79%' }, { id: 'c', text: '82%' }, { id: 'd', text: '91%' }]),
    correctOption: 'c', explanation: 'GTBank achieved 82% intent classification accuracy for code-switching queries mixing languages.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'What are the four core NLP components used in banking customer service chatbots?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Tokenization, encryption, compression, storage' }, { id: 'b', text: 'Tokenization, entity recognition, intent classification, context management' }, { id: 'c', text: 'Translation, summarization, classification, generation' }, { id: 'd', text: 'Parsing, indexing, searching, ranking' }]),
    correctOption: 'b', explanation: 'The four core components are tokenization (breaking text into units), entity recognition (identifying specific details), intent classification (understanding purpose), and context management (tracking conversation state).', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'Analyze the query "my money don disappear from my account o" and classify its intent, sentiment, entities, and priority level.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should identify: Intent (fraud report or unauthorized transaction), Sentiment (negative/urgent), Entities (account, money/amount implied), Priority (high/critical). Should note the colloquial Nigerian English and explain how NLP handles non-standard language.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz4.id, question: 'Explain three challenges that African languages present for NLP systems in banking, and describe how banks can address each challenge.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should discuss: (1) Limited training data — addressed by transfer learning and crowdsourced data, (2) Dialect variation — addressed by region-specific models, (3) Code-switching — addressed by multilingual models. Should provide specific banking context for each challenge.' }});

  console.log('Created quiz 4 with 10 questions');

  // ── QUIZ 5: Sentiment Analysis in Customer Interactions ──
  const quiz5 = await prisma.quiz.create({ data: { lessonId: lesson5.id, title: lesson5.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'What is aspect-based sentiment analysis?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Analyzing sentiment of entire conversations' }, { id: 'b', text: 'Identifying sentiment toward specific aspects rather than overall message' }, { id: 'c', text: 'Measuring how fast customers express emotions' }, { id: 'd', text: 'Translating sentiment between languages' }]),
    correctOption: 'b', explanation: 'Aspect-based analysis identifies sentiment toward specific aspects — for example, positive sentiment toward mobile app design but negative sentiment toward login process.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'Why is sentiment analysis critical for customer interaction prioritization?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'It reduces call volume' }, { id: 'b', text: 'It helps route angry or frustrated customers to senior agents for appropriate handling' }, { id: 'c', text: 'It eliminates the need for human agents' }, { id: 'd', text: 'It automatically resolves all complaints' }]),
    correctOption: 'b', explanation: 'Sentiment analysis enables routing customers with high-intensity negative emotions to senior agents who can handle de-escalation and complex resolution.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'How many monthly interactions did Equity Bank Kenya analyze with sentiment analysis?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '500,000' }, { id: 'b', text: '1 million' }, { id: 'c', text: '3 million' }, { id: 'd', text: '10 million' }]),
    correctOption: 'c', explanation: 'Equity Bank Kenya analyzed over 3 million monthly interactions across all customer channels.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'What is intensity analysis in sentiment analysis?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Measuring the speed of emotional expression' }, { id: 'b', text: 'Measuring the strength of sentiment on a continuous scale' }, { id: 'c', text: 'Counting the number of emotional words' }, { id: 'd', text: 'Translating emotions between languages' }]),
    correctOption: 'b', explanation: 'Intensity analysis measures the strength of sentiment on a continuous scale — distinguishing "slightly annoyed" from "absolutely furious."', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'What were the top three sources of negative sentiment identified by Equity Bank?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'ATM downtime, mobile app crashes, internet banking' }, { id: 'b', text: 'ATM downtime (32%), unclear fee explanations (28%), slow loan processing (22%)' }, { id: 'c', text: 'Long wait times, rude staff, hidden fees' }, { id: 'd', text: 'Card fraud, system outages, branch closures' }]),
    correctOption: 'b', explanation: 'The top three sources were ATM downtime (32%), unclear fee explanations (28%), and slow loan processing (22%).', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'What was the improvement in complaint resolution times after Equity Bank implemented sentiment analysis?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '15%' }, { id: 'b', text: '25%' }, { id: 'c', text: '37%' }, { id: 'd', text: '50%' }]),
    correctOption: 'c', explanation: 'Equity Bank reported a 37% improvement in complaint resolution times after implementing sentiment analysis.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'How does sentiment analysis help with product and process improvement?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'By automatically fixing product issues' }, { id: 'b', text: 'By analyzing aggregate sentiment data to identify systemic issues affecting many customers' }, { id: 'c', text: 'By replacing quality assurance teams' }, { id: 'd', text: 'By generating product reviews' }]),
    correctOption: 'b', explanation: 'Aggregate sentiment analysis identifies systemic issues — for example, 78% of customers expressing negative sentiment about the loan process indicates a systemic problem.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'What are the four types of sentiment analysis discussed in this lesson?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Text, voice, video, image' }, { id: 'b', text: 'Polarity, emotion detection, aspect-based, intensity' }, { id: 'c', text: 'Positive, negative, neutral, mixed' }, { id: 'd', text: 'Word, sentence, paragraph, document' }]),
    correctOption: 'b', explanation: 'The four types are polarity analysis, emotion detection, aspect-based sentiment analysis, and intensity analysis.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'Design a three-tier response protocol for a bank based on sentiment scores, including specific actions for each tier.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should define three tiers (e.g., green/positive, amber/mildly negative, red/strongly negative). For each tier, should specify: routing (AI, junior agent, senior agent), response time target, resolution approach, and escalation criteria. Should demonstrate understanding of how sentiment data drives operational decisions.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz5.id, question: 'Explain why sentiment analysis must be culturally calibrated for African banking markets. What challenges arise when applying sentiment analysis trained primarily on Western English to African customer interactions?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should discuss: expression of frustration varies across cultures, African English expressions may be misinterpreted by Western-trained models, code-switching complicates sentiment analysis, cultural norms around directness affect expression, and local languages have unique emotional expressions. Should suggest mitigation strategies.' }});

  console.log('Created quiz 5 with 10 questions');

  // ── QUIZ 6: Fraud Detection and Prevention with AI ──
  const quiz6 = await prisma.quiz.create({ data: { lessonId: lesson6.id, title: lesson6.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'What is account takeover fraud?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Opening a new account with fake documents' }, { id: 'b', text: 'Gaining unauthorized access to a legitimate customer\'s account' }, { id: 'c', text: 'Stealing money from a bank vault' }, { id: 'd', text: 'Creating fake bank accounts' }]),
    correctOption: 'b', explanation: 'Account takeover occurs when a fraudster gains access to a legitimate customer\'s account through stolen credentials, social engineering, or SIM swap fraud.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'What was the reduction in false positive rates after First Bank Nigeria deployed AI fraud detection?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '15%' }, { id: 'b', text: '28%' }, { id: 'c', text: '35%' }, { id: 'd', text: '50%' }]),
    correctOption: 'c', explanation: 'First Bank Nigeria reduced false positive rates by 35% after deploying their AI fraud detection system.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'What approach do AI fraud detection systems use instead of binary approve/reject decisions?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Random selection' }, { id: 'b', text: 'Risk scoring with graduated responses based on risk level' }, { id: 'c', text: 'Always approve all transactions' }, { id: 'd', text: 'Human review of every transaction' }]),
    correctOption: 'b', explanation: 'AI systems use risk scoring with graduated responses — low-risk proceeds, medium-risk triggers additional verification, high-risk is blocked and reviewed.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'What percentage of consumers experienced a false positive fraud alert in the past year?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '15%' }, { id: 'b', text: '28%' }, { id: 'c', text: '43%' }, { id: 'd', text: '60%' }]),
    correctOption: 'c', explanation: 'Research found that 43% of consumers experienced a false positive fraud alert in the past year.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'What was the estimated fraud prevention value in First Bank Nigeria\'s first year of AI deployment?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '2 billion naira' }, { id: 'b', text: '5 billion naira' }, { id: 'c', text: '12 billion naira' }, { id: 'd', text: '25 billion naira' }]),
    correctOption: 'c', explanation: 'First Bank Nigeria\'s AI system prevented an estimated 12 billion naira in potential fraud losses in its first year.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'What is behavioral biometrics used for in fraud detection?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Analyzing customer spending patterns' }, { id: 'b', text: 'Verifying identity through typing patterns, navigation behavior, and device interactions' }, { id: 'c', text: 'Processing payment transactions' }, { id: 'd', text: 'Sending fraud alerts' }]),
    correctOption: 'b', explanation: 'Behavioral biometrics analyzes unique patterns like typing speed, mouse movements, and navigation behavior to verify identity and detect account takeover.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'What percentage increase in fraud detection did First Bank achieve with AI?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '22%' }, { id: 'b', text: '32%' }, { id: 'c', text: '42%' }, { id: 'd', text: '55%' }]),
    correctOption: 'c', explanation: 'First Bank detected 42% more fraudulent transactions with the AI system compared to the previous rule-based system.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'What is SIM swap fraud and how does AI help detect it?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Using a fake SIM card; AI detects fake signals' }, { id: 'b', text: 'Criminals transfer a victim\'s phone number to their SIM; AI detects unusual login patterns and device changes' }, { id: 'c', text: 'Cloning a bank card; AI detects cloned data' }, { id: 'd', text: 'Hacking a mobile app; AI detects software vulnerabilities' }]),
    correctOption: 'b', explanation: 'SIM swap fraud involves criminals transferring a victim\'s phone number to gain access to SMS-based authentication. AI detects the associated unusual login patterns.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'You are a customer care agent. A customer calls saying they noticed 3 transactions they didn\'t authorize totaling 250,000 naira. Walk through your step-by-step response process.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include: (1) Immediate acknowledgment and empathy, (2) Card blocking/secure action, (3) Transaction details gathering, (4) Fraud case creation, (5) Temporary credit or resolution timeline, (6) Security recommendations. Should demonstrate both procedural knowledge and customer empathy.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz6.id, question: 'Explain how supervised and unsupervised learning work differently in fraud detection. What are the advantages and limitations of each approach?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain: Supervised learning uses labeled data (known fraud cases) to learn patterns — good for known fraud types but cannot detect new fraud. Unsupervised learning identifies anomalies without labeled data — can detect new fraud types but may have more false positives. Should provide banking-specific examples of each.' }});

  console.log('Created quiz 6 with 10 questions');

  // ── QUIZ 7: KYC and AML Compliance Automation ──
  const quiz7 = await prisma.quiz.create({ data: { lessonId: lesson7.id, title: lesson7.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'What does KYC stand for?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Keep Your Cash' }, { id: 'b', text: 'Know Your Customer' }, { id: 'c', text: 'Key Your Code' }, { id: 'd', text: 'Keep Your Credit' }]),
    correctOption: 'b', explanation: 'KYC stands for Know Your Customer — regulations requiring banks to verify customer identity and assess risk.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'How much did Stanbic IBTC reduce account opening time with AI-powered KYC?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'From 3 days to 1 hour' }, { id: 'b', text: 'From 3 days to under 10 minutes' }, { id: 'c', text: 'From 1 week to 1 day' }, { id: 'd', text: 'From 2 weeks to 3 days' }]),
    correctOption: 'b', explanation: 'Stanbic IBTC reduced average account opening time from 3 days to under 10 minutes with AI-powered KYC.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'What is biometric verification used for in KYC?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Checking credit scores' }, { id: 'b', text: 'Verifying that the person matches the photo on their ID document' }, { id: 'c', text: 'Processing loan applications' }, { id: 'd', text: 'Sending transaction alerts' }]),
    correctOption: 'b', explanation: 'Biometric verification uses facial recognition, fingerprint scanning, or voice recognition to verify that the person matches their ID document photo.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'What was Stanbic IBTC\'s regulatory compliance accuracy with AI?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '95.5%' }, { id: 'b', text: '97.8%' }, { id: 'c', text: '99.7%' }, { id: 'd', text: '100%' }]),
    correctOption: 'c', explanation: 'Stanbic IBTC achieved 99.7% regulatory compliance accuracy with AI-powered KYC, compared to 94% with manual processes.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'What is liveness detection in biometric verification?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Checking if a customer is alive' }, { id: 'b', text: 'Ensuring the person is physically present and not using a photo or video of someone else' }, { id: 'c', text: 'Detecting if a bank account is active' }, { id: 'd', text: 'Monitoring transaction activity in real time' }]),
    correctOption: 'b', explanation: 'Liveness detection ensures the person is physically present and not using a photo, video, or deepfake of someone else.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'What is watchlist screening in KYC?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Checking if a customer is on social media' }, { id: 'b', text: 'Automatically checking customers against sanctions lists, PEP databases, and adverse media' }, { id: 'c', text: 'Monitoring customer spending habits' }, { id: 'd', text: 'Verifying customer addresses' }]),
    correctOption: 'b', explanation: 'Watchlist screening automatically checks new customers against international sanctions lists, PEP databases, and adverse media databases.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'How much did KYC-related customer complaints decrease at Stanbic IBTC?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '35%' }, { id: 'b', text: '48%' }, { id: 'c', text: '62%' }, { id: 'd', text: '78%' }]),
    correctOption: 'c', explanation: 'KYC-related customer complaints decreased by 62% after implementing AI-powered KYC.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'What is the main purpose of AML transaction monitoring?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Tracking customer satisfaction' }, { id: 'b', text: 'Analyzing transactions in real time to flag suspicious activity that may indicate money laundering' }, { id: 'c', text: 'Processing customer payments' }, { id: 'd', text: 'Generating account statements' }]),
    correctOption: 'b', explanation: 'AML transaction monitoring analyzes customer transactions in real time to flag patterns that may indicate money laundering.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'A customer calls frustrated because their international transfer has been held for 48 hours pending AML review. They need the money for a medical emergency. How do you handle this situation?', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should demonstrate: (1) Empathy for the urgency, (2) Explanation of why the hold exists (AML compliance), (3) Effort to expedite review where possible, (4) Alternative solutions (partial release, other funding options), (5) Clear timeline for resolution. Should balance regulatory compliance with customer needs.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz7.id, question: 'Explain the difference between KYC and AML in banking compliance. Why are both necessary?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain: KYC verifies customer identity and assesses risk (prevents opening accounts with fake identities). AML monitors ongoing transactions for suspicious activity (prevents money laundering and financial crime). Both are necessary because KYC addresses the entry point while AML addresses ongoing monitoring. Should provide examples of each.' }});

  console.log('Created quiz 7 with 10 questions');

  // ── QUIZ 8: Personalized Banking Experiences with AI ──
  const quiz8 = await prisma.quiz.create({ data: { lessonId: lesson8.id, title: lesson8.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'How much can personalization in banking increase revenue according to McKinsey research?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '2-5%' }, { id: 'b', text: '10-15%' }, { id: 'c', text: '25-30%' }, { id: 'd', text: '40-50%' }]),
    correctOption: 'b', explanation: 'McKinsey research shows that personalization in banking can increase revenue by 10-15% and improve customer satisfaction by 20-30%.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'What percentage of TymeBank customers cited personalized service as a key reason for choosing the bank?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '35%' }, { id: 'b', text: '52%' }, { id: 'c', text: '68%' }, { id: 'd', text: '82%' }]),
    correctOption: 'c', explanation: '68% of TymeBank customers cited personalized service as a key reason for choosing the bank.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'What was the improvement in product holdings for TymeBank customers who engaged with personalized insights?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '15% higher' }, { id: 'b', text: '25% higher' }, { id: 'c', text: '40% higher' }, { id: 'd', text: '60% higher' }]),
    correctOption: 'c', explanation: 'Customers who engaged with personalized insights had 40% higher product holdings than those who didn\'t.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'Which type of personalization tailors when, where, and how the bank communicates with each customer?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Product recommendations' }, { id: 'b', text: 'Communication personalization' }, { id: 'c', text: 'Service personalization' }, { id: 'd', text: 'Financial insights personalization' }]),
    correctOption: 'b', explanation: 'Communication personalization tailors the timing, channel, and format of bank communications based on each customer\'s preferences.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'What are the three AI capabilities that enable banking personalization?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Data collection, data storage, data deletion' }, { id: 'b', text: 'Data integration, pattern recognition, predictive modeling' }, { id: 'c', text: 'Data encryption, data compression, data transmission' }, { id: 'd', text: 'Data visualization, data reporting, data backup' }]),
    correctOption: 'b', explanation: 'The three capabilities are data integration (combining data sources), pattern recognition (identifying behavior patterns), and predictive modeling (forecasting future needs).', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'How much did churn decrease for TymeBank customers who engaged with personalized insights?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '10% lower' }, { id: 'b', text: '18% lower' }, { id: 'c', text: '25% lower' }, { id: 'd', text: '35% lower' }]),
    correctOption: 'c', explanation: 'Customers who engaged with personalized insights had 25% lower churn rates.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'What is financial insights personalization?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Sending customers their bank statements' }, { id: 'b', text: 'Providing personalized financial insights based on spending patterns' }, { id: 'c', text: 'Offering financial literacy courses' }, { id: 'd', text: 'Processing customer transactions' }]),
    correctOption: 'b', explanation: 'Financial insights personalization provides customers with AI-generated insights about their spending patterns, savings opportunities, and financial health.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'What was TymeBank\'s customer satisfaction score for personalized features?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '3.2 out of 5' }, { id: 'b', text: '3.8 out of 5' }, { id: 'c', text: '4.4 out of 5' }, { id: 'd', text: '4.9 out of 5' }]),
    correctOption: 'c', explanation: 'TymeBank\'s customer satisfaction scores for personalized features averaged 4.4 out of 5.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'Given a customer profile (28-year-old professional, 250K naira monthly salary, 500K savings, recent international transfers), design three personalized product recommendations and explain the reasoning behind each.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should recommend relevant products based on the profile (e.g., multi-currency account for international transfers, premium savings account, investment product). Each recommendation should be justified with specific profile characteristics and customer benefit.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz8.id, question: 'Explain the difference between personalization that feels helpful versus personalization that feels intrusive. How can banks ensure their personalization strategies respect customer boundaries?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should discuss: helpful personalization provides relevant value (product recommendations matching needs, timely financial insights), intrusive personalization feels invasive (excessive contact, irrelevant offers, over-sharing of data). Should address consent management, frequency controls, relevance thresholds, and customer control over personalization settings.' }});

  console.log('Created quiz 8 with 10 questions');

  // ── QUIZ 9: Voice AI and IVR Systems ──
  const quiz9 = await prisma.quiz.create({ data: { lessonId: lesson9.id, title: lesson9.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz9.id, question: 'What percentage of banking customer service interactions are phone-based in Africa?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '10-20%' }, { id: 'b', text: '20-30%' }, { id: 'c', text: '40-60%' }, { id: 'd', text: '70-80%' }]),
    correctOption: 'c', explanation: 'Phone calls continue to account for 40-60% of all banking customer service interactions in Africa.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz9.id, question: 'What percentage of customers hang up when encountering a complex IVR menu?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '25%' }, { id: 'b', text: '42%' }, { id: 'c', text: '67%' }, { id: 'd', text: '85%' }]),
    correctOption: 'c', explanation: 'Research shows that 67% of customers hang up when they encounter a complex IVR menu.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz9.id, question: 'How many calls did Standard Chartered\'s "Aura" handle in its first year?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '200,000' }, { id: 'b', text: '500,000' }, { id: 'c', text: '1.2 million' }, { id: 'd', text: '3 million' }]),
    correctOption: 'c', explanation: 'Standard Chartered\'s voice assistant "Aura" handled over 1.2 million calls in its first year.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz9.id, question: 'What was Aura\'s autonomous resolution rate?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '45%' }, { id: 'b', text: '58%' }, { id: 'c', text: '72%' }, { id: 'd', text: '88%' }]),
    correctOption: 'c', explanation: 'Aura achieved a 72% autonomous resolution rate for routine banking inquiries.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz9.id, question: 'What is Automatic Speech Recognition (ASR)?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Software that generates spoken responses' }, { id: 'b', text: 'Technology that converts spoken words into text' }, { id: 'c', text: 'A system for routing phone calls' }, { id: 'd', text: 'A tool for recording phone conversations' }]),
    correctOption: 'b', explanation: 'ASR converts the customer\'s spoken words into text for processing by NLU systems.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz9.id, question: 'How much did Aura reduce average call handling time for AI-resolved calls?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'From 8 minutes to 3 minutes' }, { id: 'b', text: 'From 4.5 minutes to 1.8 minutes' }, { id: 'c', text: 'From 6 minutes to 2 minutes' }, { id: 'd', text: 'From 10 minutes to 4 minutes' }]),
    correctOption: 'b', explanation: 'Aura reduced average call handling time from 4.5 minutes to 1.8 minutes for AI-resolved calls.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz9.id, question: 'What is real-time transcription used for in AI agent assist?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Recording calls for quality monitoring' }, { id: 'b', text: 'Providing live text transcriptions so agents can focus on the customer rather than taking notes' }, { id: 'c', text: 'Translating calls to other languages' }, { id: 'd', text: 'Analyzing call volume trends' }]),
    correctOption: 'b', explanation: 'Real-time transcription provides agents with live text transcriptions so they can focus on the customer rather than taking notes.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz9.id, question: 'What improvement in agent handling time did Aura provide through AI-assisted calls?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '10% reduction' }, { id: 'b', text: '18% reduction' }, { id: 'c', text: '25% reduction' }, { id: 'd', text: '35% reduction' }]),
    correctOption: 'c', explanation: 'Aura reduced average agent handling time by 25% for calls escalated to human agents.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz9.id, question: 'Design an AI agent assist workflow for handling a complex loan inquiry call. What AI tools would be available to the agent at each stage of the call?', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should describe: pre-call AI preparation (customer profile, previous interactions), during-call tools (real-time transcription, knowledge retrieval, suggested responses), and post-call automation (CRM updates, follow-up scheduling). Should demonstrate understanding of how AI supports rather than replaces human judgment.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz9.id, question: 'Compare the three generations of voice systems in banking (traditional IVR, speech-enabled IVR, conversational AI). What are the key differences in customer experience and capabilities?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should compare: Traditional IVR (DTMF/press-button navigation, rigid menus, high abandonment), Speech-enabled IVR (voice input, still menu-based, moderate improvement), Conversational AI (natural language understanding, flexible conversation, context maintenance). Should discuss customer experience impact for each generation.' }});

  console.log('Created quiz 9 with 10 questions');

  // ── QUIZ 10: Multilingual Customer Support with AI ──
  const quiz10 = await prisma.quiz.create({ data: { lessonId: lesson10.id, title: lesson10.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz10.id, question: 'How many distinct languages are spoken in Africa?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '500' }, { id: 'b', text: '1,000' }, { id: 'c', text: '2,000+' }, { id: 'd', text: '5,000+' }]),
    correctOption: 'c', explanation: 'Africa is home to over 2,000 distinct languages, making it the most linguistically diverse continent.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz10.id, question: 'What percentage of OPay users chose to interact in a language other than English?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '28%' }, { id: 'b', text: '42%' }, { id: 'c', text: '62%' }, { id: 'd', text: '78%' }]),
    correctOption: 'c', explanation: '62% of OPay users chose to interact in a language other than English through the multilingual chatbot.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz10.id, question: 'What was the improvement in digital banking adoption after OPay enabled multilingual support?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '15%' }, { id: 'b', text: '25%' }, { id: 'c', text: '35%' }, { id: 'd', text: '50%' }]),
    correctOption: 'c', explanation: 'Enabling multilingual support increased digital banking adoption among previously underserved customer segments by 35%.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz10.id, question: 'How many conversations did OPay\'s chatbot handle monthly?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '1 million' }, { id: 'b', text: '3 million' }, { id: 'c', text: '8 million' }, { id: 'd', text: '15 million' }]),
    correctOption: 'c', explanation: 'OPay\'s chatbot handled over 8 million conversations monthly across all supported languages.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz10.id, question: 'What is code-switching in the context of multilingual banking AI?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Switching between different AI models' }, { id: 'b', text: 'Customers switching between languages within a single conversation' }, { id: 'c', text: 'Translating documents between languages' }, { id: 'd', text: 'Switching between text and voice channels' }]),
    correctOption: 'b', explanation: 'Code-switching is when multilingual speakers switch between languages within a single conversation, common in African banking markets.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz10.id, question: 'What is the primary challenge for AI systems supporting African languages?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Complex grammar structures' }, { id: 'b', text: 'Limited training data compared to major world languages' }, { id: 'c', text: 'Too many speakers to serve' }, { id: 'd', text: 'Lack of digital infrastructure' }]),
    correctOption: 'b', explanation: 'Limited training data is the primary challenge — many African languages have far fewer digital resources than English, French, or Mandarin.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz10.id, question: 'What was OPay\'s average customer satisfaction score for non-English chatbot channels?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '3.2 out of 5' }, { id: 'b', text: '3.7 out of 5' }, { id: 'c', text: '4.0 out of 5' }, { id: 'd', text: '4.5 out of 5' }]),
    correctOption: 'c', explanation: 'Customer satisfaction for non-English chatbot channels averaged 4.0 out of 5, compared to 3.5 for English-only channels.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz10.id, question: 'Which languages did OPay\'s multilingual chatbot support?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'English, French, Arabic' }, { id: 'b', text: 'English, Yoruba, Hausa, Igbo, Pidgin English' }, { id: 'c', text: 'English, Swahili, Zulu, Xhosa' }, { id: 'd', text: 'English, Portuguese, Amharic' }]),
    correctOption: 'b', explanation: 'OPay supported English, Yoruba, Hausa, Igbo, and Pidgin English.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz10.id, question: 'Design a multilingual chatbot flow for a balance inquiry that starts in English and detects the customer switching to Swahili mid-conversation.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should demonstrate: language detection mechanism, seamless language switching without losing context, appropriate response in the detected language, and graceful handling of code-switching. Should include error scenarios and fallback options.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz10.id, question: 'Explain two strategies banks can use to address limited training data for low-resource African languages in AI systems.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should discuss strategies like: transfer learning (leveraging models trained on high-resource languages), crowdsourcing/local partnerships (collecting training data from native speakers), data augmentation techniques, and multilingual model approaches. Should explain how each strategy works and its limitations.' }});

  console.log('Created quiz 10 with 10 questions');

  // ── QUIZ 11: AI-Driven Customer Feedback Analysis ──
  const quiz11 = await prisma.quiz.create({ data: { lessonId: lesson11.id, title: lesson11.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz11.id, question: 'How many feedback items did KCB\'s platform process monthly?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '10,000' }, { id: 'b', text: '50,000' }, { id: 'c', text: '100,000' }, { id: 'd', text: '500,000' }]),
    correctOption: 'c', explanation: 'KCB\'s feedback intelligence platform processed over 100,000 feedback items monthly.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz11.id, question: 'What was the improvement in dispute-related customer satisfaction at KCB after implementing proactive status updates?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '22%' }, { id: 'b', text: '35%' }, { id: 'c', text: '47%' }, { id: 'd', text: '60%' }]),
    correctOption: 'c', explanation: 'Dispute-related customer satisfaction improved by 47% after KCB implemented proactive status updates.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz11.id, question: 'What is topic modeling in feedback analysis?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Creating customer personas' }, { id: 'b', text: 'Automatically identifying main themes in feedback without predefined categories' }, { id: 'c', text: 'Designing survey questions' }, { id: 'd', text: 'Calculating satisfaction scores' }]),
    correctOption: 'b', explanation: 'Topic modeling automatically discovers the main themes discussed in feedback without requiring predefined categories.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz11.id, question: 'What was the increase in KCB\'s Net Promoter Score after implementing the feedback platform?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '5 points' }, { id: 'b', text: '8 points' }, { id: 'c', text: '12 points' }, { id: 'd', text: '18 points' }]),
    correctOption: 'c', explanation: 'KCB\'s overall Net Promoter Score increased by 12 points after implementing the feedback intelligence platform.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz11.id, question: 'What was the top driver of customer dissatisfaction identified by KCB\'s feedback analysis?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'High fees' }, { id: 'b', text: 'Slow dispute resolution (14 days average) with poor communication' }, { id: 'c', text: 'Mobile app crashes' }, { id: 'd', text: 'Long branch queues' }]),
    correctOption: 'b', explanation: 'The top driver was the time required to resolve disputes (14 days) with lack of communication during the process.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz11.id, question: 'What is aspect-based analysis in feedback analysis?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Analyzing feedback from one channel' }, { id: 'b', text: 'Identifying sentiment toward specific aspects rather than overall message' }, { id: 'c', text: 'Counting the number of feedback items' }, { id: 'd', text: 'Measuring response time' }]),
    correctOption: 'b', explanation: 'Aspect-based analysis identifies sentiment toward specific aspects — like positive sentiment for mobile app design but negative sentiment for login process.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz11.id, question: 'How many survey responses might a large bank receive monthly?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '1,000' }, { id: 'b', text: '5,000' }, { id: 'c', text: '50,000+' }, { id: 'd', text: '500,000+' }]),
    correctOption: 'c', explanation: 'A single large bank might receive 50,000+ survey responses monthly, along with thousands of social media mentions and app reviews.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz11.id, question: 'What is trend detection in feedback analysis?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Predicting future fashion trends' }, { id: 'b', text: 'Identifying emerging issues before they become crises' }, { id: 'c', text: 'Measuring customer age demographics' }, { id: 'd', text: 'Tracking social media followers' }]),
    correctOption: 'b', explanation: 'Trend detection identifies emerging issues — like a sudden spike in complaints about a specific ATM — before they affect large numbers of customers.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz11.id, question: 'Create a feedback analysis report for 10 sample customer feedback items, categorizing each by channel, topic, sentiment, and priority.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should categorize each item with: channel (survey, social media, app review, etc.), topic (fees, app, service, etc.), sentiment (positive/negative/neutral), priority (low/medium/high). Should identify overall patterns and provide at least one actionable recommendation.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz11.id, question: 'Explain why analyzing call center transcripts is particularly valuable for identifying issues that don\'t appear in structured feedback surveys.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain: call transcripts contain unprompted, detailed feedback embedded within conversations. Customers mention issues incidentally while discussing other topics. Structured surveys only capture what the survey asks about, missing issues the bank didn\'t think to ask about. Should provide banking examples.' }});

  console.log('Created quiz 11 with 10 questions');

  // ── QUIZ 12: Predictive Analytics for Customer Needs ──
  const quiz12 = await prisma.quiz.create({ data: { lessonId: lesson12.id, title: lesson12.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz12.id, question: 'How many actionable predictions did Absa\'s platform generate daily?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '100,000' }, { id: 'b', text: '500,000' }, { id: 'c', text: '2 million' }, { id: 'd', text: '10 million' }]),
    correctOption: 'c', explanation: 'Absa\'s platform generated over 2 million actionable predictions daily across 8 million customers.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz12.id, question: 'What was the improvement in proactive service contact rates at Absa?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '15%' }, { id: 'b', text: '22%' }, { id: 'c', text: '31%' }, { id: 'd', text: '45%' }]),
    correctOption: 'c', explanation: 'Absa achieved a 31% improvement in proactive service contact rates.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz12.id, question: 'What is churn prediction in banking?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Predicting bank stock prices' }, { id: 'b', text: 'Identifying customers likely to leave the bank within a defined period' }, { id: 'c', text: 'Predicting loan defaults' }, { id: 'd', text: 'Forecasting branch traffic' }]),
    correctOption: 'b', explanation: 'Churn prediction identifies customers who are likely to leave the bank, enabling proactive retention interventions.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz12.id, question: 'What was Absa\'s reduction in customer churn from predictive analytics?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '10%' }, { id: 'b', text: '15%' }, { id: 'c', text: '22%' }, { id: 'd', text: '30%' }]),
    correctOption: 'c', explanation: 'Absa achieved a 22% reduction in customer churn through predictive analytics.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz12.id, question: 'What is next-best-action prediction?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Predicting the next stock to buy' }, { id: 'b', text: 'Determining the most valuable action the bank can take for each customer at any moment' }, { id: 'c', text: 'Predicting the next system outage' }, { id: 'd', text: 'Forecasting next quarter\'s revenue' }]),
    correctOption: 'b', explanation: 'Next-best-action prediction determines which product, service, or communication is most likely to result in a positive outcome for each customer.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz12.id, question: 'What is proactive balance alerting an example of?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Reactive customer service' }, { id: 'b', text: 'Proactive customer service using predictive analytics' }, { id: 'c', text: 'Marketing automation' }, { id: 'd', text: 'Fraud detection' }]),
    correctOption: 'b', explanation: 'Proactive balance alerting uses predictive analytics to alert customers before their balance falls below a threshold, preventing overdrafts.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz12.id, question: 'How many customers did Absa\'s predictive platform process?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '2 million' }, { id: 'b', text: '5 million' }, { id: 'c', text: '8 million' }, { id: 'd', text: '15 million' }]),
    correctOption: 'c', explanation: 'Absa\'s predictive platform processed data from 8 million customers.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz12.id, question: 'What was the increase in cross-sell conversion rates at Absa?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '8%' }, { id: 'b', text: '12%' }, { id: 'c', text: '15%' }, { id: 'd', text: '22%' }]),
    correctOption: 'c', explanation: 'Absa achieved a 15% increase in cross-sell conversion rates through predictive analytics.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz12.id, question: 'Design a proactive outreach campaign for 100 customers predicted to churn within 90 days. What specific actions would you take and why?', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include: segmentation (different actions for different churn drivers), personalized interventions (offers, relationship management, issue resolution), channel selection (phone, email, app notification), timing strategy, and success metrics. Should demonstrate understanding of proactive service principles.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz12.id, question: 'Compare proactive and reactive customer service approaches. What are the advantages and challenges of each, and why is the shift toward proactive service important for banks?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain: Reactive (responds to customer-initiated contacts, lower upfront cost, limited to known issues) vs. Proactive (anticipates needs before they become problems, higher upfront investment, prevents issues). Should discuss why proactive approach improves satisfaction, reduces churn, and creates revenue opportunities.' }});

  console.log('Created quiz 12 with 10 questions');

  // ── QUIZ 13: AI in Loan and Credit Customer Service ──
  const quiz13 = await prisma.quiz.create({ data: { lessonId: lesson13.id, title: lesson13.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz13.id, question: 'How many data points does Carbon\'s AI analyze per loan application?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '500' }, { id: 'b', text: '1,000' }, { id: 'c', text: '2,000+' }, { id: 'd', text: '5,000+' }]),
    correctOption: 'c', explanation: 'Carbon analyzes over 2,000 data points per loan application, including smartphone data, social media, and transaction history.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz13.id, question: 'How fast does Carbon\'s AI complete credit assessment?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '30 seconds' }, { id: 'b', text: '3 minutes' }, { id: 'c', text: '15 minutes' }, { id: 'd', text: '24 hours' }]),
    correctOption: 'b', explanation: 'Carbon\'s AI completes credit assessment in under 3 minutes, compared to days or weeks for traditional banks.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz13.id, question: 'What was Carbon\'s default rate compared to the industry average?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '8% vs 15-20% industry average' }, { id: 'b', text: '12% vs 20% industry average' }, { id: 'c', text: '5% vs 10% industry average' }, { id: 'd', text: '3% vs 8% industry average' }]),
    correctOption: 'a', explanation: 'Carbon achieved a default rate of approximately 8%, significantly below the 15-20% industry average for unsecured digital lending.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz13.id, question: 'What percentage of Carbon\'s customer inquiries does the chatbot resolve without human intervention?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '60%' }, { id: 'b', text: '72%' }, { id: 'c', text: '85%' }, { id: 'd', text: '95%' }]),
    correctOption: 'c', explanation: 'Carbon\'s in-app chatbot resolves 85% of customer queries without human intervention.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz13.id, question: 'What is pre-application guidance in AI-powered lending?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Processing loan applications' }, { id: 'b', text: 'Using AI to help customers understand borrowing options before formal application' }, { id: 'c', text: 'Collecting loan repayments' }, { id: 'd', text: 'Assessing credit risk after application' }]),
    correctOption: 'b', explanation: 'Pre-application guidance uses AI to analyze a customer\'s financial profile and provide personalized borrowing estimates before formal application.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz13.id, question: 'Why is alternative data important for credit assessment in Africa?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Because traditional data is too expensive' }, { id: 'b', text: 'Because many potential borrowers lack formal credit histories but have digital financial footprints' }, { id: 'c', text: 'Because regulators require it' }, { id: 'd', text: 'Because alternative data is always more accurate' }]),
    correctOption: 'b', explanation: 'Many African borrowers lack formal credit histories but have extensive digital financial footprints (mobile money, utility payments) that can be analyzed.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz13.id, question: 'What was Carbon\'s customer satisfaction score for the loan process?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '3.5 out of 5' }, { id: 'b', text: '3.8 out of 5' }, { id: 'c', text: '4.2 out of 5' }, { id: 'd', text: '4.7 out of 5' }]),
    correctOption: 'c', explanation: 'Carbon\'s customer satisfaction with the loan process averages 4.2 out of 5.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz13.id, question: 'How does AI improve the decision communication stage of lending?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'By automatically denying all applications' }, { id: 'b', text: 'By providing specific, actionable explanations of credit decisions rather than generic responses' }, { id: 'c', text: 'By hiding the reasons for decisions' }, { id: 'd', text: 'By making decisions without explanation' }]),
    correctOption: 'b', explanation: 'AI can provide specific, actionable explanations — like explaining exactly why an application was declined and what the customer can do to improve.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz13.id, question: 'A customer asks why their loan application was declined. The AI has identified high debt-to-income ratio as the primary factor. Draft an empathetic, specific, and actionable response.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include: acknowledgment of disappointment, specific explanation (debt-to-income ratio at X%), actionable steps (pay down debt, reapply in Y months), and encouragement. Should demonstrate empathy while being honest about the decision.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz13.id, question: 'Explain how AI-powered collections differ from traditional collections approaches. What are the benefits for both the bank and the customer?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should discuss: AI identifies optimal timing/channel/approach, distinguishes between hardship and forgetfulness, routes hardship cases to support programs. Benefits for bank: lower costs, better recovery rates. Benefits for customers: more respectful treatment, appropriate support, better outcomes.' }});

  console.log('Created quiz 13 with 10 questions');

  // ── QUIZ 14: Real-Time Issue Resolution with AI ──
  const quiz14 = await prisma.quiz.create({ data: { lessonId: lesson14.id, title: lesson14.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz14.id, question: 'What percentage of customers expect real-time issue resolution?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '35%' }, { id: 'b', text: '50%' }, { id: 'c', text: '64%' }, { id: 'd', text: '80%' }]),
    correctOption: 'c', explanation: 'Research found that 64% of customers expect companies to respond and resolve issues in real time.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz14.id, question: 'How many countries did Ecobank\'s AI resolution system cover?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '10' }, { id: 'b', text: '20' }, { id: 'c', text: '33' }, { id: 'd', text: '50' }]),
    correctOption: 'c', explanation: 'Ecobank\'s system operated across all 33 African countries where the bank has operations.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz14.id, question: 'What was Ecobank\'s automatic resolution rate?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '35%' }, { id: 'b', text: '45%' }, { id: 'c', text: '58%' }, { id: 'd', text: '72%' }]),
    correctOption: 'c', explanation: 'Ecobank\'s system automatically resolved 58% of all reported issues without human intervention.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz14.id, question: 'What was the average resolution time for AI-resolved issues at Ecobank?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '30 seconds' }, { id: 'b', text: '3.2 minutes' }, { id: 'c', text: '15 minutes' }, { id: 'd', text: '1 hour' }]),
    correctOption: 'b', explanation: 'AI-resolved issues had an average resolution time of 3.2 minutes, compared to 4.8 hours for human-resolved issues.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz14.id, question: 'How long did Ecobank\'s AI-resolved issues take versus human-resolved issues?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '3.2 minutes vs 2 hours' }, { id: 'b', text: '3.2 minutes vs 4.8 hours' }, { id: 'c', text: '5 minutes vs 24 hours' }, { id: 'd', text: '10 minutes vs 3 days' }]),
    correctOption: 'b', explanation: 'AI-resolved issues averaged 3.2 minutes while human-resolved issues averaged 4.8 hours.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz14.id, question: 'What was the customer satisfaction score for AI-resolved issues at Ecobank?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '3.5 out of 5' }, { id: 'b', text: '3.9 out of 5' }, { id: 'c', text: '4.4 out of 5' }, { id: 'd', text: '4.8 out of 5' }]),
    correctOption: 'c', explanation: 'Customer satisfaction for AI-resolved issues averaged 4.4 out of 5.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz14.id, question: 'What is intelligent ticket routing?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Randomly assigning tickets to agents' }, { id: 'b', text: 'Using AI to assign tickets based on issue type, customer priority, agent skills, and workload' }, { id: 'c', text: 'Routing all tickets to the same agent' }, { id: 'd', text: 'Manually assigning tickets by managers' }]),
    correctOption: 'b', explanation: 'Intelligent ticket routing uses AI to analyze multiple factors and assign each ticket to the optimal agent for fastest, best resolution.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz14.id, question: 'What is transaction failure detection in AI issue resolution?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Detecting failed login attempts' }, { id: 'b', text: 'Identifying failed transactions in real time and initiating appropriate resolution actions' }, { id: 'c', text: 'Monitoring system performance' }, { id: 'd', text: 'Sending customer notifications' }]),
    correctOption: 'b', explanation: 'Transaction failure detection identifies failed transactions as they occur and initiates resolution — retrying, releasing funds, or notifying the customer.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz14.id, question: 'Design a real-time issue resolution workflow for a customer whose international transfer has been pending for 24 hours. Include detection, investigation, and resolution steps.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include: automated detection of pending transfers beyond threshold, investigation (system check, correspondent bank status), resolution (expedite, return funds, or notify of delay), and customer communication throughout. Should demonstrate understanding of both technical and customer service aspects.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz14.id, question: 'Explain the three types of real-time issue detection discussed in this lesson. How does each type contribute to faster resolution?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should discuss: (1) System monitoring AI (detects performance issues across banking systems), (2) Transaction failure detection (identifies failed transactions immediately), (3) Customer behavior anomaly detection (identifies when customer behavior suggests a problem). Should explain how each enables faster resolution.' }});

  console.log('Created quiz 14 with 10 questions');

  // ── QUIZ 15: Data Privacy and Security in AI Banking ──
  const quiz15 = await prisma.quiz.create({ data: { lessonId: lesson15.id, title: lesson15.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz15.id, question: 'What does NDPA stand for in Nigeria?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Nigerian Digital Privacy Act' }, { id: 'b', text: 'Nigeria Data Protection Act' }, { id: 'c', text: 'National Data Privacy Authority' }, { id: 'd', text: 'Nigerian Data Processing Agency' }]),
    correctOption: 'b', explanation: 'NDPA stands for Nigeria Data Protection Act, establishing requirements for how banks must collect, process, store, and protect customer data.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz15.id, question: 'What was the increase in customer trust scores at Standard Bank after implementing their privacy framework?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '10%' }, { id: 'b', text: '15%' }, { id: 'c', text: '23%' }, { id: 'd', text: '30%' }]),
    correctOption: 'c', explanation: 'Standard Bank\'s customer trust scores related to data privacy increased by 23% after implementing the framework.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz15.id, question: 'What is federated learning?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'A method for collecting customer data' }, { id: 'b', text: 'Training AI models without centralizing data, helping address the tension between data minimization and AI effectiveness' }, { id: 'c', text: 'A data encryption technique' }, { id: 'd', text: 'A cloud computing service' }]),
    correctOption: 'b', explanation: 'Federated learning trains AI models without centralizing data, helping balance privacy requirements with AI effectiveness.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz15.id, question: 'What is the right to be forgotten in data privacy?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'The right to forget passwords' }, { id: 'b', text: 'The right to request deletion of personal data from an organization' }, { id: 'c', text: 'The right to opt out of marketing' }, { id: 'd', text: 'The right to access account balance' }]),
    correctOption: 'b', explanation: 'The right to be forgotten allows customers to request deletion of their personal data, which must include removal from AI training datasets.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz15.id, question: 'What was the number of privacy incidents at Standard Bank related to AI systems in the first 18 months?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '3 minor incidents' }, { id: 'b', text: '1 moderate incident' }, { id: 'c', text: 'Zero incidents' }, { id: 'd', text: '5 incidents' }]),
    correctOption: 'c', explanation: 'Standard Bank achieved zero privacy incidents related to AI systems in the first 18 months after implementing the framework.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz15.id, question: 'What is POPIA?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'A Nigerian banking regulation' }, { id: 'b', text: 'South Africa\'s Protection of Personal Information Act' }, { id: 'c', text: 'A Kenyan data protection law' }, { id: 'd', text: 'An international banking standard' }]),
    correctOption: 'b', explanation: 'POPIA is South Africa\'s Protection of Personal Information Act, establishing eight conditions for lawful data processing.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz15.id, question: 'Why is explainability challenging for complex AI models?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Because they use too much data' }, { id: 'b', text: 'Because deep learning models are inherently difficult to explain in human-readable terms' }, { id: 'c', text: 'Because they are too slow' }, { id: 'd', text: 'Because they require too much computing power' }]),
    correctOption: 'b', explanation: 'Complex deep learning models make decisions through millions of parameters, making it difficult to provide clear explanations for specific outcomes.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz15.id, question: 'What are the eight conditions of POPIA for lawful data processing?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Accountability, transparency, accuracy, security, consent, minimization, purpose, storage' }, { id: 'b', text: 'Accountability, processing limitation, purpose specification, further processing limitation, information quality, openness, security safeguards, data subject participation' }, { id: 'c', text: 'Consent, legitimate interest, contract, legal obligation, vital interests, public task, legitimate interests, international transfer' }, { id: 'd', text: 'Collection, processing, storage, sharing, deletion, access, correction, notification' }]),
    correctOption: 'b', explanation: 'POPIA\'s eight conditions are: accountability, processing limitation, purpose specification, further processing limitation, information quality, openness, security safeguards, and data subject participation.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz15.id, question: 'Create a data privacy compliance checklist for a banking customer service team using AI tools. Include at least 6 specific, actionable items.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include actionable items covering: data access controls, consent management, customer data handling procedures, breach response protocols, training requirements, and audit/compliance monitoring. Each item should be specific and implementable.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz15.id, question: 'Explain the tension between data minimization and AI effectiveness in banking. How can banks address this challenge while remaining compliant with regulations?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain: AI needs more data for better performance, but regulations require collecting only what\'s necessary. Should discuss mitigation strategies: federated learning, differential privacy, purpose-specific data collection, anonymization, and consent-based data sharing. Should reference specific regulations.' }});

  console.log('Created quiz 15 with 10 questions');

  // ── QUIZ 16: Measuring AI Customer Service Performance ──
  const quiz16 = await prisma.quiz.create({ data: { lessonId: lesson16.id, title: lesson16.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz16.id, question: 'How many KPIs did FNB South Africa track in their framework?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '15' }, { id: 'b', text: '25' }, { id: 'c', text: '40+' }, { id: 'd', text: '100+' }]),
    correctOption: 'c', explanation: 'FNB tracked over 40 metrics across four categories: customer experience, operational efficiency, AI quality, and business impact.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz16.id, question: 'What is a good containment rate range for banking chatbots?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '30-50%' }, { id: 'b', text: '50-65%' }, { id: 'c', text: '70-85%' }, { id: 'd', text: '90-100%' }]),
    correctOption: 'c', explanation: 'A good containment rate for banking chatbots is 70-85%. Below 70% suggests the AI cannot handle enough queries; above 85% may indicate insufficient escalation.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz16.id, question: 'What was the improvement in customer satisfaction at FNB over 18 months?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '15%' }, { id: 'b', text: '25%' }, { id: 'c', text: '35%' }, { id: 'd', text: '45%' }]),
    correctOption: 'c', explanation: 'FNB achieved a 35% improvement in customer satisfaction over 18 months using their KPI framework.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz16.id, question: 'What does CSAT measure?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Cost savings' }, { id: 'b', text: 'Customer satisfaction with a service interaction' }, { id: 'c', text: 'Agent productivity' }, { id: 'd', text: 'System uptime' }]),
    correctOption: 'b', explanation: 'CSAT (Customer Satisfaction Score) measures overall satisfaction with a service interaction, typically on a 1-5 scale.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz16.id, question: 'How much did FNB reduce cost per interaction?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '12%' }, { id: 'b', text: '18%' }, { id: 'c', text: '28%' }, { id: 'd', text: '40%' }]),
    correctOption: 'c', explanation: 'FNB achieved a 28% reduction in cost per interaction.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz16.id, question: 'What is First Contact Resolution (FCR)?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Resolving issues on the first call to the bank' }, { id: 'b', text: 'The percentage of issues resolved in the first interaction without requiring follow-up' }, { id: 'c', text: 'The first contact a customer makes with the bank' }, { id: 'd', text: 'The time to first response' }]),
    correctOption: 'b', explanation: 'FCR measures the percentage of issues resolved in the first interaction without requiring follow-up contacts.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz16.id, question: 'What improvement in FCR did FNB achieve?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '10%' }, { id: 'b', text: '15%' }, { id: 'c', text: '22%' }, { id: 'd', text: '30%' }]),
    correctOption: 'c', explanation: 'FNB achieved a 22% improvement in first contact resolution.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz16.id, question: 'What is the typical cost reduction of AI interactions versus human-only interactions?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '20-30%' }, { id: 'b', text: '40-50%' }, { id: 'c', text: '60-80%' }, { id: 'd', text: '90-95%' }]),
    correctOption: 'c', explanation: 'AI interactions typically cost 60-80% less than human-only interactions.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz16.id, question: 'Design a KPI dashboard for an AI-powered banking customer service operation. Define 8 key metrics with target, warning, and critical thresholds.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include metrics from customer experience (CSAT, NPS, CES, FCR), operational efficiency (containment rate, AHT, CPI), and AI quality (intent accuracy, response quality). Each metric should have realistic target, warning, and critical thresholds appropriate for banking.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz16.id, question: 'Explain why FNB categorizes their KPIs into four categories (customer experience, operational efficiency, AI quality, business impact) rather than using a single metric. What does each category tell you that the others don\'t?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain: customer experience (how customers feel), operational efficiency (how well resources are used), AI quality (how well the technology works), business impact (financial results). Should explain that focusing on only one category leads to suboptimal outcomes — e.g., high containment but low satisfaction means customers are stuck with bad AI responses.' }});

  console.log('Created quiz 16 with 10 questions');

  // ── QUIZ 17: Human-AI Collaboration in Banking Support ──
  const quiz17 = await prisma.quiz.create({ data: { lessonId: lesson17.id, title: lesson17.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz17.id, question: 'What percentage of customer inquiries did KCB\'s Tier 1 (AI-only) handle?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '45%' }, { id: 'b', text: '55%' }, { id: 'c', text: '65%' }, { id: 'd', text: '80%' }]),
    correctOption: 'c', explanation: 'KCB\'s Tier 1 (AI-only) handled 65% of inquiries — routine queries resolved entirely by chatbot.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz17.id, question: 'How much did agent productivity increase at KCB after implementing the collaboration model?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '15%' }, { id: 'b', text: '22%' }, { id: 'c', text: '35%' }, { id: 'd', text: '50%' }]),
    correctOption: 'c', explanation: 'Agent productivity increased by 35% — more value per agent-hour.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz17.id, question: 'What percentage of KCB\'s inquiries required Tier 4 (pure human-only) handling?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '1%' }, { id: 'b', text: '3%' }, { id: 'c', text: '8%' }, { id: 'd', text: '15%' }]),
    correctOption: 'b', explanation: 'Only 3% of inquiries required Tier 4 (pure human-only) handling for sensitive situations.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz17.id, question: 'What was the improvement in agent job satisfaction at KCB?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '10%' }, { id: 'b', text: '15%' }, { id: 'c', text: '22%' }, { id: 'd', text: '30%' }]),
    correctOption: 'c', explanation: 'Agent job satisfaction increased by 22% — agents reported less burnout and more engagement with meaningful work.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz17.id, question: 'Which tasks are best handled by humans in the human-AI collaboration model?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Balance inquiries and transaction history' }, { id: 'b', text: 'Complex complaint resolution, emotional situations, and ethical judgment calls' }, { id: 'c', text: 'Password resets and card blocking' }, { id: 'd', text: 'Branch location information' }]),
    correctOption: 'b', explanation: 'Humans excel at complex complaint resolution, emotional/sensitive situations, ethical judgment calls, and creative problem-solving.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz17.id, question: 'What are the four principles of effective human-AI collaboration?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Speed, accuracy, cost, volume' }, { id: 'b', text: 'Complementary strengths, seamless handoff, continuous learning, trust and transparency' }, { id: 'c', text: 'Automation, delegation, isolation, measurement' }, { id: 'd', text: 'Planning, execution, monitoring, reporting' }]),
    correctOption: 'b', explanation: 'The four principles are: complementary strengths, seamless handoff, continuous learning, and trust and transparency.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz17.id, question: 'What was the improvement in customer satisfaction at KCB?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '12%' }, { id: 'b', text: '18%' }, { id: 'c', text: '28%' }, { id: 'd', text: '35%' }]),
    correctOption: 'c', explanation: 'Customer satisfaction improved by 28% after implementing the human-AI collaboration model.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz17.id, question: 'Which skills become more valuable as AI handles more routine tasks?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Typing speed and data entry' }, { id: 'b', text: 'Emotional intelligence, complex problem-solving, and communication excellence' }, { id: 'c', text: 'Menu navigation and phone handling' }, { id: 'd', text: 'Product memorization and script reading' }]),
    correctOption: 'b', explanation: 'Emotional intelligence, complex problem-solving, communication excellence, and AI literacy become more valuable as AI handles routine tasks.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz17.id, question: 'Design a human-AI collaboration workflow for customer complaint handling. Identify which steps are AI-handled, human-handled, and collaborative.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should identify: AI-handled steps (initial contact, information gathering, categorization, status updates), human-handled steps (empathetic response, complex resolution, relationship recovery), and collaborative steps (investigation, solution design, follow-up). Should include handoff points and feedback loops.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz17.id, question: 'Explain why emotional intelligence becomes MORE valuable, not less, as AI handles more customer service tasks. Provide banking-specific examples.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain: AI handles rational, transactional interactions well but struggles with empathy, nuance, and emotional context. As AI handles routine tasks, the remaining human interactions are precisely the ones requiring emotional intelligence. Should provide examples like fraud victim support, bereavement-related account changes, and complaint de-escalation.' }});

  console.log('Created quiz 17 with 10 questions');

  // ── QUIZ 18: AI Training and Change Management for Bank Staff ──
  const quiz18 = await prisma.quiz.create({ data: { lessonId: lesson18.id, title: lesson18.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz18.id, question: 'What percentage of digital transformation failures are due to people issues?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '30%' }, { id: 'b', text: '50%' }, { id: 'c', text: '70%' }, { id: 'd', text: '90%' }]),
    correctOption: 'c', explanation: 'Research by McKinsey found that 70% of digital transformation failures are due to people issues, not technology problems.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz18.id, question: 'What was the increase in agent confidence at Standard Bank after AI training?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '65%' }, { id: 'b', text: '78%' }, { id: 'c', text: '89%' }, { id: 'd', text: '95%' }]),
    correctOption: 'c', explanation: '89% of agents reported confidence in working with AI tools after the training program.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz18.id, question: 'How much did agent productivity increase at Standard Bank after AI training?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '15%' }, { id: 'b', text: '22%' }, { id: 'c', text: '32%' }, { id: 'd', text: '45%' }]),
    correctOption: 'c', explanation: 'Agent productivity increased by 32% after the comprehensive AI training program.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz18.id, question: 'What is the most common concern staff have about AI implementation?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Technology is too complex' }, { id: 'b', text: 'Fear of job loss' }, { id: 'c', text: 'Salary reduction' }, { id: 'd', text: 'Longer working hours' }]),
    correctOption: 'b', explanation: 'Fear of job loss is the most common concern when AI is introduced in banking customer service.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz18.id, question: 'What are the five components of the ADKAR change management framework?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Plan, Execute, Monitor, Report, Close' }, { id: 'b', text: 'Awareness, Desire, Knowledge, Ability, Reinforcement' }, { id: 'c', text: 'Research, Design, Implement, Test, Launch' }, { id: 'd', text: 'Assess, Design, Develop, Implement, Evaluate' }]),
    correctOption: 'b', explanation: 'ADKAR stands for Awareness, Desire, Knowledge, Ability, and Reinforcement — five stages of individual change.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz18.id, question: 'How much did staff turnover decrease at Standard Bank after implementing the training program?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '5%' }, { id: 'b', text: '10%' }, { id: 'c', text: '15%' }, { id: 'd', text: '22%' }]),
    correctOption: 'c', explanation: 'Staff turnover decreased by 15% as agents reported higher job satisfaction in their evolved roles.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz18.id, question: 'What is AI literacy as a skill for customer service professionals?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Ability to write computer code' }, { id: 'b', text: 'Understanding how AI works, what it can and cannot do, and how to work effectively with AI tools' }, { id: 'c', text: 'Ability to repair AI hardware' }, { id: 'd', text: 'Knowledge of AI stock prices' }]),
    correctOption: 'b', explanation: 'AI literacy is understanding how AI works, its capabilities and limitations, and how to collaborate effectively with AI tools.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz18.id, question: 'How many weeks was Standard Bank\'s phased training curriculum?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '1 week' }, { id: 'b', text: '2 weeks' }, { id: 'c', text: '4 weeks' }, { id: 'd', text: '8 weeks' }]),
    correctOption: 'c', explanation: 'Standard Bank implemented a 4-week phased training curriculum with 2 hours per week.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz18.id, question: 'Design a comprehensive AI training program for 50 banking customer service agents, including timeline, methods, and success metrics.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include: phased timeline (foundation, tool-specific, skill development, ongoing), training methods (classroom, e-learning, hands-on, peer mentoring), assessment methods (tests, practical demonstrations), success metrics (confidence scores, productivity measures, satisfaction surveys). Should be realistic and actionable.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz18.id, question: 'Explain the concept of "trust and transparency" in human-AI collaboration. Why is it important and how can banks build it among their customer service staff?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should discuss: staff must understand AI capabilities/limitations, when to trust suggestions vs. override, AI must be transparent about confidence levels. Building trust: honest training about AI strengths/weaknesses, giving agents control over final decisions, celebrating AI-assisted successes, and providing ongoing education.' }});

  console.log('Created quiz 18 with 10 questions');

  // ── QUIZ 19: Case Studies: African Banking AI Success Stories ──
  const quiz19 = await prisma.quiz.create({ data: { lessonId: lesson19.id, title: lesson19.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz19.id, question: 'How many customers did Equity Bank Kenya serve across East Africa?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '5 million' }, { id: 'b', text: '10 million' }, { id: 'c', text: '15 million' }, { id: 'd', text: '25 million' }]),
    correctOption: 'c', explanation: 'Equity Bank Kenya serves over 15 million customers across East Africa.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz19.id, question: 'What was the increase in financial product adoption among underserved segments at Equity Bank?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '15%' }, { id: 'b', text: '25%' }, { id: 'c', text: '40%' }, { id: 'd', text: '55%' }]),
    correctOption: 'c', explanation: 'Equity Bank reported a 40% increase in financial product adoption among previously underserved customer segments.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz19.id, question: 'How many customers did TymeBank acquire within its first two years?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '1 million' }, { id: 'b', text: '3 million' }, { id: 'c', text: '6 million' }, { id: 'd', text: '10 million' }]),
    correctOption: 'b', explanation: 'TymeBank acquired over 3 million customers within its first two years.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz19.id, question: 'What was TymeBank\'s cost-to-income ratio compared to the industry average?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '45% vs 60-65% industry average' }, { id: 'b', text: '55% vs 65-70% industry average' }, { id: 'c', text: '65% vs 70-75% industry average' }, { id: 'd', text: '75% vs 80-85% industry average' }]),
    correctOption: 'b', explanation: 'TymeBank achieved a cost-to-income ratio of 55%, below the South African banking industry average of 65-70%.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz19.id, question: 'How many daily transactions did GTBank\'s AI system analyze?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '2 million' }, { id: 'b', text: '5 million' }, { id: 'c', text: '8 million' }, { id: 'd', text: '15 million' }]),
    correctOption: 'c', explanation: 'GTBank\'s AI system analyzed 8 million daily transactions across mobile, internet banking, POS, and ATM channels.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz19.id, question: 'How much did GTBank prevent in potential fraud losses in its first year?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '2.3 billion naira' }, { id: 'b', text: '5.5 billion naira' }, { id: 'c', text: '8.5 billion naira' }, { id: 'd', text: '12 billion naira' }]),
    correctOption: 'c', explanation: 'GTBank prevented an estimated 8.5 billion naira in potential fraud losses in its first year.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz19.id, question: 'How many African countries did Ecobank\'s AI system operate across?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '15' }, { id: 'b', text: '25' }, { id: 'c', text: '33' }, { id: 'd', text: '50' }]),
    correctOption: 'c', explanation: 'Ecobank\'s AI system operated across all 33 African countries where the bank has operations.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz19.id, question: 'How many languages did Ecobank\'s AI chatbot support?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '5' }, { id: 'b', text: '8' }, { id: 'c', text: '12 African languages plus English and French' }, { id: 'd', text: '20' }]),
    correctOption: 'c', explanation: 'Ecobank supported 12 African languages in addition to English and French.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz19.id, question: 'Based on the case studies, identify three common patterns of successful AI implementation in African banking and explain why each is important.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should identify at least three patterns from: start with high-impact use cases, invest in data infrastructure, design for local context, measure and iterate, invest in people, maintain human oversight. Should explain why each pattern contributes to success with specific examples.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz19.id, question: 'Compare the approaches of TymeBank (AI-native) and GTBank (retrofitting AI). What are the advantages and challenges of each approach? Which would you recommend for a traditional African bank?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should compare: TymeBank (built AI into foundation, cleaner architecture, no legacy constraints, but required significant upfront investment) vs. GTBank (retrofit AI onto existing systems, leveraged existing customer base, but faced integration challenges). Should provide reasoned recommendation considering bank size, resources, and customer base.' }});

  console.log('Created quiz 19 with 10 questions');

  // ── QUIZ 20: Building Your AI-Powered Banking Career ──
  const quiz20 = await prisma.quiz.create({ data: { lessonId: lesson20.id, title: lesson20.title } });
  await prisma.quizQuestion.create({ data: { quizId: quiz20.id, question: 'By what percentage did Sarah\'s salary increase after transitioning to AI Conversation Designer?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '50%' }, { id: 'b', text: '80%' }, { id: 'c', text: '120%' }, { id: 'd', text: '180%' }]),
    correctOption: 'c', explanation: 'Sarah\'s salary increased by 120% after transitioning from call center agent to AI Conversation Designer.', order: 1 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz20.id, question: 'What is the first step in building an AI-powered banking career?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Apply for AI jobs immediately' }, { id: 'b', text: 'Assess your current skills across the five key domains' }, { id: 'c', text: 'Buy expensive AI equipment' }, { id: 'd', text: 'Quit your current job' }]),
    correctOption: 'b', explanation: 'The first step is assessing your current skills across the five domains (technical AI literacy, banking knowledge, customer service, data literacy, digital tools) to identify development priorities.', order: 2 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz20.id, question: 'What are the five skill domains for AI-powered banking careers?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Coding, design, marketing, sales, management' }, { id: 'b', text: 'Technical AI literacy, banking domain knowledge, customer service excellence, data literacy, digital tool proficiency' }, { id: 'c', text: 'Reading, writing, math, science, history' }, { id: 'd', text: 'Leadership, teamwork, communication, time management, creativity' }]),
    correctOption: 'b', explanation: 'The five domains are: technical AI literacy, banking domain knowledge, customer service excellence, data literacy, and digital tool proficiency.', order: 3 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz20.id, question: 'What was the improvement in Sarah\'s job satisfaction after transitioning to AI Conversation Designer?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'From 3/5 to 4.0/5' }, { id: 'b', text: 'From 3/5 to 4.5/5' }, { id: 'c', text: 'From 3/5 to 4.8/5' }, { id: 'd', text: 'From 2/5 to 4.2/5' }]),
    correctOption: 'c', explanation: 'Sarah\'s job satisfaction increased from 3/5 to 4.8/5 after her career transition.', order: 4 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz20.id, question: 'Which career path combines customer service domain knowledge with UX design skills?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'AI Customer Service Manager' }, { id: 'b', text: 'Conversation Designer' }, { id: 'c', text: 'AI Trainer and Quality Analyst' }, { id: 'd', text: 'AI Ethics and Compliance Officer' }]),
    correctOption: 'b', explanation: 'The Conversation Designer path combines customer service domain knowledge with UX design, linguistics, and AI understanding.', order: 5 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz20.id, question: 'What is personal branding in the context of AI banking careers?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Creating a logo for your bank' }, { id: 'b', text: 'Building your reputation, expertise, and visibility in the field' }, { id: 'c', text: 'Designing bank products' }, { id: 'd', text: 'Managing social media accounts' }]),
    correctOption: 'b', explanation: 'Personal branding is building your reputation, expertise, and visibility through thought leadership, networking, certification, and portfolio development.', order: 6 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz20.id, question: 'What was the unique qualification that positioned Amina for the AI Ethics role?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Her coding skills' }, { id: 'b', text: 'Her compliance background combined with proactive AI ethics learning' }, { id: 'c', text: 'Her marketing experience' }, { id: 'd', text: 'Her technical support skills' }]),
    correctOption: 'b', explanation: 'Amina\'s compliance background combined with her proactive initiative to understand AI ethics positioned her uniquely for the role.', order: 7 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz20.id, question: 'Which of these is NOT one of the four career progression paths discussed?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Customer Service to AI Customer Service Manager' }, { id: 'b', text: 'Customer Service to Conversation Design' }, { id: 'c', text: 'Customer Service to AI Hardware Engineering' }, { id: 'd', text: 'Customer Service to AI Ethics and Compliance' }]),
    correctOption: 'c', explanation: 'The four paths are: AI Customer Service Manager, Conversation Design, AI Quality and Training, and AI Ethics and Compliance. AI Hardware Engineering was not discussed.', order: 8 }});
  await prisma.quizQuestion.create({ data: { quizId: quiz20.id, question: 'Create a 90-day action plan for transitioning from a customer service agent to an AI-augmented customer service role. Include specific learning activities, networking goals, and career milestones.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'Should include: 30-day goals (foundation learning, AI literacy), 60-day goals (tool-specific skills, project work), 90-day goals (portfolio development, networking, role transition). Should be specific and measurable with clear deliverables.' }});
  await prisma.quizQuestion.create({ data: { quizId: quiz20.id, question: 'Why do uniquely human capabilities — empathy, creativity, ethical judgment — become MORE valuable in an AI-powered banking environment? Provide banking-specific examples.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Should explain: AI excels at data processing and routine tasks but cannot replicate genuine empathy, creative problem-solving, or ethical judgment. As AI handles routine work, the remaining human interactions require these capabilities. Should provide banking examples: bereavement support, complex complaint resolution, regulatory discretion, and relationship building.' }});

  console.log('Created quiz 20 with 10 questions');

  // ═══════════════════════════════════════════════════════════════════════════
  // FINAL EXAM — 30 MC questions
  // ═══════════════════════════════════════════════════════════════════════════

  const exam = await prisma.finalExam.create({ data: {
    courseId: course.id,
    title: 'AI for Customer Care in Banking — Final Examination',
    description: 'Complete this proctored exam to earn your certificate. You must score at least 50% to pass.',
    durationMin: 60,
    passingScore: 50,
  }});

  const finalMC = [
    { q: 'What does NLP stand for in AI-powered customer service?', opts: [{id:'a',text:'Network Learning Protocol'},{id:'b',text:'Natural Language Processing'},{id:'c',text:'Neural Logic Programming'},{id:'d',text:'Natural Learning Process'}], ans: 'b' },
    { q: 'What is the primary purpose of sentiment analysis in banking customer service?', opts: [{id:'a',text:'Translating customer messages'},{id:'b',text:'Detecting emotional tone to prioritize and route interactions'},{id:'c',text:'Generating marketing content'},{id:'d',text:'Processing payment transactions'}], ans: 'b' },
    { q: 'What is the service recovery paradox?', opts: [{id:'a',text:'Customers prefer no problems over resolved problems'},{id:'b',text:'Customers with resolved problems are more loyal than those with no problems'},{id:'c',text:'Service quality always declines after recovery'},{id:'d',text:'Recovery from failure is impossible'}], ans: 'b' },
    { q: 'What is the typical containment rate for well-implemented banking chatbots?', opts: [{id:'a',text:'30-50%'},{id:'b',text:'50-65%'},{id:'c',text:'70-85%'},{id:'d',text:'90-95%'}], ans: 'c' },
    { q: 'What is Named Entity Recognition (NER) used for?', opts: [{id:'a',text:'Translating languages'},{id:'b',text:'Identifying specific entities like amounts, names, and account numbers'},{id:'c',text:'Generating chatbot responses'},{id:'d',text:'Storing conversation history'}], ans: 'b' },
    { q: 'What was the reduction in false positive rates after First Bank Nigeria deployed AI fraud detection?', opts: [{id:'a',text:'15%'},{id:'b',text:'28%'},{id:'c',text:'35%'},{id:'d',text:'50%'}], ans: 'c' },
    { q: 'What does KYC stand for in banking compliance?', opts: [{id:'a',text:'Keep Your Cash'},{id:'b',text:'Know Your Customer'},{id:'c',text:'Key Your Code'},{id:'d',text:'Keep Your Credit'}], ans: 'b' },
    { q: 'How much can personalization in banking increase revenue according to McKinsey?', opts: [{id:'a',text:'2-5%'},{id:'b',text:'10-15%'},{id:'c',text:'25-30%'},{id:'d',text:'40-50%'}], ans: 'b' },
    { q: 'What is Automatic Speech Recognition (ASR)?', opts: [{id:'a',text:'Software that generates spoken responses'},{id:'b',text:'Technology that converts spoken words into text'},{id:'c',text:'A system for routing phone calls'},{id:'d',text:'A tool for recording conversations'}], ans: 'b' },
    { q: 'How many distinct languages are spoken in Africa?', opts: [{id:'a',text:'500'},{id:'b',text:'1,000'},{id:'c',text:'2,000+'},{id:'d',text:'5,000+'}], ans: 'c' },
    { q: 'What is aspect-based sentiment analysis?', opts: [{id:'a',text:'Analyzing entire conversations'},{id:'b',text:'Identifying sentiment toward specific aspects rather than overall message'},{id:'c',text:'Measuring speed of emotional expression'},{id:'d',text:'Translating sentiment between languages'}], ans: 'b' },
    { q: 'What is churn prediction in banking?', opts: [{id:'a',text:'Predicting bank stock prices'},{id:'b',text:'Identifying customers likely to leave within a defined period'},{id:'c',text:'Predicting loan defaults'},{id:'d',text:'Forecasting branch traffic'}], ans: 'b' },
    { q: 'What is the right to be forgotten in data privacy?', opts: [{id:'a',text:'The right to forget passwords'},{id:'b',text:'The right to request deletion of personal data'},{id:'c',text:'The right to opt out of marketing'},{id:'d',text:'The right to access account balance'}], ans: 'b' },
    { q: 'What does CSAT measure?', opts: [{id:'a',text:'Cost savings'},{id:'b',text:'Customer satisfaction with a service interaction'},{id:'c',text:'Agent productivity'},{id:'d',text:'System uptime'}], ans: 'b' },
    { q: 'What is the first step in human-AI collaboration design?', opts: [{id:'a',text:'Implementing the AI system'},{id:'b',text:'Identifying which tasks are best handled by AI versus humans'},{id:'c',text:'Training all staff on AI tools'},{id:'d',text:'Measuring AI performance'}], ans: 'b' },
    { q: 'What is the most common concern staff have about AI implementation?', opts: [{id:'a',text:'Technology is too complex'},{id:'b',text:'Fear of job loss'},{id:'c',text:'Salary reduction'},{id:'d',text:'Longer working hours'}], ans: 'b' },
    { q: 'What was the estimated fraud prevention value in First Bank Nigeria\'s first year of AI deployment?', opts: [{id:'a',text:'2 billion naira'},{id:'b',text:'5 billion naira'},{id:'c',text:'12 billion naira'},{id:'d',text:'25 billion naira'}], ans: 'c' },
    { q: 'How much did Stanbic IBTC reduce account opening time with AI-powered KYC?', opts: [{id:'a',text:'From 3 days to 1 hour'},{id:'b',text:'From 3 days to under 10 minutes'},{id:'c',text:'From 1 week to 1 day'},{id:'d',text:'From 2 weeks to 3 days'}], ans: 'b' },
    { q: 'What is liveness detection in biometric verification?', opts: [{id:'a',text:'Checking if a customer is alive'},{id:'b',text:'Ensuring the person is physically present and not using a photo or video'},{id:'c',text:'Detecting active bank accounts'},{id:'d',text:'Monitoring transaction activity'}], ans: 'b' },
    { q: 'What percentage of customers expect real-time issue resolution?', opts: [{id:'a',text:'35%'},{id:'b',text:'50%'},{id:'c',text:'64%'},{id:'d',text:'80%'}], ans: 'c' },
    { q: 'What is federated learning?', opts: [{id:'a',text:'A method for collecting customer data'},{id:'b',text:'Training AI models without centralizing data'},{id:'c',text:'A data encryption technique'},{id:'d',text:'A cloud computing service'}], ans: 'b' },
    { q: 'What are the five components of the ADKAR change management framework?', opts: [{id:'a',text:'Plan, Execute, Monitor, Report, Close'},{id:'b',text:'Awareness, Desire, Knowledge, Ability, Reinforcement'},{id:'c',text:'Research, Design, Implement, Test, Launch'},{id:'d',text:'Assess, Design, Develop, Implement, Evaluate'}], ans: 'b' },
    { q: 'What is the key advantage of combining rule-based logic with AI in banking chatbots?', opts: [{id:'a',text:'It costs less to develop'},{id:'b',text:'AI handles understanding while rules ensure controlled, auditable action execution'},{id:'c',text:'It eliminates the need for human agents'},{id:'d',text:'It requires less training data'}], ans: 'b' },
    { q: 'What percentage of digital transformation failures are due to people issues?', opts: [{id:'a',text:'30%'},{id:'b',text:'50%'},{id:'c',text:'70%'},{id:'d',text:'90%'}], ans: 'c' },
    { q: 'What is the typical cost reduction of AI interactions versus human-only interactions?', opts: [{id:'a',text:'20-30%'},{id:'b',text:'40-50%'},{id:'c',text:'60-80%'},{id:'d',text:'90-95%'}], ans: 'c' },
    { q: 'How many monthly interactions did Equity Bank Kenya analyze with sentiment analysis?', opts: [{id:'a',text:'500,000'},{id:'b',text:'1 million'},{id:'c',text:'3 million'},{id:'d',text:'10 million'}], ans: 'c' },
    { q: 'What is code-switching in the context of African banking NLP?', opts: [{id:'a',text:'Switching between AI models'},{id:'b',text:'Switching between languages within a single conversation'},{id:'c',text:'Translating documents'},{id:'d',text:'Switching between channels'}], ans: 'b' },
    { q: 'What was Carbon\'s default rate compared to the industry average?', opts: [{id:'a',text:'8% vs 15-20%'},{id:'b',text:'12% vs 20%'},{id:'c',text:'5% vs 10%'},{id:'d',text:'3% vs 8%'}], ans: 'a' },
    { q: 'What is the primary challenge for AI systems supporting African languages?', opts: [{id:'a',text:'Complex grammar'},{id:'b',text:'Limited training data'},{id:'c',text:'Too many speakers'},{id:'d',text:'Lack of infrastructure'}], ans: 'b' },
  ];

  for (let i = 0; i < finalMC.length; i++) {
    const mq = finalMC[i];
    await prisma.finalExamQuestion.create({ data: {
      examId: exam.id, question: mq.q, type: 'MC',
      options: JSON.stringify(mq.opts), correctOption: mq.ans, order: i + 1
    }});
  }

  console.log('Created final exam with 30 MC questions');
  console.log('Done! AI for Customer Care in Banking course seeded successfully.');
}

main().catch(console.error).finally(() => prisma.$disconnect());
