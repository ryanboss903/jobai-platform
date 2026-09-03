import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const course = await prisma.course.findUnique({ where: { slug: 'sales-crm' } });
  if (!course) {
    console.error('Course not found');
    return;
  }

  // Clean up existing data
  const existingLessons = await prisma.lesson.findMany({
    where: { courseId: course.id },
    select: { id: true },
  });
  const lessonIds = existingLessons.map((l) => l.id);

  if (lessonIds.length > 0) {
    const existingQuizzes = await prisma.quiz.findMany({
      where: { lessonId: { in: lessonIds } },
      select: { id: true },
    });
    const quizIds = existingQuizzes.map((q) => q.id);

    if (quizIds.length > 0) {
      await prisma.quizQuestion.deleteMany({ where: { quizId: { in: quizIds } } });
    }

    await prisma.quiz.deleteMany({ where: { lessonId: { in: lessonIds } } });
  }

  const existingExam = await prisma.finalExam.findUnique({ where: { courseId: course.id } });
  if (existingExam) {
    await prisma.finalExamQuestion.deleteMany({ where: { examId: existingExam.id } });
    await prisma.finalExam.delete({ where: { courseId: course.id } });
  }

  await prisma.lesson.deleteMany({ where: { courseId: course.id } });

  console.log('Cleaned up existing data. Creating new lessons...');

  // ========================================
  // LESSON 1: Foundations of Professional Selling
  // ========================================
  const lesson1 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Foundations of Professional Selling',
      order: 1,
      durationMinutes: 30,
      content: `<h3>Introduction</h3>
<p>Professional selling is far more than simply convincing someone to buy a product or service. At its core, selling is about creating value for customers, solving problems, and building relationships that generate mutual benefit over time. Whether you are selling software solutions to a mid-sized enterprise in Lagos, agricultural inputs to farmers in rural Kenya, or consulting services to financial institutions in Johannesburg, the fundamental principles of professional selling remain the same. Understanding these foundations will transform how you approach every customer interaction and position you as a trusted advisor rather than a pushy salesperson.</p>

<p>The modern sales professional operates in an environment that demands empathy, strategic thinking, and deep product knowledge. Gone are the days when high-pressure tactics could sustain a career in sales. Today's buyers are informed, connected, and discerning. They conduct their own research online before engaging with a sales representative, and they expect the sales conversation to add genuine insight rather than simply repeat information they already know. This shift has elevated the role of the salesperson from a vendor to a consultant and problem-solver. In the African context, where trust is paramount and community networks drive business decisions, this consultative approach is especially powerful.</p>

<p>This lesson establishes the bedrock upon which your entire sales career will be built. We will explore what professional selling truly means, trace its historical evolution, examine the ethical frameworks that guide modern selling practices, and contextualize everything within the vibrant and diverse African marketplace. By the end of this lesson, you will have a clear understanding of why selling is one of the most rewarding careers available and how to approach it with integrity and purpose.</p>

<h3>What is Professional Selling?</h3>
<p>Professional selling is the process of identifying customer needs, presenting solutions that address those needs, and facilitating a mutually beneficial exchange. It is a deliberate, structured activity that requires preparation, skill, and ongoing development. Unlike casual or transactional selling, professional selling emphasizes long-term relationship building over short-term gains. A professional salesperson invests time in understanding the customer\'s business, challenges, goals, and decision-making process before ever making a recommendation.</p>

<p>The definition of professional selling has evolved significantly over the past several decades. In its earliest form, selling was primarily about persuasion and charm. The most successful salespeople were those who could talk anyone into anything. However, as markets matured and customers became more sophisticated, this approach became less effective. Today, professional selling is understood as a value-creation activity. The salesperson\'s role is to diagnose problems, prescribe solutions, and guide the customer through a decision-making process that results in a meaningful improvement to their business or life.</p>

<p>Consider the difference between a commodity seller and a professional selling consultant. A commodity seller might quote prices, process orders, and respond to customer inquiries. A professional selling consultant, on the other hand, proactively identifies opportunities the customer may not have considered, provides industry insights and benchmarks, anticipates potential objections, and constructs solutions that align with the customer\'s strategic objectives. This consultative approach is what separates professional selling from simple transactional exchange. It requires a deep commitment to understanding your customer\'s world and positioning yourself as a knowledgeable and trustworthy partner.</p>

<h3>History and Evolution of Sales</h3>
<p>The history of selling is as old as commerce itself. Ancient traders along the Silk Road, the trans-Saharan trade routes, and the bustling markets of Timbuktu and Great Zimbabwe were all engaged in selling. They understood the importance of knowing their customers, demonstrating the quality of their goods, and building trust that would lead to repeat business. These early merchants were the original professional salespeople, and many of the principles they practiced remain relevant today.</p>

<p>The modern sales profession began to take shape during the Industrial Revolution of the 18th and 19th centuries. As factories increased production capacity, companies needed people who could go out and find customers for the growing volume of goods. Traveling salespeople became a common sight, carrying samples from town to town. This era gave rise to the first formalized sales techniques, including the AIDA model (Attention, Interest, Desire, Action), which was developed in the late 19th century and is still taught in sales training programs today. The early 20th century saw the emergence of consumer goods companies like Procter and Gamble and Unilever, which built massive sales forces and pioneered many of the sales management practices we use today.</p>

<p>The latter half of the 20th century brought dramatic changes to the sales profession. The rise of the internet, customer relationship management software, and data analytics transformed how salespeople identified prospects, communicated with customers, and tracked their performance. The 21st century has seen further evolution with the emergence of social selling, inbound marketing, and artificial intelligence-powered sales tools. Throughout all these changes, one constant has remained: the importance of human connection and trust in the sales process. Technology is a powerful enabler, but it cannot replace the empathy, judgment, and creativity that a skilled salesperson brings to the relationship.</p>

<h3>Ethics in Selling</h3>
<p>Ethics in selling refers to the moral principles and standards that guide salespeople in their interactions with customers, employers, competitors, and society. Ethical selling is not just about avoiding illegal behavior such as fraud or misrepresentation. It goes much further, encompassing honesty, transparency, fairness, and a genuine commitment to acting in the customer\'s best interest. An ethical salesperson will tell a customer when a product is not the right fit, even if it means losing the sale. This long-term perspective builds trust and generates referrals that sustain a successful career over decades.</p>

<p>Common ethical challenges in selling include pressure to meet quotas, the temptation to exaggerate product capabilities, the handling of confidential customer information, and the treatment of competitors. Salespeople often face situations where short-term pressure conflicts with long-term integrity. For example, a salesperson who is under pressure to close a deal before the end of the quarter might be tempted to oversell features the customer does not need or make promises the company cannot keep. Ethical selling requires the discipline to resist these pressures and maintain standards that protect the customer and the company\'s reputation.</p>

<p>In the African business context, ethics in selling takes on additional dimensions. Many African markets are relationship-driven, where personal reputation and community standing play a significant role in business success. A salesperson who is known for honesty and fairness will find that their reputation precedes them, opening doors that might otherwise remain closed. Conversely, a salesperson who is perceived as dishonest or exploitative will find it extremely difficult to succeed, as word travels quickly through community and business networks. Building an ethical reputation is not just the right thing to do; it is also a sound business strategy in Africa.</p>

<h3>Professional Selling in the African Context</h3>
<p>Africa represents one of the most dynamic and diverse sales environments in the world. With 54 countries, thousands of languages and cultures, and a rapidly growing middle class, the continent offers enormous opportunities for sales professionals. From the tech hubs of Nairobi and Lagos to the mining industries of South Africa and the agricultural sectors of Ethiopia and Ghana, every industry and market requires skilled salespeople who understand local conditions and customer needs.</p>

<p>Several characteristics of the African market make professional selling skills particularly important. First, many African markets are characterized by limited information availability, which means customers often rely heavily on salespeople for education about products and services. This creates an opportunity for consultative selling that adds genuine value. Second, trust is paramount in African business relationships. Customers want to know that they are dealing with someone who is reliable, honest, and committed to their success. Third, the diversity of the African market means that salespeople must be adaptable and culturally sensitive. A selling approach that works in urban South Africa may not be effective in rural Nigeria or coastal Tanzania.</p>

<p>Furthermore, the African Continental Free Trade Area (AfCFTA) is creating new opportunities for cross-border trade and requiring sales professionals who can navigate multiple markets and regulatory environments. The rapid growth of mobile technology, with over 500 million smartphone users across the continent, is transforming how salespeople connect with customers, manage relationships, and close deals. Sales professionals who embrace these tools while maintaining the human touch that African customers value will be best positioned for success in this rapidly evolving marketplace.</p>

<h3>Career Paths in Sales</h3>
<p>A career in professional selling offers a wide range of opportunities across industries, company sizes, and geographic markets. Entry-level positions typically involve managing a territory, prospecting for new customers, and conducting sales presentations. As sales professionals develop their skills and track record, they can advance to roles with greater responsibility and earning potential, including senior account management, sales team leadership, and executive positions.</p>

<p>The earning potential in sales is significant, as most sales compensation structures include a base salary plus commission or bonus based on performance. This means that top-performing salespeople can earn substantially more than their peers in other functions. However, this earning potential is directly tied to performance, which means that success in sales requires discipline, resilience, and a commitment to continuous improvement. The skills developed in sales, including communication, negotiation, problem-solving, and relationship building, are also highly transferable to other careers, making sales an excellent foundation for a wide range of professional paths.</p>

<h3>Summary</h3>
<p>Professional selling is a disciplined, ethical, and rewarding career that requires deep customer understanding, strong relationship skills, and a commitment to creating value. The historical evolution of selling from ancient trade to modern consultative approaches demonstrates the enduring importance of trust and human connection. In the African context, where relationships and reputation are paramount, ethical selling practices are not just good ethics but good business. The diverse opportunities available in sales, combined with the transferable skills it develops, make it an excellent career choice for anyone willing to invest in their professional development.</p>`,
    },
  });

  // Lesson 1 Quiz
  const q1 = await prisma.quiz.create({
    data: { lessonId: lesson1.id, title: lesson1.title },
  });

  const l1Questions = [
    {
      question: 'What distinguishes professional selling from simple transactional exchange?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Higher commission rates' },
        { id: 'b', text: 'Consultative approach focused on long-term value creation' },
        { id: 'c', text: 'Selling only expensive products' },
        { id: 'd', text: 'Using more technology in the sales process' },
      ]),
      correctOption: 'b',
      explanation: 'Professional selling emphasizes consultative, value-based approaches and long-term relationships over short-term transactional gains.',
      order: 1,
    },
    {
      question: 'Which model, developed in the late 19th century, is still widely used in sales training?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'SWOT Analysis' },
        { id: 'b', text: 'Porter\'s Five Forces' },
        { id: 'c', text: 'AIDA (Attention, Interest, Desire, Action)' },
        { id: 'd', text: 'Balanced Scorecard' },
      ]),
      correctOption: 'c',
      explanation: 'The AIDA model was developed in the late 19th century and remains a foundational framework for structuring sales presentations.',
      order: 2,
    },
    {
      question: 'Why is ethical selling particularly important in African business contexts?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'African governments enforce stricter sales regulations' },
        { id: 'b', text: 'Relationship-driven markets mean reputation spreads quickly through networks' },
        { id: 'c', text: 'African customers are less forgiving of mistakes' },
        { id: 'd', text: 'Commission structures are lower in Africa' },
      ]),
      correctOption: 'b',
      explanation: 'In African business environments, personal reputation and community standing significantly influence business success.',
      order: 3,
    },
    {
      question: 'What shift has occurred in the modern sales professional\'s role?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'From consultant to vendor' },
        { id: 'b', text: 'From product specialist to generalist' },
        { id: 'c', text: 'From vendor to consultant and problem-solver' },
        { id: 'd', text: 'From relationship builder to transaction processor' },
      ]),
      correctOption: 'c',
      explanation: 'Modern buyers expect salespeople to add genuine insight and solve problems, shifting the role from simple vendor to trusted consultant.',
      order: 4,
    },
    {
      question: 'What does the African Continental Free Trade Area (AfCFTA) create for sales professionals?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Higher tariffs on imported goods' },
        { id: 'b', text: 'Reduced need for cross-border sales skills' },
        { id: 'c', text: 'New opportunities for cross-border trade requiring multi-market expertise' },
        { id: 'd', text: 'Elimination of all sales regulations across Africa' },
      ]),
      correctOption: 'c',
      explanation: 'AfCFTA is creating new opportunities for cross-border trade, requiring sales professionals who can navigate multiple markets.',
      order: 5,
    },
    {
      question: 'What is a key characteristic of commodity selling versus professional selling?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Commodity sellers focus on relationship building' },
        { id: 'b', text: 'Professional selling focuses on order processing' },
        { id: 'c', text: 'Commodity sellers quote prices and process orders; professionals diagnose and prescribe solutions' },
        { id: 'd', text: 'There is no meaningful difference between the two' },
      ]),
      correctOption: 'c',
      explanation: 'Commodity sellers focus on transactional activities, while professional selling consultants proactively identify opportunities and construct solutions.',
      order: 6,
    },
    {
      question: 'Why is trust particularly important in African sales environments?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'African customers are more suspicious than other markets' },
        { id: 'b', text: 'Limited information availability means customers rely on salespeople for education' },
        { id: 'c', text: 'Legal recourse is unavailable in African markets' },
        { id: 'd', text: 'African customers prefer online purchasing' },
      ]),
      correctOption: 'b',
      explanation: 'In many African markets, limited information availability means customers rely heavily on salespeople, making trust critical.',
      order: 7,
    },
    {
      question: 'What is the primary benefit of earning potential in sales compensation structures?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Guaranteed high income regardless of performance' },
        { id: 'b', text: 'Base salary is typically very high' },
        { id: 'c', text: 'Top performers can earn substantially more through commission and bonuses' },
        { id: 'd', text: 'Benefits are superior to other career paths' },
      ]),
      correctOption: 'c',
      explanation: 'Sales compensation typically includes base salary plus commission or bonus based on performance.',
      order: 8,
    },
    {
      question: 'Discuss the evolution of the sales profession from the Industrial Revolution to the 21st century. How has the role of technology changed the way salespeople interact with customers, and what human qualities remain essential?',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should mention the rise of traveling salespeople during the Industrial Revolution, the emergence of formalized sales techniques like AIDA, the impact of internet and CRM software in the late 20th century, and social selling/AI in the 21st century. Should emphasize that despite technological advances, empathy, judgment, creativity, and human connection remain irreplaceable.',
      order: 9,
    },
    {
      question: 'Explain why an ethical salesperson might tell a customer that a product is not the right fit. How does this behavior benefit the salesperson in the long run, especially in relationship-driven African markets?',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should explain that honesty builds trust and credibility, that lost short-term sales are offset by long-term loyalty and referrals, and that in relationship-driven African markets, reputation spreads through community and business networks.',
      order: 10,
    },
  ];

  for (const q of l1Questions) {
    await prisma.quizQuestion.create({
      data: { quizId: q1.id, ...q },
    });
  }

  console.log('Created Lesson 1 and quiz');

  // ========================================
  // LESSON 2: Understanding Customer Needs
  // ========================================
  const lesson2 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Understanding Customer Needs',
      order: 2,
      durationMinutes: 30,
      content: `<h3>Introduction</h3>
<p>Understanding customer needs is the single most critical skill in professional selling. Without a deep and accurate understanding of what your customer truly needs, you risk presenting solutions that miss the mark, eroding trust, and losing opportunities that could have been transformative for both parties. The ability to uncover, analyze, and respond to customer needs separates average salespeople from exceptional ones. It requires a combination of active listening, strategic questioning, empathy, and analytical thinking that takes time and practice to develop.</p>

<p>Many salespeople make the mistake of assuming they know what the customer needs based on surface-level conversations or their own experience. This assumption-driven approach is one of the most common reasons for lost deals and customer dissatisfaction. The customer\'s needs are often layered, complex, and not immediately obvious. A customer who says they need a cheaper solution may actually need a more reliable one. A customer who asks about features may actually be worried about implementation time or team adoption. Learning to look beneath the surface and understand the real drivers of customer behavior is essential for any sales professional who wants to succeed.</p>

<p>In the African market, understanding customer needs is complicated by diverse cultural norms, varying levels of technological sophistication, and different communication styles. A sales approach that works in one African market may not translate directly to another. This lesson will equip you with frameworks and techniques for uncovering customer needs in any context, with particular attention to the African business environment. You will learn how to listen actively, ask the right questions, qualify leads effectively, and build buyer personas that guide your selling strategy.</p>

<h3>Active Listening and Its Role in Selling</h3>
<p>Active listening is the practice of fully concentrating on what the customer is saying, understanding the complete message being communicated, and responding thoughtfully. It goes far beyond simply hearing words; it involves paying attention to tone, body language, pauses, and what is not being said. Active listening is one of the most powerful tools in a salesperson\'s arsenal because it demonstrates respect for the customer, builds rapport, and provides critical information that shapes your selling approach. When customers feel truly heard, they are more likely to trust you, share deeper insights about their challenges, and ultimately do business with you.</p>

<p>The practice of active listening involves several specific behaviors. First, give the customer your full attention. This means putting away your phone, closing your laptop, making appropriate eye contact, and focusing exclusively on the conversation. Second, use verbal acknowledgments such as "I understand," "That makes sense," and "Tell me more about that" to signal that you are engaged and interested. Third, paraphrase and summarize what the customer has said to confirm your understanding and demonstrate that you have been listening. For example, "If I understand correctly, your main challenge is..." Fourth, ask clarifying questions to fill in gaps and explore areas that need more detail. Fifth, resist the urge to interrupt or jump to solutions before the customer has finished explaining their situation.</p>

<p>In the African context, active listening is especially important because communication styles vary significantly across cultures. In some African cultures, direct disagreement is considered rude, so a customer who says "that sounds interesting" may actually mean they are not convinced. In other cultures, extended pleasantries and relationship-building conversations precede business discussions, and trying to rush to the point can damage the relationship. A salesperson who is attuned to these cultural nuances and practices active listening will pick up on these subtle cues and adjust their approach accordingly. Building the skill of active listening requires patience, practice, and a genuine curiosity about other people and their experiences.</p>

<h3>Needs Analysis Framework</h3>
<p>A needs analysis is a structured process for identifying and understanding the customer\'s problems, challenges, goals, and requirements. It typically involves several stages: initial discovery, deep-dive exploration, validation, and solution alignment. The goal is to build a comprehensive picture of the customer\'s situation that enables you to present a solution that genuinely addresses their needs. A well-executed needs analysis also helps the customer clarify their own thinking, which can be valuable in its own right.</p>

<p>The first stage of a needs analysis involves gathering basic information about the customer\'s business, industry, and current situation. This might include researching the company\'s website, annual reports, industry news, and social media presence before the meeting. During the initial discovery conversation, focus on understanding the customer\'s context: What industry are they in? How big is their organization? What are their strategic priorities? What does their competitive landscape look like? This information provides the foundation for a more targeted and relevant conversation.</p>

<p>The second stage involves deep-dive exploration of the customer\'s specific challenges and goals. This is where techniques like SPIN questioning become invaluable. The key is to move beyond surface-level statements and uncover the underlying causes, impacts, and implications of the customer\'s situation. For example, if a customer says they need to reduce costs, explore why cost reduction is a priority, what the financial impact has been, what they have tried so far, and what success would look like. The third stage involves validating your understanding with the customer, summarizing what you have learned, and confirming that your interpretation is accurate. The final stage involves connecting the customer\'s needs to the specific features and benefits of your solution, demonstrating a clear fit between what they need and what you offer.</p>

<h3>Buyer Personas</h3>
<p>A buyer persona is a semi-fictional representation of your ideal customer based on real data and informed assumptions about their demographics, behavior patterns, motivations, and goals. Buyer personas help salespeople understand their customers better, tailor their messaging and approach, and prioritize their time and resources on the most promising opportunities. Creating detailed buyer personas is a foundational activity for any sales team that wants to operate strategically and efficiently.</p>

<p>In B2B selling, there are typically multiple buyer personas involved in any purchase decision. These might include the economic buyer (the person who controls the budget), the technical buyer (the person who evaluates technical specifications), the user buyer (the person who will actually use the product), and the champion (the internal advocate who pushes for the purchase). Each of these personas has different concerns, priorities, and communication preferences. A successful salesperson identifies all the relevant personas and tailors their approach to address each one's specific needs and concerns.</p>

<p>For example, when selling a CRM system to a financial services company in Nigeria, the economic buyer (likely the CFO or CEO) will be focused on ROI, cost savings, and competitive advantage. The technical buyer (likely the IT director) will be concerned about integration, security, and scalability. The user buyers (sales managers and salespeople) will want to know about ease of use, mobile access, and reporting capabilities. The champion (perhaps a forward-thinking sales director) will need information and resources that help them build the internal case for the purchase. By understanding each persona and what matters most to them, you can craft presentations and proposals that speak directly to their priorities.</p>

<h3>SPIN Questioning and Pain Points</h3>
<p>SPIN questioning is a sales methodology developed by Neil Rackham based on research into over 35,000 sales calls. It consists of four types of questions designed to guide the customer through a logical progression from understanding their current situation to recognizing the need for change and the value of your solution. SPIN stands for Situation, Problem, Implication, and Need-payoff. This technique is particularly effective for complex, high-value sales where the customer needs to be convinced that change is necessary before they will consider a new solution.</p>

<p>Situation questions gather basic facts and context about the customer\'s current situation. Examples include: "How many sales representatives do you currently have?" "What CRM system are you using today?" "How long have you been in this market?" While situation questions are necessary, Rackham's research found that too many situation questions can be frustrating for customers, so use them judiciously. Problem questions explore the difficulties, dissatisfactions, and challenges the customer is experiencing. Examples include: "What challenges are you facing with your current process?" "How often do you lose deals due to slow response times?" "What aspects of your current system frustrate your team the most?" These questions help the customer articulate their problems and create a sense of urgency.</p>

<p>Implication questions explore the consequences and effects of the customer\'s problems, helping them understand the full impact of not taking action. Examples include: "What happens to your team's productivity when deals are delayed?" "How does that affect your quarterly revenue targets?" "What is the impact on customer satisfaction?" Implication questions are powerful because they help the customer see that their problems are more serious than they might have initially thought. Need-payoff questions explore the value and effectiveness of a solution, helping the customer articulate the benefits of solving their problem. Examples include: "How much time would your team save if they could automate those manual tasks?" "What would it mean for your business if you could reduce customer churn by 20%?" These questions get the customer thinking positively about the solution and build momentum toward a decision.</p>

<h3>Qualifying Leads</h3>
<p>Lead qualification is the process of determining whether a potential customer has the need, budget, authority, and timeline to make a purchase. Not every lead is a good fit for your product or service, and spending too much time on unqualified leads is one of the biggest sources of inefficiency in sales. A disciplined approach to lead qualification ensures that you focus your time and energy on the opportunities most likely to result in closed deals and satisfied customers.</p>

<p>The BANT framework (Budget, Authority, Need, Timeline) is one of the most widely used qualification methods. Budget assessment determines whether the prospect has the financial resources to invest in your solution. Authority assessment identifies whether you are speaking with the decision-maker or someone who can influence the decision. Need assessment confirms that the prospect has a genuine problem that your product or service can solve. Timeline assessment determines when the prospect plans to take action. In the African context, qualification also requires understanding cultural and organizational dynamics that may influence the decision-making process.</p>

<h3>Summary</h3>
<p>Understanding customer needs is the foundation of effective professional selling. Active listening builds trust and uncovers critical insights. A structured needs analysis ensures you address the right problems. Buyer personas help you tailor your approach to different stakeholders. SPIN questioning guides customers through a logical progression from problem recognition to solution value. Lead qualification ensures you focus on the most promising opportunities. Mastering these skills will make you a more effective and efficient sales professional in any market, including the diverse and dynamic African business landscape.</p>`,
    },
  });

  // Lesson 2 Quiz
  const q2 = await prisma.quiz.create({
    data: { lessonId: lesson2.id, title: lesson2.title },
  });

  const l2Questions = [
    {
      question: 'What does active listening involve beyond simply hearing words?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Taking detailed notes on everything the customer says' },
        { id: 'b', text: 'Paying attention to tone, body language, pauses, and what is not being said' },
        { id: 'c', text: 'Recording the conversation for later review' },
        { id: 'd', text: 'Asking as many questions as possible during the meeting' },
      ]),
      correctOption: 'b',
      explanation: 'Active listening involves paying attention to tone, body language, pauses, and what is not being said.',
      order: 1,
    },
    {
      question: 'In SPIN questioning, what does the "I" stand for?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Interest' },
        { id: 'b', text: 'Investigation' },
        { id: 'c', text: 'Implication' },
        { id: 'd', text: 'Implementation' },
      ]),
      correctOption: 'c',
      explanation: 'SPIN stands for Situation, Problem, Implication, and Need-payoff.',
      order: 2,
    },
    {
      question: 'What does the BANT framework stand for in lead qualification?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Brand, Authority, Network, Technology' },
        { id: 'b', text: 'Budget, Authority, Need, Timeline' },
        { id: 'c', text: 'Business, Analysis, Negotiation, Terms' },
        { id: 'd', text: 'Benchmark, Awareness, Nurture, Transfer' },
      ]),
      correctOption: 'b',
      explanation: 'BANT stands for Budget, Authority, Need, and Timeline.',
      order: 3,
    },
    {
      question: 'In a B2B sales context, who is typically the "economic buyer"?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'The person who will use the product daily' },
        { id: 'b', text: 'The person who evaluates technical specifications' },
        { id: 'c', text: 'The person who controls the budget and financial decisions' },
        { id: 'd', text: 'The internal advocate who pushes for the purchase' },
      ]),
      correctOption: 'c',
      explanation: 'The economic buyer controls the budget and has final financial authority.',
      order: 4,
    },
    {
      question: 'What is the main purpose of need-payoff questions in the SPIN methodology?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'To identify the customer\'s current challenges' },
        { id: 'b', text: 'To explore the consequences of inaction' },
        { id: 'c', text: 'To help the customer articulate the value and benefits of a solution' },
        { id: 'd', text: 'To gather basic facts about the customer\'s situation' },
      ]),
      correctOption: 'c',
      explanation: 'Need-payoff questions help the customer think positively about solutions and articulate the value of solving their problem.',
      order: 5,
    },
    {
      question: 'Why is a needs analysis important before presenting a solution?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'It makes the sales process take longer' },
        { id: 'b', text: 'It helps build a comprehensive picture of the customer\'s situation for targeted solutions' },
        { id: 'c', text: 'It is required by law in most countries' },
        { id: 'd', text: 'It allows you to show the customer how much you know' },
      ]),
      correctOption: 'b',
      explanation: 'A needs analysis builds a comprehensive understanding of the customer\'s situation.',
      order: 6,
    },
    {
      question: 'Why might a prospect who says "that sounds interesting" mean something different in certain African cultural contexts?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'They are speaking a different language' },
        { id: 'b', text: 'In some cultures, direct disagreement is considered rude, so indirect responses are common' },
        { id: 'c', text: 'They are too busy to listen carefully' },
        { id: 'd', text: 'They do not understand the product well enough' },
      ]),
      correctOption: 'b',
      explanation: 'In some African cultures, direct disagreement is considered impolite, so indirect responses are used.',
      order: 7,
    },
    {
      question: 'What is a common mistake salespeople make when trying to understand customer needs?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'They ask too many clarifying questions' },
        { id: 'b', text: 'They assume they know what the customer needs based on surface-level conversations' },
        { id: 'c', text: 'They spend too much time researching the customer\'s business' },
        { id: 'd', text: 'They listen too carefully to the customer' },
      ]),
      correctOption: 'b',
      explanation: 'A common mistake is assuming you know what the customer needs based on surface-level conversations.',
      order: 8,
    },
    {
      question: 'Explain the four stages of a needs analysis process. Why is the validation stage particularly important, and how might it differ across African markets?',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should identify the four stages: initial discovery, deep-dive exploration, validation, and solution alignment. Validation involves confirming understanding with the customer. In African markets, validation may need to account for indirect communication styles.',
      order: 9,
    },
    {
      question: 'A customer tells you they need to "cut costs." Using the SPIN questioning framework, describe how you would move this surface-level statement into a deeper understanding. Include at least one example question for each of the four SPIN categories.',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should demonstrate progression through all four SPIN categories with specific example questions for each. Should explain why each type of question is valuable.',
      order: 10,
    },
  ];

  for (const q of l2Questions) {
    await prisma.quizQuestion.create({
      data: { quizId: q2.id, ...q },
    });
  }

  console.log('Created Lesson 2 and quiz');

  // ========================================
  // LESSON 3: The Sales Process — Lead to Close
  // ========================================
  const lesson3 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'The Sales Process: Lead to Close',
      order: 3,
      durationMinutes: 35,
      content: `<h3>Introduction</h3>
<p>The sales process is the structured sequence of steps that a salesperson follows to move a prospect from initial contact to a closed deal and beyond. While every sale is unique and no two customer interactions are identical, having a defined process provides a framework that ensures consistency, efficiency, and quality in your selling activities. A well-defined sales process helps you know what to do next, what information to gather at each stage, and how to identify opportunities that are ready to advance and those that need more nurturing.</p>

<p>Think of the sales process as a roadmap for your customer interactions. Without a map, you might wander aimlessly, miss important steps, or lose track of where you are in the relationship. With a map, you can navigate complex sales cycles with confidence, knowing that you have a proven methodology to guide you. The sales process also provides a common language for sales teams, making it easier to collaborate, forecast, and manage performance. When everyone on the team follows the same process, managers can identify where deals are stuck, provide targeted coaching, and accurately predict revenue.</p>

<p>In this lesson, we will walk through each stage of the sales process in detail, from prospecting and qualifying to presenting, handling objections, closing, and following up. We will also discuss the concept of the sales pipeline, which is the visual representation of all your opportunities at different stages of the process. Understanding and managing your pipeline is essential for sales success, as it provides visibility into your future revenue and helps you allocate your time and resources effectively.</p>

<h3>Prospecting: Finding the Right Opportunities</h3>
<p>Prospecting is the first stage of the sales process, and it involves identifying potential customers who might benefit from your product or service. Prospecting is fundamentally about filling your pipeline with qualified opportunities. Without a steady flow of new prospects, your sales pipeline will eventually dry up, and your revenue will decline. Effective prospecting requires a combination of research, outreach, and relationship building, and it should be an ongoing activity, not something you do only when your pipeline is empty.</p>

<p>There are many prospecting techniques available to modern salespeople. Cold calling, while often maligned, remains an effective technique when done properly. The key to successful cold calling is thorough preparation, a clear value proposition, and the ability to quickly establish relevance and credibility. Cold emailing, particularly when personalized and targeted, can also be effective, especially for reaching decision-makers who are difficult to contact by phone. Social selling, which involves using social media platforms like LinkedIn to identify, connect with, and nurture prospects, has become increasingly important in recent years. Referral prospecting, where existing customers introduce you to potential new customers, is often the most effective method because it comes with built-in credibility.</p>

<p>In the African context, prospecting often relies heavily on personal networks, industry events, and community connections. Business networking events, trade shows, and industry conferences are valuable opportunities to meet potential customers and build relationships. In many African markets, word-of-mouth referrals are particularly powerful, as customers trust recommendations from people they know and respect. Building a strong personal brand and reputation in your industry will generate inbound interest and referrals over time.</p>

<h3>Qualifying: Ensuring Fit Before Investing Time</h3>
<p>Qualification is the process of determining whether a prospect is a good fit for your product or service. The BANT framework (Budget, Authority, Need, Timeline) provides a useful structure for qualification. However, qualification is not a one-time event; it is an ongoing process that continues throughout the sales cycle. As you learn more about the prospect, you should continually reassess whether they remain a qualified opportunity.</p>

<p>The purpose of qualification is to focus your time and resources on the opportunities most likely to result in closed deals. Research consistently shows that salespeople spend a disproportionate amount of time on deals that will never close. By qualifying rigorously early in the process, you can redirect that time toward more promising opportunities. Effective qualification also benefits the customer, as it ensures they are not wasting their time on a solution that doesn't fit their needs or budget.</p>

<p>A key aspect of qualification that is often overlooked is mutual fit. Qualification is not just about determining whether the prospect is a good fit for you; it is also about determining whether you are a good fit for the prospect. Selling to a customer who is not a good fit, whether due to budget constraints, technical requirements, or cultural misalignment, will likely result in a dissatisfied customer and potential damage to your reputation. In the African context, where relationships and reputation are paramount, this mutual fit assessment is especially important.</p>

<h3>Presenting: Demonstrating Value and Fit</h3>
<p>The presentation stage is where you demonstrate to the prospect how your product or service addresses their specific needs and delivers value. An effective presentation is not a generic product demo or a recitation of features and benefits. It is a tailored, compelling narrative that connects your solution to the prospect's unique situation, challenges, and goals. The best presentations make the prospect feel understood and show them a clear path to achieving their desired outcomes.</p>

<p>Preparation is critical for an effective presentation. Before the presentation, review everything you have learned about the prospect's needs, challenges, and priorities. Identify the key stakeholders who will be present and understand their individual concerns and interests. Structure your presentation to address the most important needs first and use specific examples, case studies, and data to support your claims. During the presentation, focus on benefits rather than features. Features describe what your product does; benefits describe what it does for the customer. In the African market, incorporating local case studies and testimonials can be particularly powerful, as they demonstrate that your solution has been successfully implemented in similar contexts.</p>

<h3>Handling Objections: Turning Resistance into Opportunity</h3>
<p>Objections are natural and expected in any sales process. In fact, a prospect who has no objections may not be genuinely engaged. Objections indicate that the prospect is thinking critically about your proposal and has concerns that need to be addressed before they can move forward. The key to handling objections effectively is to view them not as obstacles but as opportunities to demonstrate your expertise, address misunderstandings, and build deeper trust with the prospect.</p>

<p>Common objections fall into several categories: price objections (too expensive), timing objections (not the right time), need objections (don't see the value), authority objections (not the decision-maker), and competition objections (prefer another solution). Each type of objection requires a different response strategy, but all objections benefit from a common initial approach: listen fully, acknowledge the concern, ask clarifying questions, and respond thoughtfully. We will cover objection handling in much greater depth in Lesson 5, but at this stage of the sales process, it is important to understand that objections typically arise after the presentation and during the negotiation phase.</p>

<h3>Closing: Securing the Decision</h3>
<p>Closing is the stage of the sales process where you ask for the business and work to finalize the agreement. Many salespeople are uncomfortable with closing because they fear rejection or don't want to seem pushy. However, closing is a natural and necessary part of the sales process. If you have done a thorough job of understanding the customer\'s needs, presenting your solution, and handling objections, closing should feel like a logical next step rather than a high-pressure tactic.</p>

<p>There are several closing techniques that salespeople can use. The direct close involves simply asking for the business: "Are you ready to move forward?" The summary close involves summarizing all the benefits and agreements reached during the sales process and then asking for the decision. The alternative close involves offering the prospect a choice between two options, both of which result in a sale. The urgency close involves highlighting the consequences of delay. The most effective closing technique depends on the situation and the prospect's preferences. In some African markets, the decision-making process may involve multiple stakeholders and take longer than expected, requiring patience and persistence.</p>

<h3>Follow-Up: Securing Long-Term Success</h3>
<p>Follow-up is the often-neglected final stage of the sales process, and it is arguably the most important for long-term success. The follow-up stage begins immediately after the sale is closed and continues throughout the customer relationship. Effective follow-up ensures that the customer has a positive experience with your product or service, builds loyalty and trust, and creates opportunities for upselling, cross-selling, and referrals. Many salespeople make the mistake of disappearing after the deal is closed, only to resurface when they need something from the customer. This approach damages the relationship and misses valuable opportunities.</p>

<p>Immediate follow-up after closing should include a thank-you message, confirmation of the terms and next steps, and an introduction to any implementation or support teams. In the weeks following the close, check in regularly to ensure that the customer is satisfied, address any issues or concerns, and provide additional training or resources as needed. At the 30-day, 60-day, and 90-day marks, conduct formal check-ins to assess satisfaction, gather feedback, and identify opportunities for improvement. This systematic approach to follow-up demonstrates your commitment to the customer\'s success and sets the stage for a long-term relationship.</p>

<p>In the African context, follow-up is especially important because relationships are built over time and through repeated interactions. A single transaction does not make a relationship; it is the ongoing commitment to the customer\'s success that builds lasting partnerships. Regular follow-up also positions you as a trusted advisor who is invested in the customer\'s well-being, which generates referrals and repeat business. In many African cultures, hospitality and generosity are valued, so small gestures like checking in personally, remembering important dates, or sending seasonal greetings can have a significant impact on the relationship.</p>

<h3>The Sales Pipeline</h3>
<p>The sales pipeline is a visual representation of all your sales opportunities at different stages of the sales process. It provides a snapshot of your current opportunities and helps you forecast future revenue, identify bottlenecks, and allocate resources effectively. A well-managed pipeline gives you visibility into how many opportunities are in each stage, the total value of those opportunities, and the probability of closing each one.</p>

<p>Effective pipeline management requires discipline and regular attention. You should update your pipeline at least weekly, moving opportunities forward as they progress through the stages and removing deals that are no longer viable. Key metrics to track include the number of opportunities at each stage, the conversion rate between stages, the average time an opportunity spends at each stage, and the total value of opportunities in the pipeline compared to your quota or target. These metrics provide valuable insights into the health of your sales process and help you identify areas for improvement.</p>

<h3>Summary</h3>
<p>The sales process provides a structured framework for moving prospects from initial contact to closed deals and long-term customer relationships. Each stage, from prospecting and qualifying to presenting, handling objections, closing, and following up, serves a critical purpose and requires specific skills and techniques. The sales pipeline provides visibility into your opportunities and helps you manage your sales activities effectively. By mastering each stage of the sales process and adapting your approach to the specific needs and culture of each customer, you can build a sustainable and rewarding sales career.</p>`,
    },
  });

  // Lesson 3 Quiz
  const q3 = await prisma.quiz.create({
    data: { lessonId: lesson3.id, title: lesson3.title },
  });

  const l3Questions = [
    {
      question: 'What is the primary purpose of prospecting in the sales process?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Closing deals with existing customers' },
        { id: 'b', text: 'Identifying potential customers who might benefit from your product or service' },
        { id: 'c', text: 'Handling customer objections' },
        { id: 'd', text: 'Following up after a sale' },
      ]),
      correctOption: 'b',
      explanation: 'Prospecting involves identifying potential customers and filling the sales pipeline with qualified opportunities.',
      order: 1,
    },
    {
      question: 'Why is qualification considered an ongoing process rather than a one-time event?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because customers change their minds frequently' },
        { id: 'b', text: 'Because as you learn more about the prospect, you should continually reassess their fit' },
        { id: 'c', text: 'Because the sales process never ends' },
        { id: 'd', text: 'Because managers require regular updates' },
      ]),
      correctOption: 'b',
      explanation: 'Qualification is ongoing because new information may change the assessment of fit.',
      order: 2,
    },
    {
      question: 'What is the key difference between a feature and a benefit?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Features are more expensive than benefits' },
        { id: 'b', text: 'Features describe what the product does; benefits describe what it does for the customer' },
        { id: 'c', text: 'Benefits are always more important than features' },
        { id: 'd', text: 'Features are technical; benefits are emotional' },
      ]),
      correctOption: 'b',
      explanation: 'Features describe functionality while benefits describe the value or outcome the customer receives.',
      order: 3,
    },
    {
      question: 'Which closing technique involves offering the prospect a choice between two options, both resulting in a sale?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'The direct close' },
        { id: 'b', text: 'The summary close' },
        { id: 'c', text: 'The alternative close' },
        { id: 'd', text: 'The urgency close' },
      ]),
      correctOption: 'c',
      explanation: 'The alternative close presents two options, both resulting in a sale.',
      order: 4,
    },
    {
      question: 'What is the sales pipeline?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'A list of all past customers' },
        { id: 'b', text: 'A visual representation of all sales opportunities at different stages of the process' },
        { id: 'c', text: 'A document outlining your commission structure' },
        { id: 'd', text: 'A database of prospect contact information' },
      ]),
      correctOption: 'b',
      explanation: 'The sales pipeline is a visual representation of all opportunities at different stages.',
      order: 5,
    },
    {
      question: 'Why is follow-up especially important in African business contexts?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because African customers are less loyal' },
        { id: 'b', text: 'Because relationships are built over time through repeated interactions' },
        { id: 'c', text: 'Because follow-up is legally required' },
        { id: 'd', text: 'Because African customers have shorter attention spans' },
      ]),
      correctOption: 'b',
      explanation: 'In African business cultures, relationships are built over time through repeated interactions.',
      order: 6,
    },
    {
      question: 'Which prospecting method often comes with built-in credibility?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Cold calling' },
        { id: 'b', text: 'Cold emailing' },
        { id: 'c', text: 'Referral prospecting from existing customers' },
        { id: 'd', text: 'Social media advertising' },
      ]),
      correctOption: 'c',
      explanation: 'Referral prospecting comes with built-in credibility because the introduction is made by someone the prospect trusts.',
      order: 7,
    },
    {
      question: 'What is the main benefit of having a defined sales process for a sales team?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'It makes the sales process more complex' },
        { id: 'b', text: 'It ensures consistency, provides a common language, and enables better performance management' },
        { id: 'c', text: 'It eliminates the need for individual selling skills' },
        { id: 'd', text: 'It guarantees that every deal will close' },
      ]),
      correctOption: 'b',
      explanation: 'A defined sales process provides consistency, a common language, and enables better performance management.',
      order: 8,
    },
    {
      question: 'Describe the complete sales process from prospecting to follow-up. For each stage, explain what the salesperson\'s primary objective is. How might the length of time spent at each stage vary in different African markets?',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should cover all stages with objectives. Should note that qualifying and relationship-building stages may take longer in some African markets due to cultural emphasis on trust and rapport.',
      order: 9,
    },
    {
      question: 'Explain how effective pipeline management helps a salesperson forecast revenue and identify bottlenecks. What specific metrics should be tracked, and what actions might a salesperson take if they notice a bottleneck?',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should identify key pipeline metrics and describe actions for bottleneck resolution.',
      order: 10,
    },
  ];

  for (const q of l3Questions) {
    await prisma.quizQuestion.create({
      data: { quizId: q3.id, ...q },
    });
  }

  console.log('Created Lesson 3 and quiz');


  // ========================================
  // LESSON 4: Building Rapport and Trust
  // ========================================
  const lesson4 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Building Rapport and Trust',
      order: 4,
      durationMinutes: 30,
      content: `<h3>Introduction</h3>
<p>Rapport and trust are the invisible forces that make or break a sales relationship. You can have the best product, the most competitive pricing, and the most polished presentation, but if the customer does not trust you or feel a connection with you, they are unlikely to buy. Conversely, a salesperson who has built genuine rapport and trust with a customer can overcome product limitations, pricing challenges, and competitive pressure because the customer believes in the relationship and the salesperson\'s integrity. In the African business context, where relationships are the foundation of commerce, the ability to build rapport and trust is not just a nice-to-have skill; it is an absolute necessity for success.</p>

<p>Building rapport and trust is not about being charming, extroverted, or manipulative. It is about genuinely caring about the customer, demonstrating integrity, and consistently showing up as someone who can be relied upon. Trust is earned over time through a combination of competence (can you deliver on your promises?), character (do you act with integrity?), and connection (do you understand and care about the customer?). When all three elements are present, the relationship becomes resilient and productive, capable of weathering challenges and generating long-term value for both parties.</p>

<p>This lesson explores the art and science of building rapport and trust in professional selling. You will learn about the psychology of first impressions, the power of empathy and mirroring, the importance of credibility, and the principles of building long-term relationships. You will also learn how to navigate cultural sensitivities that are particularly relevant in the diverse African business landscape.</p>

<h3>The Psychology of First Impressions</h3>
<p>First impressions are formed within seconds of meeting someone, and they have a lasting impact on the entire relationship. Research in social psychology has shown that people make rapid judgments about others based on appearance, body language, tone of voice, and initial words. These judgments are often unconscious, but they influence how the other person perceives you and whether they are open to building a relationship with you. As a salesperson, understanding and managing first impressions is a critical skill that can significantly affect your success.</p>

<p>The key elements of a positive first impression include appearance, body language, and communication style. Dress appropriately for the context. In formal business settings, a well-fitted suit and professional grooming convey competence and respect. In more casual environments, neat, clean clothing that fits the culture is appropriate. Body language matters enormously. Stand or sit with good posture, make appropriate eye contact, offer a firm handshake (where culturally appropriate), smile genuinely, and lean slightly forward to show interest. Avoid crossing your arms, looking at your phone, or appearing distracted.</p>

<p>Your communication style in the first few minutes sets the tone for the entire interaction. Start with a warm, genuine greeting that uses the customer\'s name (if you know it). Express appreciation for their time. Ask an open-ended question to shift the focus to them rather than talking about yourself. In the African context, first impressions may also involve extended greetings and relationship-building conversation before any business is discussed. Respecting this cultural norm, rather than rushing to the point, demonstrates that you understand and value the customer\'s culture, which immediately builds rapport.</p>

<h3>Empathy and Mirroring</h3>
<p>Empathy is the ability to understand and share the feelings of another person. In sales, empathy means putting yourself in the customer\'s shoes, understanding their challenges from their perspective, and responding with genuine concern and helpfulness. Empathy is one of the most powerful tools for building rapport because it signals that you care about the customer as a person, not just as a source of revenue. When customers feel that you genuinely understand their situation, they are more likely to trust you and open up about their real needs and concerns.</p>

<p>Developing empathy requires active listening, curiosity, and a willingness to suspend judgment. When a customer describes a challenge, resist the urge to immediately jump to a solution. Instead, acknowledge their feelings and reflect back what you have heard. For example, "That sounds like a really frustrating situation. I can see why that would be a priority for you." This validation makes the customer feel heard and understood, which strengthens the relationship. Ask questions that explore the emotional dimensions of their challenges, not just the practical ones. "How does that impact your team's morale?" is a question that demonstrates empathy and deepens the conversation.</p>

<p>Mirroring is the subconscious imitation of another person's behavior, including their body language, speech patterns, and energy level. Research has shown that people who mirror each other feel more connected and rapport naturally develops. As a salesperson, you can use mirroring intentionally (but subtly) to build rapport. If the customer speaks slowly and calmly, adjust your pace to match. If they are energetic and enthusiastic, bring more energy to the conversation. If they lean forward, lean forward slightly. The key is to be natural and genuine; forced or exaggerated mirroring can feel manipulative and backfire.</p>

<h3>Building Credibility</h3>
<p>Credibility is the foundation of trust in professional selling. Customers need to believe that you are knowledgeable, competent, and reliable before they will trust you with their business. Credibility is built through a combination of expertise, consistency, transparency, and social proof. Unlike rapport, which can be established quickly, credibility is built over time through repeated demonstrations of your knowledge, reliability, and integrity.</p>

<p>Demonstrating expertise is one of the most effective ways to build credibility. This means knowing your product or service inside and out, understanding your customer\'s industry and competitive landscape, and being able to provide relevant insights and recommendations. Come to every meeting prepared, with data, case studies, and examples that support your recommendations. When you don't know something, admit it honestly and commit to finding the answer. Customers respect honesty far more than bluffing, and admitting uncertainty actually enhances your credibility because it demonstrates intellectual humility and integrity.</p>

<p>Consistency is another critical element of credibility. Do what you say you will do, when you said you would do it. If you promise to send information by a certain time, send it. If you commit to following up, follow up. If you make a mistake, own it and take corrective action. Consistency between your words and actions over time builds a track record that customers can rely on. Transparency also contributes to credibility. Be honest about your product's limitations, your company\'s policies, and any potential risks or challenges. Customers appreciate transparency because it helps them make informed decisions and reduces the anxiety of the unknown.</p>

<h3>Long-Term Relationship Building</h3>
<p>Building a long-term relationship with a customer requires a fundamentally different mindset than approaching each interaction as an isolated transaction. Long-term relationships are built on mutual investment, shared goals, and a commitment to ongoing value creation. When you invest in a long-term relationship, you shift from being a vendor who sells products to a partner who helps the customer succeed. This shift in positioning creates significant advantages: deeper customer loyalty, higher customer lifetime value, more referral opportunities, and greater resilience against competitive pressure.</p>

<p>Investing in a long-term relationship requires patience and genuine care for the customer\'s success. This means staying in touch between transactions, sharing relevant information and insights, celebrating the customer\'s successes, and being available when they need help, even when there is no immediate sale in it for you. In the African context, where business is deeply personal and relationships extend beyond the office, long-term relationship building often involves participating in community events, maintaining personal connections, and demonstrating care for the customer\'s family and well-being.</p>

<p>Long-term relationships also require the ability to navigate challenges and conflicts constructively. Every relationship encounters bumps in the road, whether it is a missed delivery, a product issue, or a misunderstanding. How you handle these challenges determines whether the relationship strengthens or weakens. Approach conflicts with a problem-solving mindset, take responsibility for your part, and work collaboratively to find a resolution. Customers often remember how you handled a problem more vividly than how you handled a smooth transaction, and a well-managed problem can actually strengthen the relationship.</p>

<h3>Cultural Sensitivity in Relationship Building</h3>
<p>Cultural sensitivity is the awareness and respect for cultural differences and the ability to adapt your behavior accordingly. In the African business context, cultural sensitivity is essential because Africa is home to thousands of distinct cultures, each with its own norms, values, and communication styles. A salesperson who is culturally insensitive, even unintentionally, can damage a relationship and lose an opportunity. Conversely, a salesperson who demonstrates genuine respect for and understanding of the customer\'s culture builds rapport and trust quickly.</p>

<p>Key areas of cultural sensitivity include communication styles, business etiquette, decision-making processes, and attitudes toward time. Communication styles vary widely across Africa. In some cultures, direct communication is valued, while in others, indirect communication is the norm. Business etiquette also varies. In some cultures, formal titles and greetings are important, while in others, a more casual approach is preferred. Decision-making processes differ significantly across cultures. In some African business contexts, decisions are made by consensus within a family or community group, which means the process takes longer but the resulting commitment is stronger.</p>

<h3>Summary</h3>
<p>Building rapport and trust is the foundation of successful professional selling, particularly in relationship-driven African markets. First impressions set the tone for the relationship and must be managed carefully. Empathy and mirroring create emotional connection and rapport. Credibility is built through expertise, consistency, transparency, and social proof. Long-term relationships require patience, genuine care, and the ability to navigate challenges constructively. Cultural sensitivity ensures that your relationship-building efforts are appropriate and effective across the diverse African business landscape. Mastering these skills transforms you from a salesperson into a trusted partner, which is the most valuable position in professional selling.</p>`,
    },
  });

  // Lesson 4 Quiz
  const q4 = await prisma.quiz.create({
    data: { lessonId: lesson4.id, title: lesson4.title },
  });

  const l4Questions = [
    {
      question: 'What are the three elements that contribute to trust in a sales relationship?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Price, speed, and convenience' },
        { id: 'b', text: 'Competence, character, and connection' },
        { id: 'c', text: 'Knowledge, experience, and charisma' },
        { id: 'd', text: 'Honesty, reliability, and friendliness' },
      ]),
      correctOption: 'b',
      explanation: 'Trust is built through competence (can you deliver?), character (do you act with integrity?), and connection (do you understand and care about the customer?).',
      order: 1,
    },
    {
      question: 'What is empathy in the context of professional selling?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Feeling sorry for the customer\'s problems' },
        { id: 'b', text: 'Understanding and sharing the feelings of another person' },
        { id: 'c', text: 'Agreeing with everything the customer says' },
        { id: 'd', text: 'Being more emotional during sales presentations' },
      ]),
      correctOption: 'b',
      explanation: 'Empathy is the ability to understand and share the feelings of another person, allowing you to genuinely understand the customer\'s perspective.',
      order: 2,
    },
    {
      question: 'What happens when you admit you don\'t know something during a sales conversation?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Your credibility is destroyed' },
        { id: 'b', text: 'The customer loses all trust in you' },
        { id: 'c', text: 'It actually enhances credibility by demonstrating honesty and intellectual humility' },
        { id: 'd', text: 'You should always bluff to maintain authority' },
      ]),
      correctOption: 'c',
      explanation: 'Admitting uncertainty honestly enhances credibility because it demonstrates intellectual humility and integrity, which customers respect more than bluffing.',
      order: 3,
    },
    {
      question: 'What is mirroring in sales?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Copying a competitor\'s sales approach' },
        { id: 'b', text: 'Subtly imitating another person\'s behavior to build rapport' },
        { id: 'c', text: 'Repeating the same sales pitch to every customer' },
        { id: 'd', text: 'Looking at yourself in a mirror before meetings' },
      ]),
      correctOption: 'b',
      explanation: 'Mirroring involves subtly imitating another person\'s body language, speech patterns, and energy level to create a sense of connection and rapport.',
      order: 4,
    },
    {
      question: 'Why is consistency important for building credibility?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because customers prefer predictable products' },
        { id: 'b', text: 'Because it creates a track record that customers can rely on' },
        { id: 'c', text: 'Because it makes the sales process faster' },
        { id: 'd', text: 'Because managers track consistency metrics' },
      ]),
      correctOption: 'b',
      explanation: 'Consistency between words and actions over time builds a reliable track record that customers can depend on, which is the foundation of credibility.',
      order: 5,
    },
    {
      question: 'How does long-term relationship building differ from transactional selling?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Long-term relationships focus on one-time sales' },
        { id: 'b', text: 'Transaction selling invests more in each customer' },
        { id: 'c', text: 'Long-term relationships involve mutual investment, shared goals, and ongoing value creation' },
        { id: 'd', text: 'There is no meaningful difference' },
      ]),
      correctOption: 'c',
      explanation: 'Long-term relationships are built on mutual investment, shared goals, and ongoing value creation, whereas transactional selling focuses on individual sales events.',
      order: 6,
    },
    {
      question: 'Why might extended greetings and relationship-building conversation be important in African business contexts?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because African business people are less focused on time' },
        { id: 'b', text: 'Because respecting cultural norms demonstrates understanding and values the customer\'s culture' },
        { id: 'c', text: 'Because it is legally required in African countries' },
        { id: 'd', text: 'Because African customers are more easily distracted' },
      ]),
      correctOption: 'b',
      explanation: 'Respecting cultural norms around greetings and relationship-building demonstrates cultural awareness and respect, which immediately builds rapport.',
      order: 7,
    },
    {
      question: 'What is one of the most effective ways to build credibility with a new customer?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Making big promises about what you can deliver' },
        { id: 'b', text: 'Demonstrating expertise and coming prepared with relevant data and case studies' },
        { id: 'c', text: 'Offering the lowest price in the market' },
        { id: 'd', text: 'Sending gifts before the first meeting' },
      ]),
      correctOption: 'b',
      explanation: 'Demonstrating expertise through preparation, data, and case studies is one of the most effective ways to build credibility with a new customer.',
      order: 8,
    },
    {
      question: 'Explain how the three elements of trust (competence, character, and connection) work together to build a strong sales relationship. Provide a specific example of how a salesperson might demonstrate each element in a customer interaction.',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should define each element: competence (delivering on promises, demonstrating expertise), character (acting with integrity, being honest), and connection (understanding and caring about the customer). Should provide a specific example for each: competence might involve knowing product details and industry trends; character might involve admitting a product limitation; connection might involve asking about the customer\'s personal challenges. Should explain how all three elements together create resilient trust.',
      order: 9,
    },
    {
      question: 'A salesperson is meeting with a potential customer from a different African country. Describe three specific ways the salesperson should demonstrate cultural sensitivity during the meeting. What mistakes might they make if they are not culturally aware, and how could these mistakes affect the relationship?',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should identify at least three specific areas of cultural sensitivity: communication style, business etiquette, decision-making processes, or attitudes toward time. Should provide concrete examples of appropriate behavior. Should identify potential mistakes and explain how cultural insensitivity can damage rapport and trust, potentially losing the opportunity entirely.',
      order: 10,
    },
  ];

  for (const q of l4Questions) {
    await prisma.quizQuestion.create({
      data: { quizId: q4.id, ...q },
    });
  }

  console.log('Created Lesson 4 and quiz');

  // ========================================
  // LESSON 5: Handling Objections and Negotiation
  // ========================================
  const lesson5 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Handling Objections & Negotiation',
      order: 5,
      durationMinutes: 35,
      content: `<h3>Introduction</h3>
<p>Objections and negotiations are inevitable in professional selling. No matter how compelling your product or how well you have understood the customer\'s needs, there will always be moments of resistance, concern, or disagreement that need to be addressed. Many salespeople view objections as obstacles to be overcome or battles to be won. However, the most effective salespeople view objections as opportunities to deepen understanding, demonstrate value, and strengthen the relationship. When handled skillfully, objections and negotiations are not obstacles to closing; they are the very process through which trust is built and deals are refined to create genuine value for both parties.</p>

<p>The African business context adds additional complexity to objection handling and negotiation. Cultural norms around directness, hierarchy, and relationship-building influence how objections are raised and how negotiations are conducted. In some African cultures, a customer may not voice their objection directly, instead hinting at concerns through indirect language or signals. In others, negotiations may involve extended discussions, multiple stakeholders, and a pace that may seem slow to outsiders but is essential for building the trust needed for a successful long-term partnership. Understanding these dynamics and adapting your approach is essential for navigating objections and negotiations effectively in the African marketplace.</p>

<p>This lesson provides a comprehensive framework for handling objections and negotiation in professional selling. You will learn to identify and categorize common objections, use the LAER framework to respond to them, distinguish between price and value, apply negotiation tactics that create win-win outcomes, and navigate the unique dynamics of negotiation in the African context. By the end of this lesson, you will have the skills and confidence to handle any objection or negotiation with professionalism and effectiveness.</p>

<h3>Common Objections in Selling</h3>
<p>Understanding the most common objections prepares you to respond effectively and reduces the anxiety that many salespeople feel when facing resistance. While every situation is unique, objections generally fall into several recognizable categories. Price objections are the most common and involve concerns about cost, budget constraints, or return on investment. Timing objections involve concerns about whether now is the right time to make a change. Need objections involve skepticism about whether the product or service will actually solve the problem. Authority objections involve questions about who has the power to make the decision. Competition objections involve a preference for another vendor or solution.</p>

<p>Price objections are particularly common in the African market, where budget constraints may be more pronounced and where buyers often seek the best possible deal. However, price objections are rarely just about the price itself. Often, they mask deeper concerns about value, risk, or priority. A customer who says "it's too expensive" may actually be saying "I'm not convinced of the value," "I don't have the budget allocated," or "I need to justify this expense to my boss." Understanding the real concern behind the price objection is essential for addressing it effectively.</p>

<p>Timing objections, such as "now is not a good time" or "let's revisit this next quarter," can be challenging because they often seem reasonable on the surface. However, timing objections frequently mask a lack of urgency or a reluctance to make a decision. Helping the customer understand the cost of delay and the benefits of acting now can often convert a timing objection into an opportunity to move forward. Need objections require you to dig deeper into the customer\'s current situation and demonstrate a clear gap between their current state and the desired outcome that your solution addresses.</p>

<h3>The LAER Framework</h3>
<p>The LAER framework is a structured approach to handling objections that stands for Listen, Acknowledge, Explore, and Respond. It is one of the most effective and widely used objection-handling methodologies because it ensures that you address the objection thoroughly and respectfully before moving to a response. Many salespeople make the mistake of responding to objections before fully understanding them, which leads to responses that miss the mark and damage credibility.</p>

<p>The first step, Listen, involves giving the customer your full attention while they express their objection. Do not interrupt, defend, or prepare your response while they are speaking. Instead, listen carefully to understand their concern completely. Pay attention not just to the words but to the tone, emotion, and underlying message. The customer\'s objection often contains important information about their priorities, fears, and decision-making criteria that will help you craft a more effective response.</p>

<p>The second step, Acknowledge, involves recognizing the validity of the customer\'s concern without necessarily agreeing with it. Acknowledgment signals that you have heard and understood their perspective, which reduces defensiveness and opens the door to productive dialogue. For example, "I understand your concern about the upfront investment" or "That's a valid point about the implementation timeline." Acknowledgment does not mean conceding the point; it means showing respect for the customer\'s perspective.</p>

<p>The third step, Explore, involves asking questions to understand the full scope and depth of the objection. The initial objection is often a surface-level expression of a deeper concern. By exploring with questions like "Can you tell me more about what's driving that concern?" or "How significant is that issue for your team?", you can uncover the real issue and address it more effectively. The fourth step, Respond, involves providing a thoughtful, well-informed response that addresses the root cause of the objection. Your response should be tailored to the specific concern, supported by evidence (data, case studies, testimonials), and presented in a way that helps the customer see a path forward.</p>

<h3>Price vs. Value: Reframing the Conversation</h3>
<p>The distinction between price and value is one of the most important concepts in objection handling and negotiation. Price is what the customer pays; value is what the customer gets. When a customer objects to price, they are often not objecting to the price itself but to the perceived relationship between price and value. If the value is clear and compelling, the price is rarely an issue. If the value is unclear or unconvincing, even a low price may seem too expensive. The key to handling price objections is to shift the conversation from price to value.</p>

<p>To effectively reframe the price conversation, you need to quantify the value your solution delivers. This requires understanding the customer\'s business well enough to calculate the financial impact of your solution. For example, if your CRM system saves each salesperson 5 hours per week on administrative tasks, and you are selling to a team of 20 salespeople with an average fully loaded cost of $30 per hour, the annual savings are approximately $156,000. If your solution costs $50,000 per year, the ROI is over 3x in the first year alone. Presenting value in these concrete financial terms makes the price comparison much more favorable.</p>

<p>In the African market, value reframing may also need to account for non-financial benefits such as improved customer relationships, enhanced reputation, compliance with regulations, or contribution to community development. For many African businesses, particularly those with strong social missions, these non-financial benefits can be as important as financial returns. Understanding what the customer values most and framing your solution in those terms is essential for overcoming price objections.</p>

<h3>Negotiation Tactics for Win-Win Outcomes</h3>
<p>Negotiation is the process of reaching an agreement that satisfies the needs of all parties involved. Effective negotiation is not about winning at the customer\'s expense; it is about finding creative solutions that create value for both parties. The best negotiations result in outcomes where both parties feel that they have achieved their objectives and that the agreement is fair and sustainable.</p>

<p>One of the most effective negotiation tactics is to focus on interests rather than positions. A position is what someone says they want; an interest is why they want it. By understanding the underlying interests of both parties, you can often find creative solutions that satisfy both sets of interests even when the initial positions seem incompatible. For example, a customer\'s position might be "I need a 20% discount." Their interest might be "I need to stay within my budget." If you cannot offer a 20% discount, you might offer a different payment structure, additional services, or a phased implementation that addresses their budget interest while maintaining your pricing integrity.</p>

<p>Another important tactic is to create value before claiming it. Before negotiating about how to divide the value, explore opportunities to increase the total value available to both parties. This might involve bundling additional services, extending the contract term, offering training or support, or finding other creative additions that increase the value for the customer while also benefiting your company. In the African context, negotiation often involves extended relationship-building and may include multiple rounds of discussion over an extended period. Patience is essential, as rushing the process can be perceived as disrespectful.</p>

<h3>Win-Win Negotiation Principles</h3>
<p>The foundation of win-win negotiation is the belief that there is enough value to be shared and that collaboration can create more value than competition. Key principles include preparation (knowing your own interests, the customer\'s interests, and the alternatives available to both parties), transparency (sharing relevant information openly), flexibility (being willing to explore multiple options), and fairness (ensuring that the outcome is perceived as equitable by both sides). Preparation is particularly important because it gives you confidence and options during the negotiation. If you know your best alternative to a negotiated agreement (BATNA), you can negotiate from a position of strength without being adversarial.</p>

<p>In the African business context, win-win negotiation is particularly important because of the emphasis on long-term relationships. A negotiation that results in one party feeling exploited or resentful will damage the relationship and may have negative consequences beyond the immediate transaction. In African markets, reputation spreads quickly, and a reputation for fair dealing is one of the most valuable assets a salesperson can have. By consistently pursuing win-win outcomes, you build a reputation that attracts customers and generates referrals, creating a virtuous cycle of success.</p>

<h3>Summary</h3>
<p>Handling objections and negotiation are essential skills in professional selling. Common objections include price, timing, need, authority, and competition concerns. The LAER framework provides a structured approach: Listen, Acknowledge, Explore, and Respond. Shifting the conversation from price to value reframes objections and helps customers see the true worth of your solution. Win-win negotiation principles create sustainable agreements that build long-term relationships. In the African context, cultural sensitivity, patience, and a focus on fairness are essential for navigating objections and negotiations successfully.</p>`,
    },
  });

  // Lesson 5 Quiz
  const q5 = await prisma.quiz.create({
    data: { lessonId: lesson5.id, title: lesson5.title },
  });

  const l5Questions = [
    {
      question: 'What does the LAER framework stand for in objection handling?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Listen, Argue, Explain, Resolve' },
        { id: 'b', text: 'Listen, Acknowledge, Explore, Respond' },
        { id: 'c', text: 'Learn, Analyze, Evaluate, Recommend' },
        { id: 'd', text: 'Lead, Assist, Educate, Report' },
      ]),
      correctOption: 'b',
      explanation: 'LAER stands for Listen, Acknowledge, Explore, and Respond, providing a structured approach to handling objections respectfully and effectively.',
      order: 1,
    },
    {
      question: 'Why is a price objection rarely just about the price itself?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because customers always have unlimited budgets' },
        { id: 'b', text: 'Because price objections often mask deeper concerns about value, risk, or priority' },
        { id: 'c', text: 'Because price is the least important factor in a sale' },
        { id: 'd', text: 'Because customers don\'t understand pricing' },
      ]),
      correctOption: 'b',
      explanation: 'Price objections often mask deeper concerns about value perception, budget allocation, or the priority of the purchase relative to other needs.',
      order: 2,
    },
    {
      question: 'What is the key difference between a position and an interest in negotiation?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Positions are more important than interests' },
        { id: 'b', text: 'A position is what someone says they want; an interest is why they want it' },
        { id: 'c', text: 'Interests are always financial; positions are always non-financial' },
        { id: 'd', text: 'There is no meaningful difference between them' },
      ]),
      correctOption: 'b',
      explanation: 'Understanding the difference between positions (what) and interests (why) allows negotiators to find creative solutions that satisfy underlying needs.',
      order: 3,
    },
    {
      question: 'How should a salesperson respond to a timing objection like "now is not a good time"?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Accept it and wait indefinitely for the customer to return' },
        { id: 'b', text: 'Help the customer understand the cost of delay and the benefits of acting now' },
        { id: 'c', text: 'Offer a significant discount to convince them to buy now' },
        { id: 'd', text: 'Move on to a different prospect immediately' },
      ]),
      correctOption: 'b',
      explanation: 'Effective response to timing objections involves helping the customer understand the cost of delay and the benefits of acting now, creating urgency without pressure.',
      order: 4,
    },
    {
      question: 'Why is focusing on interests rather than positions important in win-win negotiation?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because interests are always more expensive than positions' },
        { id: 'b', text: 'Because understanding underlying interests allows for creative solutions that satisfy both parties' },
        { id: 'c', text: 'Because positions are always unreasonable' },
        { id: 'd', text: 'Because interests are easier to quantify than positions' },
      ]),
      correctOption: 'b',
      explanation: 'Focusing on interests (the why) rather than positions (the what) enables creative solutions that satisfy both parties\' underlying needs.',
      order: 5,
    },
    {
      question: 'What is the "create value before claiming it" principle in negotiation?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Always increase the price before negotiating' },
        { id: 'b', text: 'Explore opportunities to increase total value before discussing how to divide it' },
        { id: 'c', text: 'Create marketing materials before starting negotiations' },
        { id: 'd', text: 'Establish the value of your time before meeting with the customer' },
      ]),
      correctOption: 'b',
      explanation: 'Creating value before claiming it involves exploring opportunities to increase the total value available to both parties before discussing how to divide it.',
      order: 6,
    },
    {
      question: 'Why is patience particularly important in African negotiation contexts?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because African customers are slower to make decisions' },
        { id: 'b', text: 'Because the decision-making process may involve consultation with family, community, or business partners' },
        { id: 'c', text: 'Because African negotiations are less important than Western ones' },
        { id: 'd', text: 'Because there is less competition in African markets' },
      ]),
      correctOption: 'b',
      explanation: 'In some African cultures, decisions involve consultation with multiple stakeholders, requiring patience to respect these processes and build necessary trust.',
      order: 7,
    },
    {
      question: 'When handling a price objection, why is it important to quantify the value of your solution in financial terms?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because customers only care about money' },
        { id: 'b', text: 'Because concrete financial data helps customers justify the investment to their stakeholders' },
        { id: 'c', text: 'Because financial data is always accurate' },
        { id: 'd', text: 'Because non-financial benefits are not important' },
      ]),
      correctOption: 'b',
      explanation: 'Quantifying value in financial terms gives customers the data they need to justify the investment to their stakeholders and shifts the conversation from price to ROI.',
      order: 8,
    },
    {
      question: 'Describe the complete LAER framework and explain how each step contributes to effective objection handling. Provide a specific example of how a salesperson might use each step when a customer objects that "your product is too expensive."',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should define all four steps: Listen (giving full attention, not interrupting), Acknowledge (recognizing validity of concern), Explore (asking questions to understand root cause), Respond (providing tailored, evidence-based response). Should provide a specific example for each step in the context of a price objection. Should explain why the order of steps matters.',
      order: 9,
    },
    {
      question: 'A customer is negotiating a large software purchase for their company. They want a 30% discount, but your company policy limits discounts to 15%. Using win-win negotiation principles, describe three creative alternatives you could offer that address the customer\'s underlying interest (staying within budget) while maintaining your pricing integrity.',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should identify the customer\'s underlying interest (budget constraints) rather than just their position (30% discount). Should propose at least three specific creative alternatives such as: phased implementation, extended payment terms, additional services bundled, training included, longer contract term with better pricing, or reduced scope. Should explain how each alternative creates value for both parties.',
      order: 10,
    },
  ];

  for (const q of l5Questions) {
    await prisma.quizQuestion.create({
      data: { quizId: q5.id, ...q },
    });
  }

  console.log('Created Lesson 5 and quiz');

  // ========================================
  // LESSON 6: CRM Tools and Sales Tracking
  // ========================================
  const lesson6 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'CRM Tools & Sales Tracking',
      order: 6,
      durationMinutes: 30,
      content: `<h3>Introduction</h3>
<p>Customer Relationship Management (CRM) technology has transformed the way sales professionals manage their activities, track their performance, and build relationships with customers. In today\'s data-driven business environment, a CRM system is not a luxury; it is an essential tool for any salesperson who wants to operate efficiently, make informed decisions, and consistently meet or exceed their targets. From solo entrepreneurs managing a handful of accounts to large sales teams coordinating complex enterprise deals, CRM systems provide the structure, visibility, and insights needed to succeed in modern selling.</p>

<p>The importance of CRM is particularly pronounced in the African market, where sales professionals often manage diverse customer portfolios across multiple regions and channels. The ability to centralize customer information, automate routine tasks, and analyze sales data in real time is transformative for sales teams operating in complex and dynamic environments. Mobile CRM solutions are especially valuable in Africa, where smartphone penetration is high and many salespeople work in the field rather than in offices. The right CRM system enables a salesperson to access customer information, update their pipeline, and collaborate with their team from anywhere, at any time.</p>

<p>This lesson provides a comprehensive introduction to CRM tools and sales tracking. You will learn what CRM is and why it matters, explore the features and benefits of popular platforms like HubSpot and Salesforce, understand how to manage contacts and track your sales pipeline effectively, and discover how to use data to make better selling decisions. By the end of this lesson, you will have the knowledge and confidence to select and use a CRM system that enhances your selling effectiveness.</p>

<h3>What is CRM and Why It Matters</h3>
<p>Customer Relationship Management (CRM) is a technology and strategy for managing all of your company\'s interactions and relationships with current and potential customers. At its simplest, a CRM system is a database that stores customer contact information, communication history, and sales activity. However, modern CRM systems are far more sophisticated than simple databases. They include tools for email marketing, social media integration, workflow automation, reporting and analytics, forecasting, and collaboration. A well-implemented CRM system serves as the central hub for all customer-related activities, providing a single source of truth for the entire sales team.</p>

<p>CRM matters because it directly impacts the three most important metrics in sales: revenue, efficiency, and customer satisfaction. Studies consistently show that companies using CRM systems achieve higher sales revenues, shorter sales cycles, and higher customer retention rates than those that don't. For individual salespeople, CRM provides the structure and visibility needed to manage their activities effectively. Without a CRM system, salespeople rely on memory, spreadsheets, or sticky notes to track their customer interactions, which is inefficient, error-prone, and unsustainable as the customer base grows.</p>

<p>In the African context, CRM adoption is growing rapidly as businesses recognize the competitive advantage that data-driven selling provides. However, many African businesses face unique challenges in CRM implementation, including limited internet connectivity in some areas, budget constraints, and the need for systems that work on mobile devices. The good news is that many modern CRM platforms offer mobile-first designs, offline capabilities, and free or low-cost tiers that make them accessible to businesses of all sizes.</p>

<h3>Popular CRM Platforms: HubSpot and Salesforce</h3>
<p>HubSpot and Salesforce are two of the most popular CRM platforms in the world, and each offers a distinct set of features and benefits. Understanding the strengths and limitations of each platform helps you make an informed choice about which one is best for your needs.</p>

<p>HubSpot CRM is known for its user-friendly interface, generous free tier, and strong marketing automation capabilities. The free version of HubSpot CRM includes contact management, deal tracking, email integration, task management, and basic reporting, making it an excellent choice for small businesses and individual salespeople who are just getting started with CRM. HubSpot's strength lies in its inbound marketing and lead generation tools, which allow you to attract, engage, and delight customers through content marketing, social media, and email campaigns. The platform's intuitive design means that salespeople can start using it quickly with minimal training. HubSpot also offers paid tiers with advanced features such as sales automation, custom reporting, and API access.</p>

<p>Salesforce is the world's leading enterprise CRM platform, known for its powerful customization capabilities, extensive integration ecosystem, and advanced analytics. Salesforce offers a wide range of products beyond basic CRM, including Sales Cloud, Service Cloud, Marketing Cloud, and Einstein AI, which provides predictive analytics and intelligent recommendations. Salesforce is particularly well-suited for larger sales teams and organizations with complex sales processes that require advanced customization. The platform's AppExchange marketplace offers thousands of third-party integrations, allowing you to connect Salesforce with virtually any other business tool you use. While Salesforce has a steeper learning curve than HubSpot, its power and flexibility make it the platform of choice for many enterprise organizations in Africa and around the world.</p>

<h3>Contact Management and Data Organization</h3>
<p>Contact management is the foundational feature of any CRM system. It involves storing, organizing, and maintaining customer contact information in a centralized database that is accessible to the entire sales team. Effective contact management goes beyond simply storing names and phone numbers; it involves capturing a complete picture of each customer, including their role, preferences, communication history, buying behavior, and relationship status. This comprehensive view of the customer enables personalized, relevant interactions that build stronger relationships and drive better sales outcomes.</p>

<p>A well-organized contact database includes several key elements. First, basic contact information: name, title, company, phone number, email address, and physical address. Second, demographic and firmographic information: industry, company size, revenue, location, and other characteristics that help you segment and prioritize your contacts. Third, interaction history: a record of every email, phone call, meeting, and other interaction you have had with the contact. Fourth, notes and observations: any additional information you have gathered about the contact's needs, preferences, challenges, or goals. Fifth, associated records: links to the deals, activities, and other records related to the contact.</p>

<p>In the African context, contact management may need to accommodate additional information such as cultural preferences, language preferences, and relationship networks. For example, you might note that a customer prefers to communicate via WhatsApp rather than email, or that they are a key influencer in their industry community. Regular data hygiene practices, such as updating records, removing duplicates, and verifying contact information, are essential for maintaining a reliable and useful contact database.</p>

<h3>Pipeline Tracking and Management</h3>
<p>Sales pipeline tracking is the process of monitoring and managing all your active sales opportunities as they progress through the stages of your sales process. A well-maintained pipeline provides visibility into the current state of your sales activities, helps you forecast future revenue, and identifies bottlenecks or areas that need attention. Most CRM systems include pipeline management tools that allow you to visualize your opportunities, track their progress, and analyze your performance at each stage.</p>

<p>Effective pipeline management requires consistent and disciplined data entry. Every opportunity should be entered into the CRM system as soon as it is identified, with accurate information about the prospect, the estimated deal value, the expected close date, and the current stage. As the opportunity progresses, update the record with new information, notes from customer interactions, and changes to the estimated value or close date.</p>

<p>Key pipeline metrics to track include the number of opportunities at each stage, the conversion rate between stages, the average time an opportunity spends at each stage, and the total value of opportunities in the pipeline compared to your quota or target. These metrics provide valuable insights into the health of your sales process and help you identify areas for improvement. In the African market, pipeline management may need to account for longer sales cycles, multiple decision-makers, and cultural factors that influence the pace of decision-making.</p>

<h3>Data-Driven Sales Decisions</h3>
<p>Data-driven sales decisions involve using the information captured in your CRM system to inform your selling strategy, prioritize your activities, and optimize your performance. The shift from intuitive selling to data-driven selling is one of the most significant developments in modern sales. While intuition and experience remain valuable, data provides an objective foundation for decision-making that reduces bias and improves accuracy.</p>

<p>CRM data can be used to make better decisions in several ways. First, lead scoring uses data about a prospect's characteristics and behavior to prioritize leads based on their likelihood to convert. Second, win/loss analysis examines the characteristics of deals you have won and lost to identify patterns and insights. Third, activity tracking allows you to monitor your own selling activities and their outcomes. Fourth, forecasting uses historical data and current pipeline information to predict future revenue. In the African context, data-driven selling is particularly valuable because it helps sales teams navigate complex and diverse markets more effectively by providing objective insights that complement local knowledge and relationships.</p>

<h3>Summary</h3>
<p>CRM technology is an essential tool for modern sales professionals, providing the structure, visibility, and insights needed to sell effectively. HubSpot and Salesforce are two leading platforms with distinct strengths for different needs and contexts. Effective contact management creates a comprehensive view of each customer that enables personalized interactions. Pipeline tracking and management provide visibility into sales activities and help identify bottlenecks. Data-driven sales decisions use CRM information to prioritize leads, analyze win/loss patterns, track activities, and forecast revenue. Mastering CRM tools and sales tracking transforms you from a reactive salesperson into a proactive, strategic seller who consistently meets and exceeds targets.</p>`,
    },
  });

  // Lesson 6 Quiz
  const q6 = await prisma.quiz.create({
    data: { lessonId: lesson6.id, title: lesson6.title },
  });

  const l6Questions = [
    {
      question: 'What are the three most important metrics that CRM directly impacts in sales?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Speed, size, and satisfaction' },
        { id: 'b', text: 'Revenue, efficiency, and customer satisfaction' },
        { id: 'c', text: 'Cost, time, and quality' },
        { id: 'd', text: 'Leads, calls, and closes' },
      ]),
      correctOption: 'b',
      explanation: 'CRM directly impacts revenue (through better sales outcomes), efficiency (through automation and organization), and customer satisfaction (through better relationship management).',
      order: 1,
    },
    {
      question: 'What is a key advantage of HubSpot CRM for small businesses and individual salespeople?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'It is the most powerful enterprise platform available' },
        { id: 'b', text: 'It has the most extensive customization options' },
        { id: 'c', text: 'It offers a generous free tier with user-friendly interface and essential features' },
        { id: 'd', text: 'It is the only platform that works offline' },
      ]),
      correctOption: 'c',
      explanation: 'HubSpot CRM offers a generous free tier with contact management, deal tracking, email integration, and basic reporting, making it accessible for small businesses.',
      order: 2,
    },
    {
      question: 'What does lead scoring do in a CRM system?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'It assigns a grade to salespeople based on their performance' },
        { id: 'b', text: 'It uses data about a prospect\'s characteristics and behavior to prioritize leads based on likelihood to convert' },
        { id: 'c', text: 'It scores leads on a scale of 1-10 for pricing purposes' },
        { id: 'd', text: 'It automatically closes deals with high-scoring leads' },
      ]),
      correctOption: 'b',
      explanation: 'Lead scoring uses behavioral and demographic data to rank leads based on their likelihood to convert, helping salespeople focus on the most promising opportunities.',
      order: 3,
    },
    {
      question: 'Why is regular data entry important for effective pipeline management?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because managers track how much data you enter' },
        { id: 'b', text: 'Because accurate pipeline data is essential for forecasting and decision-making' },
        { id: 'c', text: 'Because CRM systems require daily updates' },
        { id: 'd', text: 'Because data entry is the most important sales activity' },
      ]),
      correctOption: 'b',
      explanation: 'Consistent and accurate data entry ensures that pipeline information is reliable, which is essential for forecasting revenue and making informed decisions.',
      order: 4,
    },
    {
      question: 'What is a key advantage of Salesforce over HubSpot for enterprise organizations?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Salesforce has a simpler user interface' },
        { id: 'b', text: 'Salesforce offers more powerful customization and advanced analytics capabilities' },
        { id: 'c', text: 'Salesforce is completely free to use' },
        { id: 'd', text: 'Salesforce does not require training' },
      ]),
      correctOption: 'b',
      explanation: 'Salesforce offers extensive customization, advanced analytics through Einstein AI, and a vast integration ecosystem, making it well-suited for complex enterprise needs.',
      order: 5,
    },
    {
      question: 'What additional information might a CRM record need to capture in the African context beyond standard contact details?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Only the customer\'s social media password' },
        { id: 'b', text: 'Cultural preferences, language preferences, and relationship networks' },
        { id: 'c', text: 'Personal financial information' },
        { id: 'd', text: 'Nothing additional is needed' },
      ]),
      correctOption: 'b',
      explanation: 'In the African context, CRM records may need to capture cultural preferences, language preferences, and relationship networks to enable more personalized interactions.',
      order: 6,
    },
    {
      question: 'What does win/loss analysis help a salesperson identify?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'How to avoid losing deals entirely' },
        { id: 'b', text: 'Patterns and insights from deals won and lost to refine targeting and approach' },
        { id: 'c', text: 'Which competitors are the strongest' },
        { id: 'd', text: 'The exact price point for every product' },
      ]),
      correctOption: 'b',
      explanation: 'Win/loss analysis examines patterns in won and lost deals to identify insights that help refine targeting, approach, and strategy.',
      order: 7,
    },
    {
      question: 'Why is CRM adoption growing rapidly in African businesses?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because African governments require it by law' },
        { id: 'b', text: 'Because businesses recognize the competitive advantage that data-driven selling provides' },
        { id: 'c', text: 'Because there are no other business tools available' },
        { id: 'd', text: 'Because CRM systems are free in Africa' },
      ]),
      correctOption: 'b',
      explanation: 'African businesses are recognizing the competitive advantage that data-driven selling provides, particularly in complex and diverse markets.',
      order: 8,
    },
    {
      question: 'Explain how a salesperson could use CRM data to improve their selling strategy. Describe three specific ways CRM data can inform decision-making, and provide an example of how each might be applied in an African sales context.',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should identify at least three ways CRM data informs decision-making: lead scoring (prioritizing based on engagement), win/loss analysis (identifying patterns in deals), activity tracking (optimizing time allocation), and forecasting (predicting revenue). Should provide specific examples for each in an African context.',
      order: 9,
    },
    {
      question: 'Compare and contrast HubSpot and Salesforce CRM platforms. For which type of business would each platform be most appropriate, and why? Consider factors such as company size, budget, technical requirements, and sales process complexity.',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should compare the two platforms across multiple dimensions: ease of use, pricing (free tier vs. enterprise), customization, analytics, integrations, and target audience. Should explain that HubSpot is best for small businesses and those new to CRM due to its free tier and user-friendly interface. Should explain that Salesforce is best for enterprise organizations with complex sales processes due to its power, customization, and advanced analytics.',
      order: 10,
    },
  ];

  for (const q of l6Questions) {
    await prisma.quizQuestion.create({
      data: { quizId: q6.id, ...q },
    });
  }

  console.log('Created Lesson 6 and quiz');

  // ========================================
  // LESSON 7: Customer Retention and Loyalty
  // ========================================
  const lesson7 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Customer Retention & Loyalty',
      order: 7,
      durationMinutes: 30,
      content: `<h3>Introduction</h3>
<p>Customer retention and loyalty are the cornerstones of sustainable business success. While acquiring new customers is important for growth, retaining existing customers is far more cost-effective and generates significantly more value over time. Research consistently shows that it costs five to seven times more to acquire a new customer than to retain an existing one, and that increasing customer retention by just 5% can increase profits by 25% to 95%. Despite these compelling statistics, many sales organizations continue to focus disproportionately on acquisition at the expense of retention. This imbalance represents both a significant risk and a significant opportunity for sales professionals who understand the value of customer loyalty.</p>

<p>In the African market, customer retention and loyalty take on additional significance. The cost of acquiring customers in many African markets is high due to limited infrastructure, diverse customer bases, and the time-intensive nature of relationship building. Once a customer has been acquired and a relationship established, the investment required to maintain that relationship is relatively modest compared to the cost of finding and a replacement. Furthermore, in relationship-driven African markets, loyal customers become powerful advocates who generate referrals, provide testimonials, and defend your reputation in their communities. The lifetime value of a loyal customer in the African context often exceeds the lifetime value of a customer in more transactional markets.</p>

<p>This lesson explores the strategies and techniques for building and maintaining customer loyalty. You will learn about the principles of after-sale service, the design and implementation of loyalty programs, the power of referral systems, the opportunities for upselling and cross-selling, and the fascinating phenomenon known as the service recovery paradox. By the end of this lesson, you will understand why customer retention is not just a support function but a strategic selling activity that generates sustainable revenue and competitive advantage.</p>

<h3>After-Sale Service: The Foundation of Retention</h3>
<p>After-sale service is everything you do for the customer after the transaction is complete. It includes onboarding, training, technical support, check-ins, problem resolution, and ongoing relationship management. The quality of after-sale service is one of the most significant determinants of customer retention and loyalty. Customers who receive excellent after-sale service are more likely to continue buying, more likely to recommend you to others, and more likely to forgive occasional problems. Conversely, poor after-sale service is one of the leading causes of customer churn, regardless of how good the product or service itself may be.</p>

<p>Effective after-sale service begins with a structured onboarding process. When a new customer starts using your product or service, they need clear guidance on how to get started, what to expect, and where to find help. A well-designed onboarding program includes welcome communications, product training, implementation support, and early check-ins to ensure that the customer is making progress and addressing any initial challenges. In the African context, where customers may have varying levels of technical sophistication, providing multiple formats for training and support (in-person, video, written guides, WhatsApp) is particularly important.</p>

<p>Ongoing after-sale service includes regular check-ins to assess satisfaction, proactively address potential issues, and identify opportunities for improvement. The frequency and formality of these check-ins should be proportionate to the value and complexity of the relationship. For high-value accounts, monthly or quarterly business reviews are appropriate. For smaller accounts, automated check-ins with personal follow-up for any concerns can be effective. The key principle is that after-sale service should be proactive, not reactive. Don't wait for the customer to come to you with a problem; reach out regularly to ensure they are satisfied and to demonstrate your ongoing commitment to their success.</p>

<h3>Loyalty Programs: Rewarding Repeat Business</h3>
<p>Loyalty programs are structured initiatives that reward customers for their continued business. They can take many forms, from simple point-based systems (earn points for every purchase, redeem for rewards) to tiered programs (bronze, silver, gold levels with increasing benefits) to subscription models (pay a fee for premium benefits and exclusive access). The purpose of a loyalty program is to incentivize repeat purchases, increase customer lifetime value, and create switching costs that make it less attractive for customers to move to a competitor.</p>

<p>Effective loyalty programs share several characteristics. They are easy to understand and participate in. If the program is complicated or requires excessive effort, customers will not engage with it. They offer meaningful rewards that align with customer preferences. Generic rewards that don't resonate with the target audience are ineffective. They recognize and celebrate milestones, such as the customer\'s anniversary or their hundredth purchase. They provide exclusive benefits that are not available to non-members, such as early access to new products, special pricing, or dedicated support.</p>

<p>In the African market, loyalty programs should be adapted to local preferences and behaviors. Mobile-based loyalty programs are particularly effective because of the high smartphone penetration across the continent. Programs that integrate with popular mobile payment systems like M-Pesa, MTN Mobile Money, or Airtel Money can drive engagement. Additionally, loyalty programs in the African context should consider community and social dimensions. Programs that allow customers to share rewards with family members, contribute to community causes, or earn recognition within their social networks can be particularly powerful.</p>

<h3>Referral Systems: Leveraging Your Best Advocates</h3>
<p>Referral systems are structured processes for encouraging and facilitating customer referrals. Customer referrals are one of the most effective sources of new business because they come with built-in credibility and trust. When a satisfied customer recommends your product or service to a friend, colleague, or community member, that recommendation carries more weight than any advertisement or sales pitch. Research shows that referred customers have higher retention rates, higher lifetime value, and lower acquisition costs than customers acquired through other channels.</p>

<p>Effective referral systems make it easy and rewarding for customers to refer others. The process should be simple: provide customers with a clear way to make referrals (such as a unique referral link, a referral code, or a simple form), and make it easy for the referred person to respond. The reward should be meaningful to both the referrer and the referred. Common approaches include discounts for both parties, free products or services, or recognition and status within the loyalty program.</p>

<p>In the African context, referral systems leverage the power of word-of-mouth and community networks, which are particularly influential in many African markets. Personal recommendations from trusted community members, family members, and business associates carry enormous weight. A referral system that is designed to facilitate and amplify these natural word-of-mouth patterns can be extremely effective. Additionally, in the African context, the social dimension of referrals is important. Being seen as someone who connects others with valuable products and services enhances the referrer's social standing.</p>

<h3>Upselling and Cross-Selling: Growing the Relationship</h3>
<p>Upselling and cross-selling are techniques for increasing the value of existing customer relationships by offering additional products, services, or upgrades that enhance the customer\'s experience and outcomes. Upselling involves moving the customer to a higher tier or version of the product they already have. Cross-selling involves offering complementary products or services that add value to their existing purchase. Both techniques are effective because they leverage the trust and relationship you have already established with the customer.</p>

<p>The key to effective upselling and cross-selling is relevance. The additional product or service must genuinely address a need or opportunity that the customer has. Pushing irrelevant or unnecessary upgrades will damage the relationship and undermine trust. The best approach is to use your understanding of the customer\'s needs and usage patterns to identify opportunities for upselling and cross-selling, and then present these opportunities as helpful recommendations rather than sales pitches. For example, if a customer is using your basic CRM plan and regularly hitting their contact limit, you might recommend upgrading to a plan with more contacts and additional features.</p>

<p>In the African context, upselling and cross-selling should be approached with particular sensitivity to budget constraints. While additional products and services may be genuinely valuable, the customer\'s budget reality must be respected. Offering flexible payment options, phased implementations, or bundled packages that provide value at different price points can make upselling and cross-selling more accessible. Additionally, trust is paramount, so upselling and cross-selling recommendations must be genuinely in the customer\'s best interest.</p>

<h3>The Service Recovery Paradox</h3>
<p>The service recovery paradox is a phenomenon in which customers who experience a problem that is resolved exceptionally well actually become more loyal than customers who never experienced a problem at all. This counterintuitive finding has significant implications for how businesses handle customer complaints and service failures. Rather than viewing problems purely as negative events to be avoided at all costs, the service recovery paradox suggests that problems can be opportunities to demonstrate commitment, build trust, and deepen the relationship.</p>

<p>The service recovery paradox works because exceptional problem resolution demonstrates several qualities that build loyalty: competence (the ability to solve problems effectively), responsiveness (acting quickly when issues arise), empathy (caring about the customer\'s experience), and fairness (treating the customer equitably). When a customer experiences these qualities in the context of a problem, they gain confidence that the company will take care of them in the future, which reduces their anxiety and increases their loyalty. The key word in the paradox is "exceptional" recovery; a mediocre or poor response to a problem will have the opposite effect.</p>

<p>To leverage the service recovery paradox, businesses need to have systems and processes in place for handling customer problems effectively. This includes clear channels for customers to report issues, empowered frontline staff who can resolve problems without excessive escalation, follow-up procedures to ensure the customer is satisfied with the resolution, and learning processes that use customer problems to improve products and services. In the African context, where relationship and trust are paramount, exceptional problem resolution is particularly powerful because it demonstrates the depth of your commitment to the customer\'s success.</p>

<h3>Summary</h3>
<p>Customer retention and loyalty are strategic imperatives for sustainable business success. After-sale service provides the foundation of retention through structured onboarding, proactive check-ins, and responsive support. Loyalty programs incentivize repeat business through meaningful rewards and recognition. Referral systems leverage satisfied customers' advocacy to generate new business with built-in credibility. Upselling and cross-selling grow existing relationships through relevant, value-adding recommendations. The service recovery paradox demonstrates that exceptional problem resolution can actually increase loyalty beyond the level of customers who never experienced a problem. Mastering these strategies transforms you from a transactional salesperson into a relationship partner who generates sustainable revenue and competitive advantage.</p>`,
    },
  });

  // Lesson 7 Quiz
  const q7 = await prisma.quiz.create({
    data: { lessonId: lesson7.id, title: lesson7.title },
  });

  const l7Questions = [
    {
      question: 'According to research, how much more does it cost to acquire a new customer compared to retaining an existing one?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'About the same cost' },
        { id: 'b', text: 'Two to three times more' },
        { id: 'c', text: 'Five to seven times more' },
        { id: 'd', text: 'Ten to fifteen times more' },
      ]),
      correctOption: 'c',
      explanation: 'Research consistently shows that acquiring a new customer costs five to seven times more than retaining an existing one.',
      order: 1,
    },
    {
      question: 'What is the service recovery paradox?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Customers prefer not to have any problems at all' },
        { id: 'b', text: 'Customers who experience a well-resolved problem become more loyal than those who never had a problem' },
        { id: 'c', text: 'Recovering from service failure is impossible' },
        { id: 'd', text: 'Service recovery always costs more than prevention' },
      ]),
      correctOption: 'b',
      explanation: 'The service recovery paradox states that customers who experience exceptional problem resolution become more loyal than customers who never experienced a problem.',
      order: 2,
    },
    {
      question: 'Why is after-sale service particularly important in African markets?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because African customers are more demanding' },
        { id: 'b', text: 'Because the cost of acquiring customers is high and relationships are built over time' },
        { id: 'c', text: 'Because African products have more defects' },
        { id: 'd', text: 'Because there are no competitors in Africa' },
      ]),
      correctOption: 'b',
      explanation: 'In African markets, high customer acquisition costs and the importance of relationship building make retention through excellent after-sale service particularly valuable.',
      order: 3,
    },
    {
      question: 'What makes a loyalty program effective?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'It offers the highest monetary rewards' },
        { id: 'b', text: 'It is easy to understand, offers meaningful rewards, and recognizes milestones' },
        { id: 'c', text: 'It requires customers to make many purchases' },
        { id: 'd', text: 'It is only available to the wealthiest customers' },
      ]),
      correctOption: 'b',
      explanation: 'Effective loyalty programs are easy to understand, offer meaningful rewards aligned with customer preferences, and recognize milestones to create positive emotional associations.',
      order: 4,
    },
    {
      question: 'Why do referred customers often have higher retention rates than customers acquired through other channels?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because referred customers pay less' },
        { id: 'b', text: 'Because the recommendation comes with built-in credibility and trust from someone they know' },
        { id: 'c', text: 'Because referred customers are always easier to sell to' },
        { id: 'd', text: 'Because companies give referred customers better service' },
      ]),
      correctOption: 'b',
      explanation: 'Referred customers have built-in trust from the personal recommendation, making them more likely to be loyal and satisfied from the start.',
      order: 5,
    },
    {
      question: 'What is the key principle for effective upselling and cross-selling?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Always recommend the most expensive option' },
        { id: 'b', text: 'Push upgrades as aggressively as possible' },
        { id: 'c', text: 'Recommend additional products or services that genuinely address a real customer need' },
        { id: 'd', text: 'Only upsell to new customers' },
      ]),
      correctOption: 'c',
      explanation: 'Effective upselling and cross-selling requires recommending products that genuinely address customer needs, presented as helpful recommendations rather than sales pitches.',
      order: 6,
    },
    {
      question: 'What is a structured onboarding process for new customers?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'A one-time product demonstration' },
        { id: 'b', text: 'A program including welcome communications, training, implementation support, and early check-ins' },
        { id: 'c', text: 'A written contract outlining terms and conditions' },
        { id: 'd', text: 'An automated email sequence with no human interaction' },
      ]),
      correctOption: 'b',
      explanation: 'A structured onboarding program includes multiple touchpoints: welcome communications, product training, implementation support, and early check-ins to ensure progress.',
      order: 7,
    },
    {
      question: 'How might a loyalty program be adapted for the African market to leverage mobile technology and community networks?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'By making it available only in physical stores' },
        { id: 'b', text: 'By integrating with mobile payment systems and adding social dimensions like sharing rewards with family' },
        { id: 'c', text: 'By requiring customers to have bank accounts' },
        { id: 'd', text: 'By limiting it to large corporations only' },
      ]),
      correctOption: 'b',
      explanation: 'African loyalty programs should integrate with popular mobile payment systems and include social dimensions that resonate with community-oriented cultures.',
      order: 8,
    },
    {
      question: 'Explain the service recovery paradox and describe how a business can effectively leverage it. What are the key qualities demonstrated during exceptional problem resolution, and how do these qualities build customer loyalty?',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should define the service recovery paradox: customers who experience well-resolved problems become more loyal than those who never had a problem. Should identify the key qualities demonstrated: competence, responsiveness, empathy, and fairness. Should describe how to leverage it through clear reporting channels, empowered frontline staff, follow-up procedures, and learning processes.',
      order: 9,
    },
    {
      question: 'Compare and contrast upselling and cross-selling. For each technique, provide a specific example relevant to an African business context and explain how the salesperson should present the recommendation to maintain trust.',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should clearly define both techniques: upselling (moving to higher tier/version of existing product) and cross-selling (offering complementary products/services). Should provide specific, relevant examples for each. Should explain how to present recommendations as helpful suggestions based on genuine need, and emphasize the importance of budget sensitivity in African markets.',
      order: 10,
    },
  ];

  for (const q of l7Questions) {
    await prisma.quizQuestion.create({
      data: { quizId: q7.id, ...q },
    });
  }

  console.log('Created Lesson 7 and quiz');

  // ========================================
  // LESSON 8: Sales Metrics and Performance
  // ========================================
  const lesson8 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Sales Metrics & Performance',
      order: 8,
      durationMinutes: 35,
      content: `<h3>Introduction</h3>
<p>What gets measured gets managed. In professional selling, the ability to track, analyze, and act on performance data is what separates average salespeople from top performers. Sales metrics provide objective feedback on your activities, results, and effectiveness, enabling you to identify strengths, address weaknesses, and continuously improve your performance. Without metrics, salespeople operate on intuition alone, which is unreliable and insufficient for sustained high performance in today\'s competitive marketplace.</p>

<p>Understanding sales metrics is not just about tracking numbers; it is about understanding the story those numbers tell about your selling activities and outcomes. A conversion rate that is below the team average tells you something about your qualification or presentation skills. A sales cycle that is longer than expected tells you something about your handling of objections or the complexity of your deals. A pipeline that is insufficient for your quota tells you something about your prospecting activity. Each metric provides a signal that, when interpreted correctly, guides you toward specific actions that will improve your results.</p>

<p>In the African market, sales metrics are particularly important because the diversity and complexity of the market make it difficult to rely on general rules of thumb. What works in one African market may not work in another, and the only way to know what is working in your specific context is to measure and analyze your performance. Furthermore, as African businesses become more sophisticated and competitive, data-driven sales management is becoming a competitive advantage. This lesson provides a comprehensive framework for understanding and using sales metrics to drive performance improvement.</p>

<h3>Key Performance Indicators (KPIs) for Salespeople</h3>
<p>Key Performance Indicators (KPIs) are the specific metrics that measure the most important aspects of your sales performance. While every organization may have slightly different KPIs, there are several fundamental metrics that are universally important in professional selling. Understanding these KPIs and how they relate to each other is essential for managing your performance effectively.</p>

<p>Revenue is the ultimate KPI in sales. It represents the total value of sales you have generated and is the primary measure of your contribution to the business. However, revenue alone does not tell the whole story. You also need to understand the activities that generate revenue and the efficiency with which you convert those activities into results. Activity metrics include the number of calls made, emails sent, meetings held, and proposals delivered. These metrics measure your effort and output, and they are leading indicators of future revenue. Activity metrics are important because they are within your control; you can directly influence how many calls you make or how many meetings you schedule.</p>

<p>Conversion metrics measure the effectiveness of your selling at each stage of the sales process. The lead-to-opportunity conversion rate measures what percentage of leads become qualified opportunities. The opportunity-to-close conversion rate measures what percentage of qualified opportunities result in closed deals. Cycle metrics measure the average time it takes to close a deal from initial contact. A shorter sales cycle generally indicates more efficient selling, although some complex sales naturally take longer. Understanding your cycle metrics helps you forecast more accurately and identify opportunities to accelerate the sales process.</p>

<h3>Conversion Rates and What They Reveal</h3>
<p>Conversion rates are among the most revealing metrics in sales because they measure the effectiveness of your selling at each stage of the process. A conversion rate is simply the percentage of opportunities that move from one stage to the next. For example, if you have 100 leads and 25 become qualified opportunities, your lead-to-opportunity conversion rate is 25%. If 25 of those qualified opportunities result in closed deals, your opportunity-to-close conversion rate is 100%, which is unusually high and suggests that your qualification process may be too stringent.</p>

<p>Conversion rates reveal several important insights about your selling. Low lead-to-opportunity conversion rates suggest problems with your prospecting or early-stage qualification. You may be generating a high volume of leads that are not a good fit for your product or service, or you may be failing to identify the characteristics of a good opportunity during initial conversations. Low opportunity-to-close conversion rates suggest problems with your presentation, objection handling, or closing skills. You are generating qualified opportunities but failing to convert them into deals, which indicates a gap between understanding the customer\'s needs and presenting a compelling solution.</p>

<p>In the African context, conversion rates may vary significantly across different markets and customer segments. Cultural factors, economic conditions, and competitive dynamics all influence conversion rates. By tracking conversion rates across different segments, you can identify which markets and customer types offer the best opportunities and focus your efforts accordingly.</p>

<h3>The Sales Funnel Explained</h3>
<p>The sales funnel is a visual representation of the stages that a prospect goes through from initial awareness of your product or service to becoming a customer. The funnel shape reflects the fact that the number of prospects decreases at each stage: many people may be aware of your product, fewer will express interest, fewer still will become qualified opportunities, and ultimately a subset of those will become customers. Understanding the sales funnel provides a framework for analyzing your performance at each stage and identifying where prospects are dropping out of the process.</p>

<p>The typical sales funnel includes the following stages: Awareness (prospects become aware of your product or service), Interest (prospects express interest and engage with your content or sales team), Consideration (prospects evaluate your solution against alternatives), Intent (prospects signal their intention to purchase), Evaluation (prospects finalize their decision), and Purchase (the deal is closed). Each stage requires different selling activities and communication strategies. In the awareness stage, marketing activities like content creation and social media engagement are important. In the consideration and evaluation stages, sales activities like presentations, demonstrations, and proposal development are critical.</p>

<p>In the African context, the sales funnel may need to be adapted to account for longer relationship-building phases, multiple decision-makers, and cultural factors that influence the pace of decision-making. For example, in some African markets, the interest and consideration stages may overlap with extensive relationship-building activities, and the evaluation stage may involve consultation with family members or community leaders. Understanding these dynamics and adapting your funnel management accordingly leads to more accurate forecasting and more effective selling.</p>

<h3>Sales Forecasting: Predicting the Future</h3>
<p>Sales forecasting is the process of estimating future sales revenue based on historical data, current pipeline information, and market conditions. Accurate forecasting is essential for business planning, resource allocation, and goal-setting. For individual salespeople, forecasting ability is a valuable skill that demonstrates strategic thinking and business acumen. For sales managers, forecasting accuracy is a key performance metric that affects their credibility and effectiveness.</p>

<p>There are several approaches to sales forecasting. Historical forecasting uses past performance to predict future results. For example, if you closed $100,000 in sales last quarter and your pipeline suggests similar activity levels, you might forecast $100,000 again this quarter. Pipeline forecasting uses the current value and stage distribution of opportunities in your pipeline to estimate future revenue. Each stage in the pipeline has an associated probability of closing, and multiplying the value of opportunities at each stage by its probability gives a weighted forecast. Composite forecasting combines multiple methods and incorporates additional factors such as market trends, seasonal patterns, and competitive dynamics.</p>

<p>In the African market, forecasting can be challenging due to longer sales cycles, diverse market conditions, and limited historical data for newer markets. To improve forecasting accuracy, focus on building a robust and well-qualified pipeline, tracking conversion rates by segment and stage, and regularly reviewing and updating your forecasts based on new information.</p>

<h3>Self-Improvement and Sales Coaching</h3>
<p>Continuous self-improvement is a hallmark of top-performing salespeople. The sales profession is constantly evolving, and the skills and techniques that drove success yesterday may not be sufficient for tomorrow. Top performers commit to ongoing learning, practice, and refinement of their craft. They seek feedback actively, study their performance objectively, and invest in their professional development consistently.</p>

<p>Self-improvement in sales involves several practices. Regular self-assessment involves reviewing your performance metrics, identifying areas of strength and weakness, and setting specific improvement goals. Role-playing and practice involve rehearsing sales conversations, presentations, and objection-handling scenarios with colleagues or mentors. Study and research involve reading books, attending training programs, listening to podcasts, and learning from industry experts. Peer learning involves observing and learning from top performers in your organization or industry.</p>

<p>Sales coaching is a structured approach to performance improvement that involves a more experienced person (the coach) providing guidance, feedback, and support to a salesperson. Effective sales coaching is not about telling the salesperson what to do; it is about asking questions that promote self-discovery, providing feedback that highlights blind spots, and supporting the development of new skills and habits. In the African context, where mentorship and community support are culturally valued, sales coaching can be particularly effective. Pairing junior salespeople with experienced mentors, creating peer coaching groups, and fostering a culture of continuous learning and support can significantly accelerate performance improvement across the sales team.</p>

<h3>Using Metrics for Performance Improvement</h3>
<p>The purpose of tracking sales metrics is not just to know your numbers; it is to use that knowledge to improve your performance. This requires a systematic approach to analyzing your metrics, identifying opportunities for improvement, developing action plans, and implementing changes. A useful framework is the diagnose-analyze-act cycle. Diagnose involves reviewing your key metrics and identifying which ones are below target or below benchmark. Analyze involves investigating the root causes of underperformance. Act involves developing and implementing specific actions to address the root causes. For example, if your lead-to-opportunity conversion rate is low, you might diagnose that you are generating many unqualified leads, analyze that your prospecting criteria are too broad, and act by refining your ideal customer profile and targeting more specifically.</p>

<p>In the African context, using metrics for performance improvement requires sensitivity to local conditions and cultural factors. Metrics that are standard in Western markets may not be directly applicable in African markets due to differences in market maturity, infrastructure, and business practices. The key is to use metrics as a starting point for investigation and action, not as absolute standards. Combine quantitative metrics with qualitative insights from customer conversations, market observation, and peer feedback to develop a holistic understanding of your performance.</p>

<h3>Summary</h3>
<p>Sales metrics are the foundation of performance management in professional selling. KPIs including revenue, activity, conversion, and cycle metrics provide a comprehensive view of your performance. Conversion rates reveal the effectiveness of your selling at each stage. The sales funnel provides a framework for analyzing prospect progression and identifying bottlenecks. Sales forecasting uses data and pipeline information to predict future revenue. Self-improvement through regular assessment, practice, and coaching drives continuous performance enhancement. Using metrics systematically through the diagnose-analyze-act cycle transforms raw data into actionable insights that drive measurable improvement. Mastering these skills and practices positions you as a strategic, high-performing sales professional who consistently delivers results and advances your career.</p>`,
    },
  });

  // Lesson 8 Quiz
  const q8 = await prisma.quiz.create({
    data: { lessonId: lesson8.id, title: lesson8.title },
  });

  const l8Questions = [
    {
      question: 'What are the four main categories of sales KPIs?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Revenue, cost, profit, and margin' },
        { id: 'b', text: 'Revenue, activity, conversion, and cycle metrics' },
        { id: 'c', text: 'Leads, proposals, presentations, and closes' },
        { id: 'd', text: 'Marketing, sales, service, and finance' },
      ]),
      correctOption: 'b',
      explanation: 'The four main categories are revenue (total sales), activity (calls, emails, meetings), conversion (stage-to-stage percentages), and cycle (time to close).',
      order: 1,
    },
    {
      question: 'What does a low lead-to-opportunity conversion rate suggest?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Your closing skills are weak' },
        { id: 'b', text: 'Your prospecting or early-stage qualification needs improvement' },
        { id: 'c', text: 'Your product is too expensive' },
        { id: 'd', text: 'Your competitors are too strong' },
      ]),
      correctOption: 'b',
      explanation: 'A low lead-to-opportunity conversion rate suggests problems with prospecting or early-stage qualification, indicating that many leads are not a good fit.',
      order: 2,
    },
    {
      question: 'What is the sales funnel?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'A tool for measuring individual salesperson performance' },
        { id: 'b', text: 'A visual representation of the stages a prospect goes through from awareness to purchase' },
        { id: 'c', text: 'A method for calculating commission payments' },
        { id: 'd', text: 'A database of all past sales transactions' },
      ]),
      correctOption: 'b',
      explanation: 'The sales funnel is a visual representation of the stages a prospect goes through from initial awareness to becoming a customer, showing how numbers decrease at each stage.',
      order: 3,
    },
    {
      question: 'In pipeline forecasting, how is the weighted forecast calculated?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'By adding up all opportunities regardless of stage' },
        { id: 'b', text: 'By multiplying the value of opportunities at each stage by their probability of closing' },
        { id: 'c', text: 'By using only the most recent quarter\'s data' },
        { id: 'd', text: 'By asking each salesperson for their personal estimate' },
      ]),
      correctOption: 'b',
      explanation: 'Pipeline forecasting multiplies the value of opportunities at each stage by the historical probability of closing from that stage, giving a weighted forecast.',
      order: 4,
    },
    {
      question: 'What is the diagnose-analyze-act cycle used for in sales performance improvement?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'To determine salesperson compensation' },
        { id: 'b', text: 'To systematically identify underperformance, investigate root causes, and implement specific improvement actions' },
        { id: 'c', text: 'To assign territories to salespeople' },
        { id: 'd', text: 'To create marketing campaigns' },
      ]),
      correctOption: 'b',
      explanation: 'The diagnose-analyze-act cycle is a systematic framework for identifying performance gaps, investigating root causes, and implementing targeted improvement actions.',
      order: 5,
    },
    {
      question: 'Why might activity metrics be considered "leading indicators" of future revenue?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because they always predict the exact revenue amount' },
        { id: 'b', text: 'Because they measure the selling activities that generate opportunities which eventually become revenue' },
        { id: 'c', text: 'Because they are measured before revenue is recorded' },
        { id: 'd', text: 'Because they are more important than revenue' },
      ]),
      correctOption: 'b',
      explanation: 'Activity metrics (calls, emails, meetings) are leading indicators because they represent the inputs that generate opportunities, which eventually convert into revenue.',
      order: 6,
    },
    {
      question: 'Why might standard Western sales metrics not be directly applicable in African markets?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Because African salespeople don\'t use metrics' },
        { id: 'b', text: 'Because differences in market maturity, infrastructure, and business practices require adaptation' },
        { id: 'c', text: 'Because African markets don\'t have enough data' },
        { id: 'd', text: 'Because metrics are only useful in developed economies' },
      ]),
      correctOption: 'b',
      explanation: 'Differences in market maturity, infrastructure, and business practices between Western and African markets mean that standard metrics may need to be adapted to local conditions.',
      order: 7,
    },
    {
      question: 'What role does sales coaching play in performance improvement?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'It replaces the need for self-assessment' },
        { id: 'b', text: 'It provides guidance, feedback, and support through questions that promote self-discovery and skill development' },
        { id: 'c', text: 'It is only for underperforming salespeople' },
        { id: 'd', text: 'It focuses exclusively on closing techniques' },
      ]),
      correctOption: 'b',
      explanation: 'Sales coaching provides guidance, feedback, and support through questions that promote self-discovery, highlighting blind spots, and developing new skills and habits.',
      order: 8,
    },
    {
      question: 'Explain how a salesperson could use the diagnose-analyze-act cycle to improve their performance. Describe a specific scenario where a salesperson notices their opportunity-to-close conversion rate has dropped from 30% to 15%, and walk through each stage of the cycle with specific actions they might take.',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should describe the three stages applied to the scenario. Diagnose: reviewing metrics and identifying the drop in conversion rate. Analyze: investigating root causes such as changed qualification standards, new competitors, pricing issues, or weaker presentations. Act: implementing specific actions like improving qualification criteria, updating sales materials, or seeking additional training. Should demonstrate understanding of how each stage builds on the previous one.',
      order: 9,
    },
    {
      question: 'A sales manager notices that their team has a strong lead-to-opportunity conversion rate (40%) but a very low opportunity-to-close rate (10%). Based on your understanding of sales metrics and the sales funnel, diagnose what this pattern suggests, identify three possible root causes, and recommend three specific actions the team could take to improve performance.',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should interpret the pattern: strong early conversion but weak closing suggests a gap between generating qualified opportunities and actually closing deals. Should identify at least three possible root causes: weak presentation skills, unresolved objections, poor qualification despite high lead volume, competitive pressure, or pricing issues. Should recommend specific actions for each root cause. Should demonstrate understanding of how funnel metrics relate to specific selling activities and skills.',
      order: 10,
    },
  ];

  for (const q of l8Questions) {
    await prisma.quizQuestion.create({
      data: { quizId: q8.id, ...q },
    });
  }

  console.log('Created Lesson 8 and quiz');

  // ========================================
  // FINAL EXAM
  // ========================================
  const exam = await prisma.finalExam.create({
    data: {
      courseId: course.id,
      title: 'Sales & CRM — Final Examination',
      description: 'Complete this proctored exam. You have 60 minutes. Passing score is 50%.',
      durationMin: 60,
      passingScore: 50,
    },
  });

  // MC Questions (1-15)
  const examMCQuestions = [
    {
      question: 'What is the primary distinction between professional selling and transactional selling?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Professional selling focuses on one-time transactions' },
        { id: 'b', text: 'Professional selling emphasizes consultative, value-based approaches and long-term relationships' },
        { id: 'c', text: 'Transactional selling requires more product knowledge' },
        { id: 'd', text: 'There is no meaningful difference between the two' },
      ]),
      correctOption: 'b',
      points: 1,
      order: 1,
    },
    {
      question: 'In the SPIN questioning methodology, which type of question explores the consequences and effects of a customer\'s problem?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Situation questions' },
        { id: 'b', text: 'Problem questions' },
        { id: 'c', text: 'Implication questions' },
        { id: 'd', text: 'Need-payoff questions' },
      ]),
      correctOption: 'c',
      points: 1,
      order: 2,
    },
    {
      question: 'What does the BANT framework stand for in lead qualification?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Budget, Authority, Need, Timeline' },
        { id: 'b', text: 'Brand, Analysis, Negotiation, Terms' },
        { id: 'c', text: 'Business, Awareness, Network, Technology' },
        { id: 'd', text: 'Benchmark, Assessment, Nurture, Transfer' },
      ]),
      correctOption: 'a',
      points: 1,
      order: 3,
    },
    {
      question: 'Which sales stage involves identifying potential customers who might benefit from your product or service?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Closing' },
        { id: 'b', text: 'Presenting' },
        { id: 'c', text: 'Prospecting' },
        { id: 'd', text: 'Follow-up' },
      ]),
      correctOption: 'c',
      points: 1,
      order: 4,
    },
    {
      question: 'What is the key difference between a feature and a benefit?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Features are more expensive than benefits' },
        { id: 'b', text: 'Features describe what the product does; benefits describe what it does for the customer' },
        { id: 'c', text: 'Benefits are always more important than features' },
        { id: 'd', text: 'Features are technical; benefits are emotional' },
      ]),
      correctOption: 'b',
      points: 1,
      order: 5,
    },
    {
      question: 'What does the LAER framework stand for?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Listen, Argue, Explain, Resolve' },
        { id: 'b', text: 'Listen, Acknowledge, Explore, Respond' },
        { id: 'c', text: 'Learn, Analyze, Evaluate, Recommend' },
        { id: 'd', text: 'Lead, Assist, Educate, Report' },
      ]),
      correctOption: 'b',
      points: 1,
      order: 6,
    },
    {
      question: 'In win-win negotiation, what is the difference between a position and an interest?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Positions are more important than interests' },
        { id: 'b', text: 'A position is what someone says they want; an interest is why they want it' },
        { id: 'c', text: 'Interests are always financial; positions are non-financial' },
        { id: 'd', text: 'There is no meaningful difference' },
      ]),
      correctOption: 'b',
      points: 1,
      order: 7,
    },
    {
      question: 'What is a key advantage of HubSpot CRM for small businesses?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'It offers the most powerful enterprise features' },
        { id: 'b', text: 'It has a generous free tier with a user-friendly interface' },
        { id: 'c', text: 'It is the only platform that works offline' },
        { id: 'd', text: 'It provides unlimited customization options' },
      ]),
      correctOption: 'b',
      points: 1,
      order: 8,
    },
    {
      question: 'What does lead scoring do in a CRM system?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'It assigns performance grades to salespeople' },
        { id: 'b', text: 'It uses data to prioritize leads based on their likelihood to convert' },
        { id: 'c', text: 'It scores leads for pricing negotiations' },
        { id: 'd', text: 'It automatically closes deals with high-scoring leads' },
      ]),
      correctOption: 'b',
      points: 1,
      order: 9,
    },
    {
      question: 'According to research, how much more does it cost to acquire a new customer compared to retaining an existing one?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'About the same cost' },
        { id: 'b', text: 'Two to three times more' },
        { id: 'c', text: 'Five to seven times more' },
        { id: 'd', text: 'Ten to fifteen times more' },
      ]),
      correctOption: 'c',
      points: 1,
      order: 10,
    },
    {
      question: 'What is the service recovery paradox?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Customers prefer no problems at all' },
        { id: 'b', text: 'Customers who experience well-resolved problems become more loyal than those who never had a problem' },
        { id: 'c', text: 'Recovering from service failure is impossible' },
        { id: 'd', text: 'Service recovery always costs more than prevention' },
      ]),
      correctOption: 'b',
      points: 1,
      order: 11,
    },
    {
      question: 'What is the sales pipeline?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'A list of all past customers' },
        { id: 'b', text: 'A visual representation of all sales opportunities at different stages of the process' },
        { id: 'c', text: 'A document outlining commission structures' },
        { id: 'd', text: 'A database of prospect contact information' },
      ]),
      correctOption: 'b',
      points: 1,
      order: 12,
    },
    {
      question: 'Why is ethical selling particularly important in African business contexts?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'African governments enforce stricter regulations' },
        { id: 'b', text: 'Relationship-driven markets mean reputation spreads quickly through networks' },
        { id: 'c', text: 'African customers are less forgiving of mistakes' },
        { id: 'd', text: 'Commission structures are lower in Africa' },
      ]),
      correctOption: 'b',
      points: 1,
      order: 13,
    },
    {
      question: 'What three elements contribute to building trust in a sales relationship?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'Price, speed, and convenience' },
        { id: 'b', text: 'Competence, character, and connection' },
        { id: 'c', text: 'Knowledge, experience, and charisma' },
        { id: 'd', text: 'Honesty, reliability, and friendliness' },
      ]),
      correctOption: 'b',
      points: 1,
      order: 14,
    },
    {
      question: 'In pipeline forecasting, how is the weighted forecast calculated?',
      type: 'MC',
      options: JSON.stringify([
        { id: 'a', text: 'By adding up all opportunities regardless of stage' },
        { id: 'b', text: 'By multiplying the value of opportunities at each stage by their probability of closing' },
        { id: 'c', text: 'By using only the most recent quarter\'s data' },
        { id: 'd', text: 'By asking each salesperson for their personal estimate' },
      ]),
      correctOption: 'b',
      points: 1,
      order: 15,
    },
  ];

  for (const q of examMCQuestions) {
    await prisma.finalExamQuestion.create({
      data: { examId: exam.id, ...q },
    });
  }

  // OPEN Questions (16-20)
  const examOpenQuestions = [
    {
      question: 'A customer tells you they need to "cut costs." Using the SPIN questioning framework, describe how you would move this surface-level statement into a deeper understanding of their true needs. Include at least one example question for each of the four SPIN categories and explain why each type of question is valuable.',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should demonstrate progression through all four SPIN categories: Situation (gathering facts about current costs), Problem (identifying specific cost challenges), Implication (exploring consequences of high costs), and Need-payoff (exploring what cost savings would mean). Should include at least one specific example question per category. Should explain why each type of question is valuable and how they work together to build a complete picture of the customer\'s needs.',
      points: 2,
      order: 16,
    },
    {
      question: 'Describe the complete LAER framework for objection handling. For each step, explain what the salesperson should do and provide a specific example of how it might be used when a customer objects that "your product is too expensive." Why is the order of the steps important?',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should define all four steps: Listen (giving full attention, not interrupting), Acknowledge (recognizing validity of concern), Explore (asking questions to understand root cause), Respond (providing tailored, evidence-based response). Should provide a specific example for each step in the context of a price objection. Should explain why the order matters: rushing to respond before exploring leads to responses that miss the mark and damage credibility.',
      points: 2,
      order: 17,
    },
    {
      question: 'Compare and contrast HubSpot and Salesforce CRM platforms. For each platform, describe its key strengths, ideal use case, and target audience. Consider factors such as company size, budget, technical requirements, and sales process complexity in your analysis.',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should compare the two platforms across multiple dimensions: ease of use, pricing (free tier vs. enterprise), customization, analytics, integrations, and target audience. Should explain that HubSpot is best for small businesses and those new to CRM due to its free tier and user-friendly interface. Should explain that Salesforce is best for enterprise organizations with complex sales processes due to its power, customization, and advanced analytics. Should provide specific reasoning for each recommendation.',
      points: 2,
      order: 18,
    },
    {
      question: 'Explain the service recovery paradox and describe how a business can effectively leverage it. What are the key qualities demonstrated during exceptional problem resolution, and how do these qualities build customer loyalty? Provide an example of how this might work in an African business context.',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should define the service recovery paradox: customers who experience well-resolved problems become more loyal than those who never had a problem. Should identify the key qualities: competence, responsiveness, empathy, and fairness. Should describe how to leverage it through clear reporting channels, empowered frontline staff, follow-up procedures, and learning processes. Should provide an example relevant to the African context where relationship and trust are paramount.',
      points: 2,
      order: 19,
    },
    {
      question: 'A sales manager notices that their team has a strong lead-to-opportunity conversion rate (40%) but a very low opportunity-to-close rate (10%). Based on your understanding of sales metrics, the sales funnel, and performance improvement, diagnose what this pattern suggests, identify three possible root causes, and recommend three specific actions the team could take to improve performance.',
      type: 'OPEN',
      options: '[]',
      correctOption: '',
      rubric: 'Should interpret the pattern: strong early conversion but weak closing suggests a gap between generating qualified opportunities and actually closing deals. Should identify at least three possible root causes: weak presentation skills, unresolved objections, poor qualification despite high lead volume, competitive pressure, or pricing issues. Should recommend specific actions for each root cause. Should demonstrate understanding of how funnel metrics relate to specific selling activities and skills.',
      points: 2,
      order: 20,
    },
  ];

  for (const q of examOpenQuestions) {
    await prisma.finalExamQuestion.create({
      data: { examId: exam.id, ...q },
    });
  }

  console.log('Created Final Exam with 15 MC + 5 OPEN questions');
  console.log('=== Seed complete for Course 10 (Sales & CRM) ===');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
