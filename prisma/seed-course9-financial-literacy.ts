import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const course = await prisma.course.findUnique({ where: { slug: 'financial-literacy' } });
  if (!course) { console.error('Course not found'); return; }

  // Clean up existing data
  const existingLessons = await prisma.lesson.findMany({ where: { courseId: course.id }, select: { id: true } });
  const lessonIds = existingLessons.map(l => l.id);
  if (lessonIds.length > 0) {
    const existingQuizzes = await prisma.quiz.findMany({ where: { lessonId: { in: lessonIds } }, select: { id: true } });
    const quizIds = existingQuizzes.map(q => q.id);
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

  console.log('Seeded course: ' + course.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // LESSON 1: Understanding Money & Financial Basics
  // ═══════════════════════════════════════════════════════════════════════════

  const lesson1 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Understanding Money & Financial Basics',
      
      order: 1,
      content: `<h3>Introduction</h3>
<p>Money is one of the most important inventions in human history. It serves as a medium of exchange, a unit of account, and a store of value — three fundamental functions that make modern commerce possible. Without money, we would be forced to rely on barter, the direct exchange of goods and services, which is enormously inefficient. Imagine trying to buy groceries by trading your programming skills directly with a farmer. You would need to find a farmer who needs exactly what you offer, and you would need to agree on a fair exchange rate. Money eliminates this problem by providing a universally accepted intermediary that everyone can use.</p>

<p>In Africa, the story of money is particularly rich and diverse. Long before European colonizers arrived, African civilizations had sophisticated systems of trade and currency. Cowrie shells were used as currency across West Africa for centuries, accepted from the shores of the Atlantic to the interior of the continent. The Aksumite Empire in present-day Ethiopia minted its own coins as early as the 3rd century CE, trading with the Roman Empire, India, and Arabia. In the Great Zimbabwe civilization, gold and ivory served as stores of wealth that connected sub-Saharan Africa to global trade networks. These historical examples remind us that Africa has always been home to innovative economic thinking.</p>

<h3>The Three Functions of Money</h3>
<p><strong>Medium of Exchange:</strong> Money can be used to purchase goods and services. When you receive your salary in naira, dollars, or shillings, you can walk into any shop and buy what you need. This is the most basic function — money eliminates the need for double coincidence of wants that makes barter systems impractical.</p>

<p><strong>Unit of Account:</strong> Money provides a common measure of value. When a shirt costs 5,000 shillings and a meal costs 1,000 shillings, you immediately understand their relative worth. Without a common unit of account, comparing the value of different goods becomes extremely difficult. If you had to express the price of a shirt in terms of how many chickens it is worth, and the price of a meal in terms of how many liters of water it is worth, comparison would be nearly impossible.</p>

<p><strong>Store of Value:</strong> Money allows you to save purchasing power for the future. If you earn money today and want to spend it next month or next year, money preserves its value over time (assuming reasonable inflation). This function enables saving, investment, and long-term financial planning. However, it is important to understand that inflation gradually erodes the purchasing power of money, which is why simply hoarding cash under your mattress is not a sound financial strategy.</p>

<h3>Forms of Money</h3>
<p>Money exists in several forms, each with its own advantages and limitations. <strong>Commodity money</strong> consists of objects that have intrinsic value, such as gold, silver, or salt. In medieval West Africa, salt was so valuable that it was sometimes used as currency — the word "salary" actually derives from the Latin word for salt. <strong>Fiat money</strong> is the form of money most of us use daily. It is government-issued currency that is not backed by a physical commodity like gold but rather by the trust and authority of the issuing government. The Nigerian naira, the Kenyan shilling, and the South African rand are all examples of fiat money.</p>

<p><strong>Digital and electronic money</strong> has become increasingly dominant in the 21st century. This includes bank deposits that exist only as numbers in a computer system, mobile money balances on platforms like M-Pesa, and even cryptocurrencies like Bitcoin. In Africa, mobile money has been transformative. Kenya's M-Pesa, launched in 2007, allowed millions of people to send and receive money using basic mobile phones without needing a traditional bank account. This innovation demonstrated that financial inclusion does not require expensive brick-and-mortar infrastructure.</p>

<h3>The Time Value of Money</h3>
<p>One of the most important concepts in financial literacy is the time value of money (TVM). The principle states that a sum of money available today is worth more than the same sum in the future. This is because money available today can be invested to earn returns. If someone offered you 100,000 shillings today or 100,000 shillings one year from now, you should choose the money today — because you could invest it and earn interest over the year.</p>

<p>The mathematical formula for future value is: FV = PV × (1 + r)^n, where FV is future value, PV is present value, r is the interest rate, and n is the number of periods. For example, if you invest 50,000 shillings at an annual interest rate of 10% for 5 years, the future value would be 50,000 × (1.10)^5 = 80,525 shillings. That 30,525 shillings in growth represents the power of compound interest, which Albert Einstein allegedly called the eighth wonder of the world.</p>

<p>The reverse is also true: a sum of money in the future is worth less than the same sum today. This concept, called present value, is critical when evaluating investments, loans, and financial decisions. Understanding TVM helps you make better decisions about saving, investing, and borrowing.</p>

<h3>Setting Financial Goals</h3>
<p>Financial literacy begins with clear goal-setting. Without specific goals, financial decisions become random and reactive rather than strategic and proactive. Financial goals are typically categorized into three timeframes: <strong>short-term goals</strong> (achievable within one year, such as building an emergency fund or paying off a credit card), <strong>medium-term goals</strong> (achievable in one to five years, such as buying a reliable vehicle or funding a professional certification), and <strong>long-term goals</strong> (achievable in five or more years, such as purchasing a home, funding a child's education, or retiring comfortably).</p>

<p>Effective financial goals follow the SMART framework: Specific, Measurable, Achievable, Relevant, and Time-bound. Instead of saying "I want to save money," a SMART goal would be "I want to save 500,000 shillings for a six-month emergency fund within the next 18 months by setting aside 28,000 shillings per month." This specificity transforms a vague intention into an actionable plan. Writing your goals down increases the likelihood of achieving them by 42%, according to research by Dr. Gail Matthews at Dominican University.</p>

<h3>Understanding Your Relationship with Money</h3>
<p>Your attitude toward money is shaped by your upbringing, culture, personal experiences, and education. Some people view money as a source of anxiety, while others see it as a tool for freedom. Some cultures encourage open discussion of finances, while others consider it taboo. Recognizing your personal money narrative — the stories you tell yourself about money — is the first step toward building a healthier financial life. Common money myths include "money is the root of all evil," "rich people are greedy," and "I'm not good with numbers." These beliefs can unconsciously sabotage your financial progress.</p>

<p>Research in behavioral economics has identified several cognitive biases that affect financial decisions. <strong>Loss aversion</strong> makes us feel the pain of losing money more intensely than the pleasure of gaining the same amount, which can lead to avoiding beneficial investments. <strong>Present bias</strong> causes us to prioritize immediate rewards over future benefits, making saving difficult. <strong>Anchoring</strong> makes us rely too heavily on the first piece of information we encounter when making decisions. <strong>Confirmation bias</strong> causes us to seek out information that confirms our existing beliefs about money while ignoring contradictory evidence. Understanding these biases helps you make more rational financial choices and develop healthier money habits.</p>

<p>Cultural attitudes toward money also play a significant role. In many African societies, communal financial obligations — supporting extended family members, contributing to community projects, participating in ceremonial expenses — create financial pressures that are less common in individualistic Western cultures. These obligations are valuable for social cohesion but can complicate personal financial planning. The key is finding a balance between honoring communal responsibilities and maintaining personal financial health. Setting clear boundaries, communicating openly with family members about your financial capacity, and planning for communal expenses within your budget — rather than treating them as unexpected drains — are strategies that preserve both relationships and financial stability.</p>

<h3>The Difference Between Income, Wealth, and Cash Flow</h3>
<p>Many people confuse income, wealth, and cash flow, but understanding the distinction is critical for financial success. <strong>Income</strong> is the money flowing into your account each month — your salary, freelance earnings, business revenue, or investment returns. Income is what you earn. <strong>Wealth</strong> is what you keep and accumulate over time. It is the total value of everything you own minus everything you owe. Wealth is what creates long-term financial security. <strong>Cash Flow</strong> is the movement of money in and out of your accounts. Positive cash flow means more money comes in than goes out. Negative cash flow means you are spending more than you earn — and this is unsustainable regardless of how much you earn.</p>

<p>Consider this example: a doctor earning 500,000 shillings per month but spending 510,000 is going deeper into debt every month. A teacher earning 150,000 per month but saving 30,000 is building positive wealth. Over 20 years, the teacher may be wealthier than the doctor. Managing cash flow is the single most important financial skill you can develop, and it is the foundation upon which all other financial skills are built.</p>

<h3>Understanding Inflation</h3>
<p>Inflation is the gradual increase in the cost of goods and services over time. If inflation is 8% per year, something that costs 1,000 shillings today will cost 1,080 shillings next year. Inflation erodes the purchasing power of your money. This has a critical implication: money sitting idle is losing value. If your savings earn 2% interest but inflation is 8%, you are effectively losing 6% of your purchasing power each year. This is why investing — not just saving — is essential for long-term financial health.</p>

<p>Africa has historically experienced higher inflation rates than developed economies, making this principle even more important. Countries like Nigeria, Ghana, and Ethiopia have experienced inflation rates exceeding 20% in recent years, meaning cash savings lose value rapidly. Even in more stable economies like Kenya and South Africa, inflation typically runs at 5-8%, meaning your savings need to earn at least that much just to maintain their value. Understanding inflation is essential for making informed decisions about where to keep your money and how much to save versus invest.</p>

<h3>Financial Literacy in the Digital Age</h3>
<p>The digital revolution has created both opportunities and challenges for financial literacy. On one hand, digital tools have made financial information more accessible than ever. You can learn about investing, budgeting, and money management through free online courses, podcasts, YouTube videos, and mobile apps. On the other hand, the proliferation of financial products — from cryptocurrency to complex investment derivatives — has made it harder to distinguish between legitimate opportunities and scams. Developing strong financial literacy is your best defense against fraud and your best tool for taking advantage of legitimate opportunities.</p>

<p>In Africa, financial literacy is particularly important because the financial landscape is evolving rapidly. New products, platforms, and regulations emerge constantly. The people who thrive financially are those who stay informed, ask questions, and continuously educate themselves. Start by following reputable financial educators, reading personal finance books, and joining financial literacy communities. Knowledge is the foundation of all financial success.</p>

<p>Practical resources for building financial literacy include free courses from organizations like Khan Academy, Investopedia, and the African Institute of Financial Markets and Risk Management. Local resources — such as your country's central bank financial literacy programs, nonprofit organizations focused on economic empowerment, and community savings group networks — provide context-specific knowledge that global resources may lack. The goal is not to become a financial expert overnight but to build a foundation of knowledge that improves every financial decision you make.</p>

<h3>Summary</h3>
<p>In this lesson, we explored the fundamental nature of money, its three core functions as a medium of exchange, unit of account, and store of value, and its rich history across the African continent. We examined different forms of money — from cowrie shells to mobile wallets — and learned why the time value of money is a critical concept for financial decision-making. We discussed the important distinction between income, wealth, and cash flow, and how understanding inflation is essential for preserving purchasing power. Finally, we discussed the importance of setting SMART financial goals and understanding the psychological dimensions of our relationship with money. With these foundations in place, you are ready to learn practical frameworks for managing your money effectively.</p>`,
      durationMinutes: 30,
    },
  });

  console.log('Created lesson 1: ' + lesson1.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // LESSON 2: Budgeting Frameworks That Work
  // ═══════════════════════════════════════════════════════════════════════════

  const lesson2 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Budgeting Frameworks That Work',
      
      order: 2,
      content: `<h3>Introduction</h3>
<p>A budget is a plan for your money. It tells every shilling, dollar, or naira where to go before the month begins. Without a budget, money tends to disappear — you reach the end of the month wondering where it all went. This phenomenon, sometimes called the "mystery of the missing money," affects people at every income level. Studies show that even high-income earners frequently live paycheck to paycheck because they lack a system for directing their finances. A budget is not a restriction; it is a tool for freedom. When you tell your money where to go, you take control of your financial life rather than letting circumstances dictate it.</p>

<p>Budgeting is especially important in African economies where income can be irregular. Many people on the continent earn money through informal work, seasonal agriculture, freelance projects, or multiple small income streams. A rigid budget designed for a predictable corporate salary may not work for someone whose income fluctuates month to month. That is why understanding multiple budgeting frameworks is valuable — you can choose or adapt the one that best fits your situation.</p>

<h3>The 50/30/20 Rule</h3>
<p>The 50/30/20 rule, popularized by Senator Elizabeth Warren in her book "All Your Worth," is one of the simplest and most popular budgeting frameworks. It divides your after-tax income into three categories: 50% for needs, 30% for wants, and 20% for savings and debt repayment.</p>

<p><strong>Needs (50%):</strong> These are expenses that are essential for survival and basic functioning. They include rent or mortgage payments, utilities (electricity, water, internet), groceries, transportation to work, insurance premiums, and minimum debt payments. If your monthly take-home pay is 200,000 shillings, you should aim to spend no more than 100,000 shillings on needs. The key question to ask is: "If I didn't pay this expense, would there be serious consequences?" If the answer is yes, it is a need.</p>

<p><strong>Wants (30%):</strong> These are expenses that improve your quality of life but are not strictly necessary. They include dining out, entertainment subscriptions, new clothing, gym memberships, vacations, and hobbies. Using the same example of 200,000 shillings, you would allocate 60,000 shillings to wants. It is important not to judge yourself for spending on wants — they are a legitimate part of a balanced life. The problem arises when wants silently creep into the needs category, inflating your essential expenses beyond sustainable levels.</p>

<p><strong>Savings and Debt (20%):</strong> This portion is directed toward building your financial future. It includes contributions to emergency funds, retirement accounts, investment portfolios, and extra payments toward high-interest debt. For a 200,000 shilling income, this means 40,000 shillings per month going toward savings or debt reduction. This 20% is what separates people who build wealth over time from those who remain financially vulnerable despite decent incomes.</p>

<p>The 50/30/20 rule works well for people with stable, predictable incomes. Its simplicity makes it easy to implement immediately without complex tracking. However, it may need adjustment for high-cost living areas where needs exceed 50%, or for people who want to accelerate wealth building by saving more than 20%.</p>

<h3>Zero-Based Budgeting</h3>
<p>Zero-based budgeting (ZBB) is a more detailed approach where every single unit of income is assigned a specific purpose before the month begins. The goal is to reach exactly zero — income minus all planned expenses, savings, and investments equals zero. This does not mean you spend everything; it means every shilling has a designated job, including savings and investments.</p>

<p>To create a zero-based budget, start with your total expected income for the month. Then list every expense category: housing, food, transportation, utilities, debt payments, savings, investments, entertainment, personal care, gifts, and so on. Assign a specific amount to each category until your income is fully allocated. For example, if you earn 150,000 shillings: housing gets 40,000, food gets 25,000, transportation gets 15,000, utilities get 10,000, debt payments get 20,000, emergency fund gets 15,000, investments get 10,000, entertainment gets 8,000, personal care gets 5,000, and miscellaneous gets 2,000 — totaling exactly 150,000.</p>

<p>The advantage of zero-based budgeting is its precision. It forces you to make intentional decisions about every shilling rather than spending passively and hoping there is enough left for savings. The downside is that it requires more time and discipline. You need to track spending carefully throughout the month to ensure you stay within each category's allocation. Many people use spreadsheets or budgeting apps to make this process more manageable. Despite the additional effort, zero-based budgeting is particularly effective for people who have struggled with budgets in the past because it eliminates ambiguity — every shilling has a clear assignment, and deviations from the plan are immediately visible.</p>

<p>Zero-based budgeting also excels at revealing spending patterns you might not otherwise notice. When you must assign every shilling a purpose, you become acutely aware of where your money actually goes versus where you think it goes. Many people discover that small, untracked expenses — subscriptions they forgot about, frequent small purchases, automatic renewals — consume far more than they realized. This awareness is the foundation of lasting financial change, because you cannot change what you do not measure.</p>

<h3>The Envelope Method</h3>
<p>The envelope method is a physical or digital system for controlling spending in variable categories. You create envelopes (literal or virtual) for each spending category — groceries, entertainment, clothing, dining out — and put a predetermined amount of cash in each envelope. When an envelope is empty, you stop spending in that category for the month.</p>

<p>This method is powerful because it creates a tangible, physical limit on spending. Research in behavioral economics shows that people spend more when using cards compared to cash because the pain of parting with physical money is more psychologically real than swiping a card. The envelope method leverages this psychological effect to enforce discipline. In the digital age, many banking apps and mobile wallets now offer virtual envelope or "bucket" features that replicate this concept without requiring physical cash.</p>

<p>The envelope method works particularly well for categories where overspending is common, such as groceries, dining out, and entertainment. It is less practical for fixed expenses like rent or insurance, which are typically paid electronically. A common approach is to use the envelope method for variable spending while handling fixed expenses through automatic transfers or payments.</p>

<h3>Tracking Tools and Technology</h3>
<p>Modern technology has made budgeting easier than ever. Spreadsheet applications like Google Sheets and Microsoft Excel allow you to create custom budgets with formulas that automatically calculate totals and remaining balances. Budgeting apps like YNAB (You Need A Budget), Mint, and local alternatives such as Payday in Nigeria or 22Seven in South Africa can sync with your bank accounts and categorize transactions automatically.</p>

<p>When choosing a tracking tool, consider these factors: <strong>Ease of use</strong> — the best budget is one you will actually use consistently. If an app is too complicated, you will abandon it. <strong>Bank integration</strong> — automatic import of transactions saves time and reduces manual data entry errors. <strong>Customization</strong> — your budget categories should reflect your actual spending patterns, not generic templates. <strong>Security</strong> — ensure any app you use has strong encryption and does not store your banking passwords in plain text.</p>

<p>For those who prefer simplicity, a basic spreadsheet or even a notebook can be highly effective. The key is consistency — tracking your spending every day or at least every few days rather than trying to reconstruct an entire month from memory at the end.</p>

<h3>Common Budgeting Mistakes</h3>
<p>Several mistakes undermine budgeting efforts. <strong>Being too restrictive:</strong> A budget that eliminates all fun is doomed to fail. Humans need enjoyment and variety. Build in reasonable amounts for wants so you don't feel deprived and abandon the system entirely. <strong>Ignoring irregular expenses:</strong> Annual insurance premiums, vehicle maintenance, holiday gifts, and school fees can wreck a monthly budget if not planned for. Divide annual costs by 12 and save that amount each month in a dedicated fund. <strong>Failing to adjust:</strong> Your income and expenses change over time. A budget created in January may be obsolete by June. Review and adjust your budget monthly or at least quarterly. <strong>Not tracking small purchases:</strong> A 500-shilling snack here and a 1,000-shilling taxi ride there can add up to tens of thousands per month. These "death by a thousand cuts" are the most common reason budgets fail. <strong>Trying to budget perfectly from day one:</strong> Your first budget will be wrong. That is normal. The goal is to improve gradually, not to achieve perfection immediately.</p>

<p>Another frequently overlooked mistake is failing to account for lifestyle inflation — the tendency to increase spending as income grows. When you receive a raise or bonus, it is tempting to upgrade your lifestyle: a bigger apartment, a nicer car, more frequent dining out. While some lifestyle improvement is natural and healthy, allowing spending to rise in lockstep with income prevents you from building wealth. The most financially successful people practice conscious lifestyle inflation — they deliberately save most of each income increase rather than spending it.</p>

<h3>Budgeting for Irregular Income</h3>
<p>If your income varies from month to month — common for freelancers, gig workers, farmers, and small business owners — traditional fixed-budgeting approaches need modification. One effective strategy is to budget based on your lowest expected monthly income. When you earn more than the minimum, the surplus goes into a buffer fund that covers months when income is below average. Another approach is to calculate your average monthly income over the past 12 months and use that as your baseline budget, while maintaining a larger emergency fund to smooth out fluctuations.</p>

<p>For seasonal workers — such as agricultural producers whose income peaks during harvest periods — budgeting requires forward planning. During high-income months, allocate a significant portion of earnings to a "lean months fund" that covers expenses during off-seasons. Calculate your total annual essential expenses, divide by 12, and save that amount each month regardless of current income. This approach transforms volatile income into predictable budgeting, reducing financial stress and preventing the feast-or-famine cycle that traps many seasonal earners.</p>

<h3>Family Budgeting and Financial Communication</h3>
<p>Budgeting becomes significantly more complex — and more important — when a household includes multiple earners, dependents, or shared financial responsibilities. Family budgeting requires open, honest communication about money, which many cultures discourage. However, research consistently shows that couples who discuss finances regularly report higher relationship satisfaction and lower financial stress. The absence of financial communication does not prevent financial problems — it merely ensures they come as surprises.</p>

<p>An effective family budgeting approach involves several steps. First, hold a monthly "money meeting" where all earners in the household review income, expenses, savings progress, and upcoming financial obligations. Second, establish shared financial goals (such as saving for a home, funding children's education, or building an emergency fund) alongside individual goals (personal spending, hobbies, personal savings). Third, agree on spending thresholds — amounts above which both partners must consult before purchasing. This prevents conflict and ensures both partners feel respected in financial decisions.</p>

<p>For households with dependents, budgeting must account for costs that may not be monthly but are predictable: school fees, medical check-ups, holiday celebrations, and family support obligations. Many African families also provide financial support to extended family members — parents, siblings, or relatives — which must be included in the budget as a planned expense rather than an afterthought. Failing to budget for these obligations is one of the most common reasons family budgets fail, as unplanned transfers create shortfalls that cascade through the rest of the budget.</p>

<h3>Summary</h3>
<p>Budgeting is the foundation of financial management. We explored four major frameworks: the 50/30/20 rule for simplicity, zero-based budgeting for precision, the envelope method for spending control, and digital tools for convenient tracking. We also addressed common mistakes that cause budgets to fail, strategies for managing irregular income, and the critical importance of family financial communication. The most important takeaway is that the best budget is the one you actually follow consistently. Start simple, track your spending, and refine your approach over time. Financial discipline is not about restriction — it is about intentionality, ensuring that every shilling you earn works toward the life you want to build.</p>`,
      durationMinutes: 30,
    },
  });

  console.log('Created lesson 2: ' + lesson2.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // LESSON 3: Saving Strategies & Emergency Funds
  // ═══════════════════════════════════════════════════════════════════════════

  const lesson3 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Saving Strategies & Emergency Funds',
      
      order: 3,
      content: `<h3>Introduction</h3>
<p>Saving money is one of the most important financial habits you can develop, yet it is also one of the most difficult. Despite knowing that saving is important, many people struggle to set aside money consistently. A 2023 survey by the Global Financial Literacy Excellence Center found that nearly 60% of adults globally do not have enough savings to cover an unexpected expense of just 1,000 dollars. In Africa, where social safety nets are limited and economic volatility can be high, the ability to save is not just a financial skill — it is a survival strategy.</p>

<p>The challenge of saving is not primarily about income level. Research consistently shows that people at all income levels struggle to save. The real challenge is behavioral — our brains are wired to prioritize immediate rewards over future benefits. This phenomenon, known as present bias, means that the discomfort of parting with money today feels more real than the abstract benefit of having that money available months or years from now. Understanding this psychological tendency is the first step toward overcoming it.</p>

<h3>Pay Yourself First</h3>
<p>The most powerful saving strategy is deceptively simple: pay yourself first. This means treating savings as a non-negotiable expense — the first thing you do when you receive income, not the last thing you do with whatever is left over. When you save last, you are competing against every other spending impulse in your life. When you save first, you are forced to live on the remainder, and remarkably, most people adapt to this adjustment within a few weeks.</p>

<p>To implement this strategy, set up an automatic transfer from your checking account to your savings account on the same day your salary or income arrives. Start with an amount that feels manageable — even 5% of your income is a valid starting point. The key is consistency, not magnitude. Over time, you can increase the percentage as your income grows or as you identify expenses that can be reduced. The psychological effect of seeing your savings balance grow is motivating and creates a positive feedback loop.</p>

<h3>How Much Should Your Emergency Fund Hold?</h3>
<p>An emergency fund is money set aside specifically for unexpected expenses or financial disruptions. Financial advisors typically recommend saving between three and six months of essential living expenses. To calculate your target, list your monthly non-negotiable costs: rent or mortgage, utilities, food, transportation, insurance, and minimum debt payments. If these total 100,000 shillings per month, your emergency fund target is between 300,000 and 600,000 shillings.</p>

<p>Your personal circumstances affect where you fall in the three-to-six-month range. <strong>Single with stable employment:</strong> Three months may be sufficient, as you have lower expenses and can reduce spending quickly if needed. <strong>Family with dependents:</strong> Aim for six months or more, as your financial obligations are greater and the impact of income loss is more severe. <strong>Self-employed or freelancer:</strong> Six to twelve months is advisable, because income is less predictable and you do not have an employer-provided safety net. <strong>In a high-risk industry:</strong> If your field is volatile or layoffs are common, err toward the higher end of the range.</p>

<p>It is crucial to distinguish between true emergencies and other financial needs. An emergency is an unexpected, necessary expense — a medical bill, urgent car repair, or job loss. It is not a vacation, a new phone, or a sale at your favorite store. If you use your emergency fund for non-emergencies, you will deplete it and find yourself vulnerable when a real crisis occurs. Some people keep their emergency fund in a separate bank account or even at a different bank to create a psychological barrier against impulse withdrawals.</p>

<h3>High-Yield Savings Accounts</h3>
<p>Where you keep your savings matters significantly. A regular savings account at a traditional bank might offer interest rates of 1-3% annually, which often fails to keep pace with inflation. In many African countries, inflation rates of 8-15% mean that money sitting in a low-interest account is actually losing purchasing power over time. High-yield savings accounts, online banks, and money market funds typically offer substantially higher interest rates.</p>

<p>In Nigeria, digital banks and fintech platforms like PiggyVest, Cowrywise, and CloudFlex offer savings rates of 10-20% annually, significantly above traditional bank rates. In Kenya, platforms like M-Shwari and KCB M-Pesa offer competitive returns on savings. In South Africa, Discovery Bank and TymeBank offer enhanced savings rates. The key is to research options in your specific market and choose a platform that offers both competitive returns and strong security.</p>

<p>When evaluating savings options, consider three factors: <strong>Liquidity</strong> — how quickly can you access your money if needed? An emergency fund should be in an easily accessible account, not locked in a fixed-term deposit. <strong>Interest rate</strong> — higher rates help your savings grow faster and combat inflation. <strong>Safety</strong> — ensure the institution is regulated by your country's central bank or financial regulatory authority, and check whether deposits are insured or guaranteed.</p>

<h3>Behavioral Strategies for Saving</h3>
<p>Since the biggest obstacle to saving is psychological, effective saving strategies address behavior as much as math. <strong>The 24-hour rule:</strong> For any non-essential purchase above a certain threshold (say, 5,000 shillings), wait 24 hours before buying. Many impulse purchases lose their appeal after a cooling-off period. <strong>Visualize your goals:</strong> Keep a picture of your savings goal — a home, a car, a trip — somewhere visible. Research shows that vivid mental imagery of a goal increases motivation to work toward it. <strong>Round-up savings:</strong> Many banking apps now offer features that round up your purchases to the nearest whole number and save the difference. Buying something for 1,450 shillings would round up to 1,500, with 50 shillings going to savings. The amounts seem tiny, but they accumulate surprisingly fast.</p>

<p><strong>Challenge yourself:</strong> Savings challenges like the 52-week challenge (saving 1 shilling in week one, 2 in week two, and so on) or the no-spend challenge (going a day, week, or month without non-essential spending) gamify saving and make it more engaging. <strong>Find an accountability partner:</strong> Share your savings goals with a trusted friend or family member. Regular check-ins create social accountability that helps you stay on track. <strong>Celebrate milestones:</strong> When you reach 25%, 50%, or 75% of your savings goal, acknowledge the achievement. Positive reinforcement strengthens the saving habit.</p>

<h3>Automating Your Savings</h3>
<p>Automation is perhaps the single most effective tool for building savings. When saving is automatic, it removes the need for willpower and decision-making each month. Set up automatic transfers to move money from your income account to your savings account on payday. Many banks and mobile money platforms allow you to create standing orders or recurring transfers for this purpose. The beauty of automation is that once it is set up, you do not have to think about it — the money moves before you have a chance to spend it. Research shows that people who automate their savings save significantly more than those who manually transfer money each month.</p>

<p>Consider creating multiple savings "buckets" for different purposes: one for emergencies (untouchable except for true emergencies), one for short-term goals (travel, electronics, clothing), and one for long-term goals (home purchase, education, retirement). This segmentation helps you track progress toward specific objectives and reduces the temptation to dip into long-term savings for short-term wants. Many digital banks now offer this bucketing feature natively within their apps, making it easy to set up and manage.</p>

<h3>Building Savings on a Low Income</h3>
<p>If your income barely covers your expenses, saving can feel impossible. However, even small amounts matter. Start with whatever you can — 500 shillings per month is infinitely more than zero. As your income grows, increase your savings rate. Additionally, look for ways to reduce expenses without reducing quality of life. Cook at home instead of buying prepared food. Use public transportation or carpool. Negotiate bills like internet and insurance. Cancel subscriptions you do not actively use. Every shilling saved is a shilling earned.</p>

<p>Another powerful strategy is to save any unexpected income: tax refunds, work bonuses, gifts, or windfalls. Since this money was not part of your regular budget, saving it does not require any sacrifice. Many financial advisors recommend saving at least 50% of any windfall while using the rest for something enjoyable, maintaining the balance between financial responsibility and quality of life. Over time, these windfall savings can grow into substantial amounts that significantly accelerate your financial goals.</p>

<p>For low-income earners, the concept of "micro-savings" — saving very small amounts frequently — can be particularly effective. Mobile money platforms in Africa have made this easier than ever.储蓄 apps like M-Shwari in Kenya or PiggyVest in Nigeria allow users to save as little as 50-100 shillings at a time. Some platforms offer automated round-up savings, where every purchase is rounded to the nearest whole amount and the difference is saved. These micro-savings accumulate surprisingly quickly — saving just 50 shillings per day adds up to 18,250 shillings per year, a meaningful amount for most households.</p>

<h3>Saving for Specific Goals</h3>
<p>While emergency funds and general savings are essential, saving for specific, well-defined goals provides powerful motivation and clarity. The key is to separate goal-specific savings from your general emergency fund and to create a clear plan for reaching each goal. Common financial goals in the African context include education (personal or children's), home purchase or construction, vehicle acquisition, wedding or ceremony funding, and starting a business.</p>

<p>For each goal, calculate the total amount needed, the target date, and the monthly savings required to reach it. For example, if you want to save 2 million shillings for a home down payment in 4 years, you need to save approximately 41,700 shillings per month (assuming no interest). If you can earn 10% annual interest on your savings, the monthly requirement drops to approximately 33,000 shillings. Having this calculation written down transforms a vague aspiration into a concrete, actionable plan.</p>

<p>Separating goal-specific savings into dedicated accounts — sometimes called "sinking funds" — prevents the temptation to dip into long-term savings for short-term wants. Many digital banks now offer multiple savings buckets within a single account, each labeled for a specific purpose. This visual separation reinforces the purpose of each fund and creates a psychological barrier against casual withdrawals. When saving for a specific goal, the progress itself becomes motivating — watching the balance grow toward your target reinforces the saving habit and builds confidence in your ability to achieve larger financial objectives.</p>

<h3>The Power of Compound Savings</h3>
<p>When you save consistently and invest those savings, compound growth works in your favor. If you save 10,000 shillings per month at a 10% annual return, you will have approximately 2 million shillings after 10 years — even though you only contributed 1.2 million shillings. The remaining 800,000 shillings came from investment returns. Over 20 years, the same monthly savings would grow to approximately 7.6 million shillings, with 5.2 million coming from returns. This demonstrates why starting to save early and consistently is so important — time is your greatest ally in building wealth.</p>

<p>The relationship between savings rate and time to financial independence is dramatic. If you save 10% of your income, it will take approximately 50 years to reach financial independence. If you save 30%, it takes about 28 years. If you save 50%, it takes approximately 17 years. If you can save 70%, you can reach financial independence in just 8.5 years. While saving 70% is extreme and not realistic for most people, even modest increases in your savings rate can dramatically shorten the time to financial freedom.</p>

<h3>Summary</h3>
<p>Saving is the bridge between financial vulnerability and financial security. We learned the pay yourself first principle, how to calculate an appropriate emergency fund size, the importance of high-yield savings accounts, behavioral strategies that make saving easier, how automation can remove willpower from the equation, and the value of saving for specific goals. We also explored how compound savings works and how increasing your savings rate can dramatically shorten your path to financial independence. Remember that saving is a skill that improves with practice. Start where you are, be consistent, and watch your financial resilience grow over time. Every shilling saved is a step toward the financial security and freedom you deserve.</p>`,
      durationMinutes: 30,
    },
  });

  console.log('Created lesson 3: ' + lesson3.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // LESSON 4: Understanding Debt & Credit
  // ═══════════════════════════════════════════════════════════════════════════

  const lesson4 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Understanding Debt & Credit',
      
      order: 4,
      content: `<h3>Introduction</h3>
<p>Debt is a financial tool that can either build wealth or destroy it, depending on how it is used. Almost everyone will encounter debt at some point in their life — whether through student loans, a mortgage, a car loan, or credit card balances. Understanding how debt works, the difference between productive and destructive debt, and strategies for managing it is essential for financial health. In many African economies, access to credit is expanding rapidly through both traditional banks and fintech platforms, making financial literacy about debt more important than ever.</p>

<p>The average African consumer has limited access to formal credit compared to consumers in developed economies, but this is changing quickly. Mobile lending platforms like Branch, Tala, and FairMoney have made small, short-term loans available to millions of people who previously had no access to credit. While this increased access can be empowering — enabling people to start businesses, pay school fees, or handle emergencies — it also creates new risks for those who do not understand the terms and costs of borrowing.</p>

<h3>Good Debt vs. Bad Debt</h3>
<p>Not all debt is created equal. <strong>Good debt</strong> is borrowing that helps you build wealth, increase your earning potential, or acquire assets that appreciate in value over time. A mortgage used to buy a home is generally considered good debt because real estate tends to appreciate, the interest rate is typically low, and you build equity with each payment. A student loan used to finance education that increases your earning potential can be good debt, provided the cost of education is reasonable relative to the expected income increase. A business loan used to fund a profitable venture is good debt if the returns exceed the cost of borrowing.</p>

<p><strong>Bad debt</strong> is borrowing used to purchase depreciating assets or consumable items. Credit card debt used for vacations, dining out, or impulse purchases is bad debt. Payday loans with exorbitant interest rates used to cover daily expenses are bad debt. Loans taken to buy luxury items that lose value immediately — the latest smartphone when your current one works fine, or designer clothing — represent bad debt. The critical distinction is whether the borrowed money generates more value than it costs over time.</p>

<p>Some debt falls into a gray area. A car loan might be necessary for transportation to work, making it a practical investment in your earning capacity. However, borrowing more than you can afford for a luxury vehicle transforms it from practical to problematic. Context matters.</p>

<h3>How Interest Works</h3>
<p>Interest is the cost of borrowing money, expressed as a percentage of the principal (the amount borrowed). Understanding interest rates is crucial because they determine how much you will ultimately pay for any loan. There are two primary types of interest: <strong>simple interest</strong> and <strong>compound interest</strong>.</p>

<p>Simple interest is calculated only on the original principal. If you borrow 100,000 shillings at 10% simple interest for 3 years, you pay 10,000 shillings per year, totaling 30,000 shillings in interest. Compound interest, which is far more common in real-world lending, is calculated on the principal plus any previously accumulated interest. Using the same numbers with annual compounding, after year one you owe 110,000 shillings. In year two, 10% is calculated on 110,000 (not the original 100,000), resulting in 121,000. By year three, you owe 133,100 shillings. The difference is significant: 33,100 shillings in compound interest versus 30,000 in simple interest.</p>

<p>For borrowers, compound interest works against you — your debt grows faster than you might expect. For savers and investors, compound interest works in your favor — your money grows exponentially. This is why paying off high-interest debt quickly is so important: every day that compound interest accrues, you are falling further behind.</p>

<h3>Credit Scores Explained</h3>
<p>A credit score is a numerical representation of your creditworthiness — how likely you are to repay borrowed money. Credit scores typically range from 300 to 850 (though the specific range varies by country and scoring model). Higher scores indicate lower risk to lenders and unlock better borrowing terms, including lower interest rates, higher loan amounts, and more favorable repayment conditions.</p>

<p>Several factors influence your credit score: <strong>Payment history (approximately 35%):</strong> Making payments on time is the single most important factor. Even one late payment can significantly damage your score. <strong>Credit utilization (approximately 30%):</strong> This is the ratio of your current credit card balances to your credit limits. Keeping utilization below 30% (and ideally below 10%) demonstrates responsible credit management. <strong>Length of credit history (approximately 15%):</strong> Longer credit histories provide more data for scoring models to work with, generally leading to higher scores. <strong>Credit mix (approximately 10%):</strong> Having different types of credit — credit cards, installment loans, mortgage — shows you can manage various repayment structures. <strong>New credit inquiries (approximately 10%):</strong> Applying for multiple new credit accounts in a short period signals financial stress and lowers your score temporarily.</p>

<p>In many African countries, formal credit scoring systems are still developing. South Africa has the most mature system through credit bureaus like TransUnion, Experian, and XDS. Nigeria's credit reporting system has grown significantly with the establishment of CRC Credit Bureau and CreditRegistry. In countries without robust credit bureaus, lenders often rely on alternative data, such as mobile money transaction history, to assess creditworthiness.</p>

<h3>Debt Snowball vs. Debt Avalanche</h3>
<p>If you have multiple debts, two popular strategies can help you pay them off systematically. The <strong>debt snowball method</strong>, popularized by Dave Ramsey, involves paying off debts from smallest balance to largest, regardless of interest rate. You make minimum payments on all debts while directing extra money to the smallest balance. Once that is paid off, you roll that payment into the next smallest debt, creating a "snowball" effect. The psychological advantage is that you experience quick wins early, building motivation to continue.</p>

<p>The <strong>debt avalanche method</strong> involves paying off debts from highest interest rate to lowest, regardless of balance. This method saves the most money in interest over time because you eliminate the most expensive debts first. Mathematically, the avalanche is always superior. However, it may take longer to pay off the first debt, which can be discouraging. The best method is the one you will actually stick with — if you need psychological momentum, choose the snowball; if you are disciplined and motivated by numbers, choose the avalanche.</p>

<h3>Avoiding Predatory Lending</h3>
<p>Predatory lending practices exploit borrowers through deceptive terms, excessive fees, and unreasonable interest rates. In Africa, predatory lending has taken new forms through mobile lending apps that charge effective annual interest rates of 100-400%. Common red flags include: interest rates dramatically higher than market averages, mandatory insurance or fees bundled into the loan without clear disclosure, balloon payments (small payments initially followed by a very large final payment), and pressure to sign immediately without time to review terms.</p>

<p>Protect yourself by reading every word of a loan agreement before signing. Calculate the total cost of the loan, including all fees and interest. Compare offers from multiple lenders. Check whether the lender is licensed and regulated. Seek advice from a trusted financial advisor or knowledgeable friend before committing. Remember: if a loan offer seems too good to be true, it almost certainly is.</p>

<h3>Debt-to-Income Ratio</h3>
<p>Your debt-to-income ratio (DTI) is a critical financial health metric that measures what percentage of your monthly income goes toward debt payments. To calculate it, add up all your monthly debt obligations — rent or mortgage, car loans, student loans, credit card minimums, and any other recurring debt payments — and divide by your gross monthly income. A DTI below 20% is considered healthy; 20-35% is manageable but warrants attention; above 35% indicates financial stress and increased vulnerability to unexpected expenses or income changes.</p>

<p>Lenders use DTI to assess your capacity for additional borrowing. If your DTI is already high, applying for new credit may be denied or offered at unfavorable terms. In many African countries, where interest rates are significantly higher than in developed markets, even a moderate DTI can consume a large portion of income. For example, a personal loan at 25% annual interest in Nigeria can result in monthly payments that push DTI ratios above 40% quickly. Monitoring your DTI and actively working to reduce it — either by paying down debt or increasing income — is essential for maintaining financial flexibility.</p>

<h3>Negotiating with Creditors</h3>
<p>Many borrowers do not realize that loan terms are often negotiable, both before and after signing. Before taking a loan, shop around and use competing offers as leverage. If Bank A offers you a loan at 18% and Bank B offers 15%, present Bank B's offer to Bank A and ask if they can match or beat it. Lenders compete for borrowers, and having alternatives gives you negotiating power.</p>

<p>If you are already struggling with debt, contact your creditors before you miss a payment. Most lenders would rather modify your loan terms than have you default entirely. Options may include reducing your interest rate temporarily, extending your repayment period to lower monthly payments, waiving late fees, or restructuring the loan. In Africa, where many borrowers face economic shocks from agricultural cycles, commodity price fluctuations, or currency devaluation, some lenders have developed hardship programs specifically for these situations. The key is proactive communication — creditors are far more willing to work with borrowers who reach out before the situation becomes dire.</p>

<p>Debt consolidation — combining multiple debts into a single loan with a lower interest rate — can simplify repayment and reduce total interest costs. However, be cautious: consolidation only helps if you stop accumulating new debt and if the new interest rate is genuinely lower than the weighted average of your existing rates. Some consolidation products in Africa carry hidden fees that offset the interest savings, so always calculate the total cost before committing.</p>

<h3>Building Credit Responsibly</h3>
<p>Building a positive credit history opens doors to better financial opportunities. Start by opening a basic credit account — a secured credit card, a small personal loan, or a store credit account. Use it regularly but sparingly, and always pay the full balance on time. Avoid the temptation to max out credit limits. Over time, your responsible behavior will build a positive credit profile that gives you access to larger loans with better terms when you need them for significant investments like a home or business.</p>

<p>In countries with developing credit infrastructure, building credit may require more intentional effort. In Nigeria, for example, you can establish credit history through microfinance banks or by using credit products from fintech platforms like Carbon or FairMoney that report to credit bureaus. In Kenya, mobile lending platforms like M-Shwari and KCB M-Pesa track repayment behavior, creating a de facto credit history even for those without formal credit bureau records. The common thread across all these approaches is consistency: make every payment on time, every time.</p>

<h3>Debt-Free Living Strategies</h3>
<p>Living without consumer debt is a financial goal that provides both economic and psychological benefits. Strategies for achieving debt-free living include building a robust emergency fund (eliminating the need to borrow for unexpected expenses), adopting a cash-based spending system for discretionary purchases (the envelope method or debit-only policy), avoiding lifestyle inflation as income grows (directing raises toward savings rather than upgraded spending), and distinguishing between needs and wants with discipline.</p>

<p>The psychological benefits of being debt-free are significant. Research shows that individuals without consumer debt report lower stress levels, better sleep quality, and greater overall life satisfaction. The sense of financial freedom — knowing that your income belongs to you rather than your creditors — is a powerful motivator. In many African cultures, communal financial obligations and social pressures to participate in ceremonies or support extended family can create informal debt burdens. Setting clear financial boundaries while maintaining cultural relationships requires communication and assertiveness, but the long-term financial health benefits are substantial.</p>

<h3>Summary</h3>
<p>Debt is neither inherently good nor bad — its impact depends on how it is used. Good debt builds wealth and opportunity; bad debt destroys it. Understanding interest rates, credit scores, debt-to-income ratios, and effective repayment strategies empowers you to make borrowing decisions that serve your long-term financial goals. Whether you use the debt snowball or debt avalanche method, the most important step is creating a plan and executing it consistently. Always read loan terms carefully, negotiate when possible, and avoid predatory lending practices that can trap you in a cycle of debt. The ultimate goal is financial freedom — a life where your income serves your goals rather than your creditors.</p>`,
      durationMinutes: 30,
    },
  });

  console.log('Created lesson 4: ' + lesson4.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // LESSON 5: Introduction to Investing
  // ═══════════════════════════════════════════════════════════════════════════

  const lesson5 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Introduction to Investing',
      
      order: 5,
      content: `<h3>Introduction</h3>
<p>Investing is the act of allocating money with the expectation of generating income or profit over time. While saving preserves your money, investing grows it. The difference is profound: money saved at 3% annual interest will double in approximately 24 years, while money invested at a 10% average annual return will double in approximately 7 years. Over a career spanning 30-40 years, this difference in growth rates can mean the difference between retiring comfortably and retiring with insufficient resources.</p>

<p>In Africa, investing has historically been associated with the wealthy or the highly educated. However, the digital revolution has democratized investing significantly. Mobile apps like Bamboo and Risevest in Nigeria, EasyEquities in South Africa, and Drex in Kenya allow anyone with a smartphone to start investing with as little as 1,000 shillings. Understanding the basics of investing is no longer optional knowledge for financial professionals — it is essential life knowledge for everyone.</p>

<h3>Stocks</h3>
<p>A stock (also called a share or equity) represents a small ownership interest in a publicly traded company. When you buy a share of Safaricom, for example, you become a part-owner of that company. As a shareholder, you are entitled to a portion of the company's profits (distributed as dividends) and you benefit when the company's value increases (reflected in a higher share price). You can also lose money if the share price decreases.</p>

<p>Stock prices are determined by supply and demand in the market. If more people want to buy a stock than sell it, the price rises. If more people want to sell than buy, the price falls. Factors that influence stock prices include company performance, industry trends, economic conditions, investor sentiment, and geopolitical events. Individual stock prices can be volatile in the short term, but historically, diversified stock portfolios have delivered average annual returns of 7-10% over long periods.</p>

<p>Stocks are traded on exchanges — the Johannesburg Stock Exchange (JSE) is the largest in Africa, followed by the Nigeria Stock Exchange (NSE), the Nairobi Securities Exchange (NSE), and the Egyptian Exchange. You can buy stocks through a broker, an online brokerage platform, or increasingly through mobile apps that provide access to both local and international markets.</p>

<h3>Bonds</h3>
<p>A bond is essentially a loan you make to an entity — typically a government or corporation. When you buy a bond, you lend money for a specified period and receive periodic interest payments (called coupon payments) plus the return of your principal at maturity. Bonds are generally considered lower risk than stocks because bondholders are paid before stockholders in the event of bankruptcy.</p>

<p>Government bonds are backed by the full faith and credit of the issuing government. In Africa, government bonds from countries like South Africa, Nigeria, and Kenya are widely traded. Corporate bonds are issued by companies and carry higher risk (and higher potential returns) than government bonds because companies have a higher probability of default than governments. Bond prices move inversely to interest rates — when interest rates rise, existing bond prices fall, and vice versa.</p>

<p>Bonds play an important role in a diversified investment portfolio because they provide stability and predictable income. They are particularly valuable as investors approach retirement or other financial goals, when preserving capital becomes more important than growth.</p>

<h3>Mutual Funds and Exchange-Traded Funds (ETFs)</h3>
<p>Mutual funds pool money from many investors to buy a diversified portfolio of stocks, bonds, or other assets, managed by a professional fund manager. They provide instant diversification — rather than buying individual stocks, you can invest in a fund that holds hundreds of different securities. This diversification reduces risk because poor performance by any single holding is offset by better performance by others.</p>

<p>ETFs (Exchange-Traded Funds) work similarly to mutual funds but trade on stock exchanges like individual shares. They typically have lower fees than mutual funds and offer greater flexibility because you can buy and sell them throughout the trading day. Index funds, a popular type of mutual fund or ETF, aim to match the performance of a specific market index, such as the JSE All Share Index or the S&P 500. They offer broad market exposure with very low fees because they do not require active management.</p>

<p>For beginner investors, ETFs and index funds are often recommended because they provide diversification, low fees, and historically strong performance. Warren Buffett, one of the most successful investors in history, has recommended low-cost index funds for most individual investors.</p>

<h3>Understanding Risk Tolerance</h3>
<p>Risk tolerance is your ability and willingness to withstand fluctuations in the value of your investments. It is influenced by several factors: your time horizon (how long until you need the money), your financial situation (income stability, existing savings, debt levels), your personality (how you react to losses), and your financial goals (what you are investing for).</p>

<p>Generally, younger investors can afford to take more risk because they have more time to recover from losses. An investor in their 20s investing for retirement 40 years away can tolerate a 30% portfolio decline because they have decades for the market to recover. An investor in their late 50s planning to retire in 5 years cannot afford the same risk because they have less time to recover. This is why asset allocation — the mix of stocks, bonds, and other assets in your portfolio — typically becomes more conservative as investors age.</p>

<p>Understanding your personal risk tolerance is essential because it determines which investments are appropriate for you. Investing in highly volatile stocks when you have a low risk tolerance may lead to panic selling during market downturns, locking in losses. Conversely, being too conservative when you have a high risk tolerance and long time horizon means missing out on growth potential.</p>

<h3>The Magic of Compound Interest</h3>
<p>Compound interest is the phenomenon where your investment returns generate their own returns over time. To illustrate its power: if you invest 10,000 shillings per month starting at age 25, earning an average annual return of 10%, you would have approximately 12.5 million shillings by age 55. If you wait until age 35 to start investing the same amount, you would have only about 4.2 million shillings by age 55. Those extra 10 years of compounding more than triple your final wealth — even though you invested only 1.2 million shillings more.</p>

<p>This is why the most important factor in investing is time, not timing. Trying to time the market — buying low and selling high based on predictions — is extremely difficult even for professional investors. Time in the market consistently outperforms timing the market. Starting early, even with small amounts, and allowing compound interest to work over decades is the most reliable path to building wealth.</p>

<h3>Diversification</h3>
<p>Diversification is the practice of spreading your investments across different asset classes, industries, and geographic regions to reduce risk. The fundamental principle is that when one investment performs poorly, others may perform well, smoothing out your overall returns. A diversified portfolio might include a mix of stocks from different sectors (technology, healthcare, consumer goods), bonds of varying maturities, real estate through REITs, and international investments to reduce exposure to any single country's economic conditions.</p>

<p>In the African context, diversification is particularly important because many economies are heavily dependent on specific commodities or industries. Nigerian investors who concentrated solely on oil-related stocks suffered enormous losses when oil prices crashed in 2014-2016. Similarly, Kenyan investors heavily concentrated in the real estate sector faced challenges when property values declined in 2020. A diversified portfolio across multiple sectors and asset classes would have significantly reduced the impact of these sector-specific downturns.</p>

<p>Asset allocation — the percentage of your portfolio invested in each asset class — is the single most important factor in determining your portfolio's risk and return characteristics, according to decades of research by Brinson, Hood, and Beebower. Studies suggest that asset allocation explains over 90% of the variability in portfolio returns over time. For most investors, a simple allocation strategy — such as 70% stocks, 20% bonds, and 10% alternative investments — provides a solid foundation that can be adjusted based on personal circumstances and risk tolerance.</p>

<h3>Dollar-Cost Averaging</h3>
<p>Dollar-cost averaging (DCA) is an investment strategy where you invest a fixed amount of money at regular intervals — monthly, biweekly, or quarterly — regardless of market conditions. When prices are high, your fixed amount buys fewer shares. When prices are low, the same amount buys more shares. Over time, this averages out your cost per share, reducing the risk of investing a large sum at an unfavorable moment.</p>

<p>DCA is particularly valuable for investors who receive regular income, such as salaried workers. Instead of trying to time the market — which is extremely difficult even for professionals — you simply invest consistently every month. Research by Vanguard found that DCA performs nearly as well as lump-sum investing about two-thirds of the time and significantly better during volatile markets. More importantly, DCA removes the emotional burden of deciding when to invest, making it easier to stay consistent. For African investors navigating volatile emerging markets, this discipline is especially valuable because it prevents panic selling during downturns and regret-driven buying during rallies.</p>

<h3>Investment Psychology and Behavioral Biases</h3>
<p>Understanding the psychological traps that trip up investors is as important as understanding the financial mechanics. <strong>Herding bias</strong> causes investors to follow the crowd, buying when everyone else is buying (often at peak prices) and selling when everyone else is selling (often at the bottom). The cryptocurrency boom and bust of 2021-2022 illustrated this vividly, as many African investors bought Bitcoin and other digital assets at record highs after hearing about others' profits, only to suffer significant losses when prices crashed.</p>

<p><strong>Overconfidence bias</strong> leads investors to overestimate their ability to pick winning stocks or time the market. Studies consistently show that individual investors who trade frequently underperform those who invest and hold for the long term. The average individual investor earns approximately 2-3% less per year than the market average, largely due to excessive trading and poor timing decisions driven by overconfidence.</p>

<p><strong>Loss aversion</strong> makes losses feel approximately twice as painful as equivalent gains feel pleasurable. This can lead to holding losing investments too long (hoping to avoid realizing a loss) while selling winning investments too quickly (locking in gains prematurely). Recognizing these biases in your own behavior is the first step toward mitigating their effects. Strategies include setting predefined rules for buying and selling, using automated investment platforms that remove emotional decision-making, and maintaining a long-term perspective during market volatility.</p>

<h3>Starting Small</h3>
<p>You do not need a large amount of money to start investing. Many platforms allow you to begin with as little as 1,000 shillings or even less. Micro-investing apps let you invest spare change from everyday purchases. The key is to start — the sooner you begin, the more time compound interest has to work in your favor. As your income grows, increase your investment contributions. Many financial advisors recommend saving and investing at least 15-20% of your income for long-term wealth building.</p>

<p>The most common excuse for not investing is "I don't earn enough." But investing is not about the amount — it is about the habit. Starting with 500 shillings per month teaches discipline, builds confidence, and creates a foundation you can build on. The difference between someone who starts investing at 25 with 5,000 per month and someone who starts at 35 with 20,000 per month is stark: the early investor will likely have more wealth at 60 despite investing far less total money, purely because of compound growth over a longer time horizon. The best time to start investing was yesterday. The second best time is today.</p>

<h3>Summary</h3>
<p>Investing is the engine of long-term wealth creation. We explored the major investment types — stocks, bonds, mutual funds, and ETFs — and learned how risk tolerance shapes appropriate investment choices. We examined the critical principles of diversification and dollar-cost averaging, and explored the behavioral biases that can derail even well-planned investment strategies. The power of compound interest makes early investing critical, and modern technology has made it possible to start with very small amounts. Remember that investing involves risk, and past performance does not guarantee future results, but a diversified, disciplined, long-term approach has historically been the most reliable path to building wealth.</p>`,
      durationMinutes: 30,
    },
  });

  console.log('Created lesson 5: ' + lesson5.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // LESSON 6: Banking & Digital Payments in Africa
  // ═══════════════════════════════════════════════════════════════════════════

  const lesson6 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Banking & Digital Payments in Africa',
      
      order: 6,
      content: `<h3>Introduction</h3>
<p>Africa has emerged as a global leader in mobile money and digital financial services, leapfrogging traditional banking infrastructure in ways that have transformed how millions of people access financial services. While many developed countries evolved from cash to checks to credit cards to digital payments, much of Africa has moved directly from cash to mobile money, skipping several intermediate steps. This phenomenon, known as technological leapfrogging, has created a vibrant financial technology ecosystem that is now being studied and replicated worldwide.</p>

<p>The statistics are remarkable. Sub-Saharan Africa accounts for approximately 70% of global mobile money transactions. Kenya's M-Pesa processes more transactions annually than Western Union does globally. Nigeria's fintech sector attracted over 1.2 billion dollars in investment in 2023 alone. These numbers reflect a fundamental shift in how Africans interact with money, and understanding this landscape is essential for anyone operating in African markets. The rapid growth of digital financial services on the continent represents not just a technological shift but a fundamental restructuring of how people save, borrow, invest, and transact.</p>

<h3>M-Pesa and Mobile Money</h3>
<p>M-Pesa, launched in Kenya in 2007 by Safaricom, is the most iconic example of mobile money in Africa. The name "M-Pesa" combines "M" for mobile and "Pesa," the Swahili word for money. The service was initially designed to allow users to send remittances — money transfers from urban workers to their rural families — but it rapidly evolved into a comprehensive financial platform.</p>

<p>Today, M-Pesa enables users to send and receive money, pay bills, buy goods and services, save and earn interest, access loans, and even make international transfers. As of 2023, M-Pesa had over 50 million active users across Kenya, Tanzania, Mozambique, the Democratic Republic of Congo, Lesotho, Ghana, and Egypt. The platform processes billions of transactions monthly, and its success has inspired similar services across the continent.</p>

<p>The brilliance of M-Pesa lies in its accessibility. It works on basic feature phones through SMS and USSD codes, not just smartphones. It uses a network of over 250,000 agents in Kenya alone — more than all the bank branches and ATMs combined. This extensive distribution network means that even people in the most remote areas can access financial services. M-Pesa demonstrated that financial inclusion does not require expensive physical infrastructure — it requires innovative use of existing technology.</p>

<h3>Mobile Wallets Beyond M-Pesa</h3>
<p>The mobile money revolution has expanded far beyond M-Pesa. In Nigeria, platforms like OPay, PalmPay, and Paga serve millions of users, enabling transfers, bill payments, and merchant payments. In Ghana, MTN Mobile Money and AirtelTigo Money dominate the digital payments landscape. In South Africa, SnapScan and Zapper enable QR code payments, while newer platforms like Capitec Pay and Discovery Pay are gaining traction.</p>

<p>African mobile wallets share several common features: they work on basic mobile phones through USSD or simple apps, they have extensive agent networks for cash-in and cash-out services, they charge low transaction fees (typically 1-2%), and they integrate with multiple financial services beyond simple transfers. Many mobile wallets now offer microloans, insurance products, and investment opportunities directly within the app, creating comprehensive financial ecosystems on a single platform.</p>

<h3>Agent Banking Networks</h3>
<p>Agent banking is a model where licensed financial institutions partner with retail shops, pharmacies, and other businesses to provide basic banking services. Instead of visiting a bank branch — which may be far away, expensive to operate, and open only during limited hours — customers can deposit, withdraw, transfer money, and pay bills at their local shop. Agent banking has been particularly effective in reaching underserved populations in rural and peri-urban areas.</p>

<p>In Nigeria, the agent banking network has grown to over 1.4 million agents, dramatically expanding financial access. In Kenya, agents serve as the backbone of the mobile money ecosystem, providing the critical link between digital and physical cash. In Rwanda, the government has actively promoted agent banking as part of its financial inclusion strategy, resulting in one of the highest banking penetration rates in East Africa. Agent banking demonstrates that technology alone does not solve financial inclusion — human networks and physical accessibility remain essential.</p>

<h3>QR Payments and Contactless Technology</h3>
<p>QR (Quick Response) code payments are becoming increasingly popular across Africa as a low-cost, easy-to-implement digital payment method. Unlike card-based payment systems that require expensive point-of-sale terminals, QR payments only require a printed QR code at the merchant location and a smartphone at the customer's end. This dramatically reduces the cost for small merchants to accept digital payments.</p>

<p>South Africa's SnapScan was one of the first major QR payment platforms on the continent, allowing users to pay at participating merchants by scanning a code. Nigeria's Central Bank launched its own QR code standard to create interoperability between different payment platforms. Rwanda and Ghana have also implemented national QR payment standards. The African Development Bank is working with multiple countries to create cross-border QR payment systems that would allow seamless payments across different African countries using a single QR code standard.</p>

<h3>Security in Digital Payments</h3>
<p>As digital payments become more prevalent, security becomes increasingly critical. Common threats include SIM swap fraud (where a criminal transfers your phone number to their SIM card to gain access to your mobile money account), phishing attacks (fake messages that trick you into revealing your PIN or passwords), and social engineering (manipulating you into making payments to fraudsters). In Africa, where mobile money adoption is high and digital literacy varies widely, these threats are particularly prevalent. The Nigerian Central Bank reported that digital fraud losses exceeded 200 billion naira in 2022, underscoring the scale of the problem.</p>

<p>To protect yourself: never share your mobile money PIN or banking passwords with anyone, even if they claim to be from your bank. Enable biometric authentication (fingerprint or face recognition) where available. Set up transaction alerts so you are notified immediately of any activity on your accounts. Use strong, unique passwords for each financial app and enable two-factor authentication whenever possible. Be skeptical of unsolicited calls, messages, or emails requesting personal financial information. Report suspicious activity to your financial institution immediately.</p>

<p>Financial institutions are also investing heavily in security. Many mobile money platforms now use AI-powered fraud detection systems that can identify suspicious transactions in real time and flag them for review. Biometric verification is becoming standard for high-value transactions. Tokenization — replacing your actual account number with a temporary digital token for each transaction — is increasingly used by platforms like Apple Pay and Google Pay to prevent account details from being exposed during transactions. These technological protections, combined with user awareness, create multiple layers of defense against fraud.</p>

<h3>Cross-Border Payments and Remittances</h3>
<p>Remittances — money sent by migrants to their families in their home countries — represent a vital financial lifeline for millions of African households. The World Bank estimates that Sub-Saharan Africa received over 50 billion dollars in remittances in 2023, making it one of the largest sources of external finance for the region, exceeding foreign direct investment in many countries. Traditional remittance services like Western Union and MoneyGram have been disrupted by digital alternatives that offer lower fees and faster transfer speeds.</p>

<p>Platforms like WorldRemit, Chipper Cash, and Sendwave allow users to send money across African borders using their smartphones, often at a fraction of the cost of traditional services. Chipper Cash, for example, offers free peer-to-peer transfers between users in supported African countries and has expanded to serve millions of users across Ghana, Nigeria, Kenya, Uganda, Tanzania, Rwanda, and South Africa. These platforms leverage mobile money infrastructure to deliver funds directly to recipients' mobile wallets within minutes rather than days.</p>

<p>The African Continental Free Trade Area (AfCFTA), which aims to create a single continental market for goods and services, includes provisions for harmonizing payment systems across member states. The Pan-African Payment and Settlement System (PAPSS), launched in 2022, is designed to enable instant cross-border payments in local currencies, reducing the need for intermediary currencies like the US dollar and lowering the cost of intra-African trade. As these systems mature, they will significantly reduce the cost and friction of moving money across the continent.</p>

<h3>The Rise of Buy Now, Pay Later (BNPL)</h3>
<p>Buy Now, Pay Later services have emerged as a significant trend in African fintech, offering consumers the ability to split purchases into installments, often interest-free if paid on time. Platforms like PayJust (Nigeria), Payflex (South Africa), and Lipa Later (Kenya and Uganda) partner with merchants to offer installment payment options at the point of sale. For consumers, BNPL provides flexibility and access to goods they might not otherwise be able to afford upfront. For merchants, it increases conversion rates and average order values.</p>

<p>However, BNPL carries risks that consumers must understand. Late payments often incur significant fees, and some providers report to credit bureaus, meaning missed payments can damage your credit score. The ease of splitting payments can also encourage overspending — the psychological barrier of paying the full price is reduced when the cost is broken into smaller installments. Financial literacy experts recommend treating BNPL as a budgeting tool, not a spending enabler. Only use it for purchases already planned in your budget, and always ensure you can afford the full installment schedule before committing.</p>

<h3>Financial Inclusion and Its Impact</h3>
<p>Financial inclusion — ensuring that all individuals and businesses have access to useful and affordable financial services — is one of the most transformative developments in Africa. According to the World Bank, the percentage of adults in Sub-Saharan Africa with a bank or mobile money account increased from approximately 23% in 2011 to over 55% by 2022. While this represents enormous progress, it also means that nearly half the adult population still lacks access to formal financial services.</p>

<p>The impact of financial inclusion extends far beyond convenience. Access to savings accounts enables families to build resilience against economic shocks. Access to credit allows entrepreneurs to start and grow businesses. Access to insurance protects families from catastrophic losses. Access to digital payments reduces the time and cost of transactions, enabling commerce and trade. Research by the World Bank suggests that increasing financial inclusion by 10 percentage points can increase GDP growth by 0.3-0.5 percentage points annually in developing economies.</p>

<p>Gender disparities in financial inclusion remain a significant challenge. In Sub-Saharan Africa, women are 15-20 percentage points less likely than men to have a bank account, according to the Global Findex database. Closing this gap is not just a matter of equity — it is an economic imperative. The International Finance Corporation estimates that equalizing women's access to financial services could increase GDP in Africa by up to 12%. Targeted initiatives, such as women-focused savings groups, gender-sensitive financial products, and digital literacy programs, are critical for narrowing this divide.</p>

<h3>Financial Inclusion and Its Impact</h3>
<p>Financial inclusion — ensuring that all individuals and businesses have access to useful and affordable financial services — is one of the most transformative developments in Africa. According to the World Bank, the percentage of adults in Sub-Saharan Africa with a bank or mobile money account increased from approximately 23% in 2011 to over 55% by 2022. While this represents enormous progress, it also means that nearly half the adult population still lacks access to formal financial services.</p>

<p>The impact of financial inclusion extends far beyond convenience. Access to savings accounts enables families to build resilience against economic shocks. Access to credit allows entrepreneurs to start and grow businesses. Access to insurance protects families from catastrophic losses. Access to digital payments reduces the time and cost of transactions, enabling commerce and trade. Research by the World Bank suggests that increasing financial inclusion by 10 percentage points can increase GDP growth by 0.3-0.5 percentage points annually in developing economies.</p>

<h3>Summary</h3>
<p>Africa's banking and digital payments landscape is one of the most innovative in the world. From M-Pesa's transformative mobile money platform to emerging QR payment systems and expansive agent banking networks, digital financial services are bringing millions of previously unbanked individuals into the formal financial system. As these technologies continue to evolve, understanding how to use them safely and effectively is essential for navigating modern financial life in Africa and beyond.</p>`,
      durationMinutes: 30,
    },
  });

  console.log('Created lesson 6: ' + lesson6.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // LESSON 7: Financial Planning for Your Career
  // ═══════════════════════════════════════════════════════════════════════════

  const lesson7 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Financial Planning for Your Career',
      
      order: 7,
      content: `<h3>Introduction</h3>
<p>Your career is your most valuable financial asset. For most people, earned income from employment or self-employment is the primary source of funds for saving, investing, and building wealth. Maximizing the financial potential of your career requires more than just doing good work — it requires strategic negotiation, smart benefit decisions, tax planning, and long-term thinking about retirement and protection. This lesson provides a comprehensive framework for aligning your career decisions with your financial goals.</p>

<p>In Africa's rapidly evolving job market, career financial planning has unique dimensions. Many professionals navigate multiple income streams, informal employment arrangements, and rapidly changing industry dynamics. Understanding how to optimize your financial position within this landscape is essential for long-term success.</p>

<h3>Salary Negotiation</h3>
<p>Research consistently shows that professionals who negotiate their starting salaries earn significantly more over their careers than those who accept the initial offer. A study by Linda Babcock and Sara Laschever found that failing to negotiate a starting salary of 50,000 dollars can cost you over 500,000 dollars in lost earnings over a 40-year career, accounting for compounding effects and subsequent salary baselines.</p>

<p>Effective salary negotiation begins with research. Before any negotiation, investigate the market rate for your position using salary surveys, job postings, industry reports, and professional networks. In many African countries, salary information is less transparent than in developed markets, so networking with peers in your industry is particularly valuable. Once you have a realistic range, anchor your negotiation with data: "Based on my research, the market rate for this role with my experience level is between X and Y."</p>

<p>Key negotiation principles include: <strong>Never give a number first</strong> — let the employer make the initial offer, giving you information to work with. <strong>Always negotiate</strong> — even if the initial offer seems fair, there is almost always room for improvement, whether in salary, benefits, or other terms. <strong>Consider the total package</strong> — salary is just one component. Health insurance, retirement contributions, professional development allowances, flexible work arrangements, and additional leave days all have financial value. <strong>Be professional</strong> — negotiation should be collaborative, not adversarial. Frame your requests as reasonable and backed by evidence.</p>

<h3>Understanding Your Benefits</h3>
<p>Employee benefits can represent 20-40% of your total compensation, yet many employees underutilize the benefits available to them. Common benefits include: <strong>Health insurance:</strong> In many African countries, employer-provided health insurance is a significant financial benefit. Understand what your plan covers, what deductibles and co-payments apply, and how to access the full range of services. Some employers offer family coverage — if this is available and affordable, it can save you significant money. <strong>Retirement contributions:</strong> Many employers match employee contributions to retirement funds. If your employer matches contributions up to a certain percentage, always contribute at least that amount — it is essentially free money. Not contributing to get the full employer match is leaving money on the table. <strong>Professional development:</strong> Some employers offer tuition reimbursement, conference attendance budgets, or professional certification support. These benefits invest in your future earning capacity. <strong>Flexible working arrangements:</strong> Remote work and flexible hours can reduce transportation costs, food expenses, and work clothing costs, providing indirect financial benefits.</p>

<h3>Tax Planning</h3>
<p>Tax planning is the legal process of arranging your financial affairs to minimize your tax liability. Understanding your country's tax system is essential for keeping more of what you earn. Most African countries use a progressive income tax system, where higher incomes are taxed at higher rates. Knowing your tax bracket helps you understand the marginal impact of additional income.</p>

<p>Common tax planning strategies include: <strong>Maximizing deductions:</strong> Many countries allow deductions for specific expenses, such as mortgage interest, charitable donations, retirement contributions, and certain business expenses for self-employed individuals. Keep detailed records and receipts throughout the year. <strong>Taking advantage of tax-advantaged accounts:</strong> Retirement accounts like Nigeria's Pension Contribution system, Kenya's NSSF, or South Africa's Tax-Free Savings Accounts (TFSAs) offer significant tax benefits. Contributions may be tax-deductible, and investment growth within these accounts may be tax-free or taxed at lower rates. <strong>Understanding withholding taxes:</strong> Many types of income — employment income, dividends, interest — are subject to withholding tax. Understanding these rates helps you plan your finances more effectively. <strong>Planning for self-employment taxes:</strong> If you are self-employed, you are responsible for both employer and employee portions of social security contributions. Budget for these additional costs.</p>

<h3>Retirement Planning</h3>
<p>Retirement may seem distant, but planning for it early is one of the most impactful financial decisions you can make. The earlier you start saving for retirement, the less you need to save each month to reach your target, thanks to compound interest. A person who starts saving for retirement at age 25 needs to save approximately 340 shillings per month to accumulate 1 million shillings by age 65 (assuming 10% annual returns). A person who starts at age 35 needs approximately 1,000 shillings per month — nearly three times as much — to reach the same goal.</p>

<p>Determining how much you need for retirement requires estimating your retirement expenses. A common guideline is to plan for 70-80% of your pre-retirement income, as you will no longer have work-related expenses and may have paid off major debts. Social security and pension systems in Africa vary widely in their generosity and reliability. In many countries, government pension systems provide only a basic safety net, making personal retirement savings essential for a comfortable retirement.</p>

<p>For employees, the most straightforward retirement savings strategy is to contribute to your employer's retirement plan and capture the full employer match. For self-employed individuals, establishing a personal retirement account with automatic monthly contributions is critical. Many financial advisors recommend saving at least 15% of your income for retirement, including employer contributions.</p>

<h3>Insurance Basics</h3>
<p>Insurance is a financial protection mechanism that transfers the risk of large, unpredictable expenses from you to an insurance company in exchange for regular premium payments. While insurance may feel like an unnecessary expense when you are young and healthy, it provides crucial protection against catastrophic financial loss.</p>

<p>Essential types of insurance include: <strong>Health insurance:</strong> Medical expenses can be financially devastating without insurance. A single hospitalization can cost months or years of savings. Employer-provided health insurance is valuable, but consider whether additional coverage is needed. <strong>Life insurance:</strong> If anyone depends on your income — a spouse, children, aging parents — life insurance ensures they are financially protected if you die. Term life insurance provides coverage for a specified period at a lower cost than whole life insurance. <strong>Disability insurance:</strong> Your ability to earn income is your most valuable asset. Disability insurance replaces a portion of your income if you become unable to work due to illness or injury. <strong>Property insurance:</strong> Homeowners or renters insurance protects your possessions against theft, fire, and other disasters. Auto insurance is mandatory in many countries and protects you from the financial impact of accidents.</p>

<p>The general rule for insurance is to insure against risks that you cannot afford to bear yourself. You can likely absorb the cost of a broken phone, but you cannot afford to pay for a major surgery or replace your income after a disabling injury. Focus your insurance spending on catastrophic risks rather than minor inconveniences.</p>

<h3>Emergency Financial Planning</h3>
<p>Career disruptions are inevitable — layoffs, company closures, industry downturns, health crises, or the need to care for a family member. Preparing financially for these possibilities is not pessimistic; it is prudent. The first layer of protection is an emergency fund covering 3-6 months of essential expenses, kept in an easily accessible account. Beyond this, consider maintaining a "career transition fund" — a separate savings buffer specifically for periods between jobs or when pursuing a career change. This fund covers not only living expenses but also costs associated with job searching: professional development courses, conference attendance, updated work attire, and transportation to interviews.</p>

<p>In Africa, where labor markets can be volatile and formal employment protections are weaker than in many developed countries, this planning is especially critical. The concept of "at-will" employment is common across the continent, meaning termination can happen with minimal notice. Building financial resilience through savings, diversifying income streams, and maintaining an updated professional network are all essential components of career financial security. Professionals who plan for disruptions recover faster and maintain their financial trajectory, while those who are caught unprepared may face cascading financial consequences that take years to overcome.</p>

<h3>Navigating Career Transitions</h3>
<p>Career transitions — whether voluntary (pursuing a new field, starting a business) or involuntary (layoff, industry decline) — have significant financial implications that require careful planning. Before making a voluntary career change, build a financial cushion of at least 6-12 months of expenses, reduce or eliminate non-essential debt, and research the financial trajectory of your target field. The investment in retraining or education should be evaluated against the expected income change over a reasonable time horizon.</p>

<p>For involuntary transitions, resist the pressure to accept the first opportunity that arises out of financial desperation. If your emergency fund allows it, take the time to find a position that aligns with your long-term goals rather than merely addressing short-term financial needs. Negotiate severance packages if possible — in many African countries, labor laws entitle terminated employees to notice periods, severance pay, or both. Understanding your legal rights before a transition occurs prevents you from accepting less than you are entitled to. During transition periods, temporarily reduce your lifestyle expenses to extend the runway of your financial reserves while you search for the right opportunity.</p>

<h3>Side Hustle Financial Management</h3>
<p>Managing finances for side hustles or freelance work requires discipline separate from your primary employment income. Open a dedicated bank account for side hustle income and expenses to avoid mixing personal and business finances. Track all income and expenses meticulously — this simplifies tax reporting, allows accurate profitability analysis, and prevents the common problem of "phantom income" where side hustle revenue is spent before its costs are accounted for.</p>

<p>Set aside 25-35% of side hustle income for taxes, as self-employment income is typically not subject to withholding. Create a separate tax savings fund and resist the temptation to dip into it for non-tax purposes. Additionally, reinvest a portion of side hustle profits back into the business — whether for tools, marketing, training, or equipment — to fuel growth. The remainder can be directed toward your primary financial goals: emergency fund building, debt reduction, retirement savings, or investment contributions. Treating side hustle income as a wealth-building accelerant rather than lifestyle supplement is the key to long-term financial benefit.</p>

<h3>Career Development as Financial Investment</h3>
<p>Investing in your skills and knowledge is one of the highest-return investments you can make. The salary difference between someone with entry-level skills and someone with advanced expertise in the same field can be enormous. Professional certifications, advanced degrees, specialized training, and industry certifications all increase your earning potential. However, not all educational investments are equal — research the return on investment before committing time and money to a program. A certification that commands a 30% salary increase in your industry is a much better investment than one that provides minimal career benefit.</p>

<p>In Africa's rapidly evolving economy, skills in technology, data analysis, digital marketing, project management, and financial analysis command significant premiums. Platforms like Coursera, Udemy, and local alternatives like Andela and ALX offer affordable access to world-class education. Government-sponsored training programs and employer-funded professional development opportunities should be maximized whenever available. The key is treating career development not as an occasional activity but as a continuous investment in your most valuable financial asset — your ability to earn.</p>

<h3>Summary</h3>
<p>Your career is your financial foundation, and optimizing it requires deliberate strategy. We covered salary negotiation techniques, how to maximize the value of employee benefits, the fundamentals of tax planning, the critical importance of early retirement savings, essential insurance coverage, emergency financial planning for career disruptions, navigating transitions wisely, and managing side hustle finances. The key takeaway is that financial success in your career comes not just from earning more, but from making smart decisions about how you save, invest, protect, and grow the income you earn across every phase of your professional life.</p>`,
      durationMinutes: 30,
    },
  });

  console.log('Created lesson 7: ' + lesson7.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // LESSON 8: Building Long-Term Wealth
  // ═══════════════════════════════════════════════════════════════════════════

  const lesson8 = await prisma.lesson.create({
    data: {
      courseId: course.id,
      title: 'Building Long-Term Wealth',
      
      order: 8,
      content: `<h3>Introduction</h3>
<p>Building long-term wealth is the ultimate objective of financial literacy. It means creating a financial foundation that provides security, freedom, and options for yourself and your family. Wealth is not about being rich in the short term — it is about building sustainable financial resources that grow over time and withstand economic downturns. In the African context, where economic conditions can be volatile and social safety nets limited, personal wealth building is not just an aspiration but a necessity for financial security.</p>

<p>The path to wealth is neither mysterious nor exclusive. It follows consistent principles that anyone can apply: earn more than you spend, save and invest the difference, let compound growth work over time, and protect what you build. While these principles are simple, executing them consistently over years and decades requires discipline, knowledge, and patience. This lesson explores the major vehicles for building long-term wealth, from real estate to entrepreneurship to comprehensive estate planning.</p>

<h3>Real Estate</h3>
<p>Real estate has historically been one of the most reliable wealth-building vehicles. Property values tend to appreciate over time, rental income provides cash flow, and real estate offers tax advantages in many jurisdictions. In Africa, real estate investment is particularly attractive because rapid urbanization is driving demand for housing and commercial space. The United Nations projects that Africa's urban population will double by 2050, creating enormous demand for residential and commercial property.</p>

<p>There are several ways to invest in real estate. <strong>Direct ownership:</strong> Buying property — whether residential, commercial, or land — gives you full control and all the appreciation and income. However, it requires significant capital and involves ongoing management responsibilities. <strong>Rental properties:</strong> Purchasing property and renting it to tenants provides regular income. The key metrics are rental yield (annual rental income divided by property value) and cash flow (rental income minus expenses including mortgage payments, maintenance, taxes, and vacancy). <strong>Real estate investment trusts (REITs):</strong> REITs allow you to invest in real estate without directly owning property. They trade on stock exchanges like regular shares and provide exposure to a portfolio of properties. REITs offer liquidity, diversification, and professional management, though they do not provide the same control or tax advantages as direct ownership. <strong>Land banking:</strong> In rapidly growing African cities, purchasing land in areas expected to appreciate can be a powerful wealth-building strategy. However, land ownership in Africa comes with unique challenges including title deed verification, land use regulations, and the importance of due diligence to avoid fraud.</p>

<p>When evaluating real estate investments, focus on location fundamentals: proximity to employment centers, transportation infrastructure, schools, healthcare facilities, and commercial developments. Properties in areas with strong economic growth drivers — new industrial zones, technology hubs, or major infrastructure projects — tend to appreciate faster than those in stagnant areas. Calculate key metrics before investing: the gross rental yield (annual rent divided by purchase price) should ideally exceed 8-10% in African markets to provide adequate returns after accounting for maintenance, vacancies, and management costs. Real estate is not a get-rich-quick strategy — it requires patience, research, and often significant capital — but it remains one of the most proven paths to building lasting wealth across generations.</p>

<h3>Side Hustles and Entrepreneurship</h3>
<p>In Africa, the side hustle is more than a trend — it is a financial survival strategy and a wealth-building engine. Statistics suggest that over 50% of working-age Africans engage in some form of informal economic activity alongside their primary employment. Side hustles serve multiple financial purposes: they supplement income, build new skills, create additional savings capacity, and can eventually grow into full-time businesses.</p>

<p>Successful side hustles share common characteristics: they leverage your existing skills or interests, they solve a real problem or meet a genuine need, they can be scaled gradually without requiring enormous upfront investment, and they generate income relatively quickly. Examples of profitable side hustles in African markets include freelance digital services (web design, content writing, social media management), tutoring and education services, food production and delivery, agricultural processing, fashion design and tailoring, and mobile-based services.</p>

<p>The financial discipline of running a side hustle is itself valuable. Managing separate income streams, tracking expenses, and making investment decisions with side hustle profits builds financial skills that transfer to all areas of your financial life. Many of Africa's most successful entrepreneurs — from Aliko Dangote to Strive Masiyiwa — started with small ventures that they grew methodically over time. The key is to treat your side hustle as a real business from day one: maintain separate accounts, track profitability, reinvest strategically, and set clear financial goals for its growth. The transition from side hustle to full-time business should only happen when the business consistently generates enough income to replace your salary — a milestone that requires careful financial planning and a realistic assessment of both the opportunity and the risks.</p>

<h3>Reinvesting for Growth</h3>
<p>Wealth building accelerates when you reinvest your returns rather than simply consuming them. This fundamental principle applies to all forms of investment. When your stock portfolio pays dividends, reinvesting those dividends to buy more shares increases your future returns. When your rental property generates positive cash flow, saving that money for a down payment on the next property accelerates your portfolio growth. When your side hustle becomes profitable, reinvesting profits to improve your product, reach more customers, or expand your services grows the business faster than withdrawing all the profits.</p>

<p>The concept of the "wealth snowball" captures this dynamic. As your investments generate returns, you reinvest those returns, which generate larger returns, which you reinvest again. Over time, the growth accelerates dramatically. A person who invests 50,000 shillings per month and reinvests all returns at 10% annual growth will have approximately 3.8 million shillings after 10 years. Without reinvesting returns, the same contributions would yield only 6 million shillings after 20 years — showing how reinvestment significantly amplifies wealth accumulation.</p>

<h3>Inflation Hedging Strategies</h3>
<p>Inflation is the silent destroyer of purchasing power, and in Africa — where inflation rates frequently exceed global averages — protecting your wealth from inflation is not optional, it is essential. If your investments earn 8% annually but inflation runs at 10%, you are effectively losing 2% of your real wealth each year. Understanding and implementing inflation hedging strategies is critical for preserving and growing real wealth.</p>

<p>Real estate is one of the most effective inflation hedges because property values and rental income tend to rise with inflation. When the cost of construction increases, the replacement value of existing properties rises. When general prices increase, landlords can raise rents proportionally. Commodities — including agricultural products, metals, and energy — also tend to rise with inflation because they are the raw materials whose increasing costs drive inflation in the first place. Treasury Inflation-Protected Securities (TIPS) and similar instruments in African markets adjust their principal values based on inflation, providing direct protection. Equities, particularly shares of companies with strong pricing power (the ability to pass cost increases to customers without losing demand), also tend to outpace inflation over long periods.</p>

<p>The key principle is to minimize exposure to cash and cash equivalents during high-inflation periods. A savings account earning 5% when inflation is 12% is losing 7% of purchasing power annually. While emergency funds should remain liquid and accessible, long-term savings should be allocated to assets that historically outpace inflation. For African investors, this means carefully considering the local inflation environment when making asset allocation decisions rather than simply copying investment strategies designed for low-inflation economies.</p>

<h3>Community Wealth Building</h3>
<p>Wealth building does not occur in isolation — the communities and networks you participate in significantly influence your financial outcomes. Community savings groups, known as chamas in Kenya, susu in Ghana, stokvels in South Africa, and esusu in Nigeria, are time-tested mechanisms for collective wealth building. Members contribute fixed amounts regularly, and the pooled funds are either distributed in rotation or used for group investments. These groups provide discipline through social accountability, access to larger sums for investment or emergencies, and financial education through shared experience.</p>

<p>Research shows that members of savings groups consistently save more and build more assets than non-members. A study by the Consultative Group to Assist the Poor found that participation in village savings and loan associations in Tanzania increased members' business assets by 28% and reduced poverty rates by 11%. Beyond the direct financial benefits, these groups build social capital, expand professional networks, and create mutual support systems that compound over time. As you build personal wealth, consider how your financial success can uplift your community through mentorship, investment in local businesses, or participation in cooperative financial structures.</p>

<h3>The Psychology of Wealth Building</h3>
<p>Building lasting wealth requires a specific mindset — one that balances patience with ambition, discipline with calculated risk-taking, and personal goals with communal responsibility. Many people underestimate the psychological challenges of wealth building. The journey involves delayed gratification (saving while others spend), resilience (continuing to invest during market downturns), and conviction (sticking to your plan when others question it). Developing mental resilience is as important as developing financial knowledge.</p>

<p>Common psychological barriers to wealth building include the comparison trap — measuring your financial progress against others rather than against your own goals — and the lottery mentality — hoping for a sudden windfall rather than building wealth systematically. Both tendencies lead to poor financial decisions. Research by Dr. Thomas Stanley, author of "The Millionaire Next Door," found that the majority of millionaires built their wealth through consistent saving and investing over decades, not through inheritances, lottery winnings, or sudden windfalls. The path to wealth is rarely dramatic — it is the quiet, consistent application of proven principles over time. Developing financial discipline is a gradual process that compounds just like financial returns — small, consistent improvements in behavior lead to transformative results over years and decades.</p>

<h3>Achieving Financial Freedom</h3>
<p>Financial freedom is the state where your passive income — income generated from investments, rental properties, business profits, and other sources that do not require your active daily work — exceeds your living expenses. When you reach this point, you are no longer dependent on a paycheck to maintain your lifestyle. You have the freedom to choose how you spend your time, whether that means pursuing passion projects, volunteering, traveling, or simply enjoying peace of mind and financial security.</p>

<p>The path to financial freedom follows a mathematical framework: calculate your annual expenses, multiply by 25 (based on the 4% safe withdrawal rate from retirement research), and that is approximately how much you need invested to sustain your lifestyle indefinitely. For example, if your annual expenses are 1 million shillings, you need approximately 25 million shillings invested to generate sustainable passive income. The key variables are your savings rate (how much of your income you save and invest) and your investment returns (which determine how quickly your wealth grows).</p>

<p>Reaching financial freedom requires both increasing income and managing expenses. High savings rates — 30-50% of income — dramatically accelerate the timeline. While saving 10% of income might take 50+ years to reach financial freedom, saving 50% could achieve it in approximately 15 years, assuming moderate investment returns. This is why the wealth-building strategies discussed throughout this course — budgeting, saving, investing, income optimization — are all interconnected components of a single financial plan. The ultimate measure of wealth is not the size of your bank account, but the number of days you can sustain your lifestyle without active employment income.</p>

<h3>Summary</h3>
<p>Building long-term wealth is a marathon, not a sprint. We explored real estate as a tangible asset class, side hustles and entrepreneurship as income accelerators, the critical importance of reinvesting returns for compound growth, inflation hedging strategies essential for African markets, community wealth building as a multiplier, estate planning to protect your legacy, and the psychological dimensions of wealth creation. The principles are straightforward: earn, save, invest, reinvest, protect, and repeat consistently over time. The challenge lies in maintaining discipline over years and decades. Start today, stay disciplined, and let the power of compound growth build the financial future you deserve.</p>`,
      durationMinutes: 30,
    },
  });

  console.log('Created lesson 8: ' + lesson8.title);

  // ═══════════════════════════════════════════════════════════════════════════
  // QUIZ 1 — Understanding Money & Financial Basics
  // ═══════════════════════════════════════════════════════════════════════════

  const quiz1 = await prisma.quiz.create({ data: { lessonId: lesson1.id, title: lesson1.title } });

  await prisma.quizQuestion.create({ data: {
    quizId: quiz1.id, question: 'Which of the following is NOT one of the three fundamental functions of money?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Medium of exchange' }, { id: 'b', text: 'Store of debt' }, { id: 'c', text: 'Unit of account' }, { id: 'd', text: 'Store of value' }]),
    correctOption: 'b', explanation: 'The three functions are medium of exchange, unit of account, and store of value. "Store of debt" is not a function.', order: 1
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz1.id, question: 'Cowrie shells were historically used as currency in which part of Africa?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'North Africa only' }, { id: 'b', text: 'West Africa' }, { id: 'c', text: 'Southern Africa' }, { id: 'd', text: 'East Africa only' }]),
    correctOption: 'b', explanation: 'Cowrie shells were used as currency across West Africa for centuries.', order: 2
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz1.id, question: 'What is the primary difference between fiat money and commodity money?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Fiat money has intrinsic value; commodity money does not' }, { id: 'b', text: 'Commodity money is issued by governments; fiat money is not' }, { id: 'c', text: 'Fiat money has no intrinsic value but is backed by government authority; commodity money has intrinsic value' }, { id: 'd', text: 'Fiat money can only be used digitally' }]),
    correctOption: 'c', explanation: 'Fiat money is government-issued currency not backed by a physical commodity. Its value comes from government authority and public trust.', order: 3
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz1.id, question: 'According to the time value of money principle, why is 100,000 shillings today worth more than 100,000 shillings received one year from now?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Because of inflation making future money worth more' }, { id: 'b', text: 'Because money today can be invested to earn returns over the year' }, { id: 'c', text: 'Because banks charge fees for holding future deposits' }, { id: 'd', text: 'Because the government taxes future income at a higher rate' }]),
    correctOption: 'b', explanation: 'The time value of money states that money available today is worth more because it can be invested to earn returns.', order: 4
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz1.id, question: 'What does the "M" in M-Pesa stand for?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Money' }, { id: 'b', text: 'Mobile' }, { id: 'c', text: 'Market' }, { id: 'd', text: 'Master' }]),
    correctOption: 'b', explanation: 'M-Pesa combines "M" for mobile and "Pesa," the Swahili word for money.', order: 5
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz1.id, question: 'Which empire minted its own coins as early as the 3rd century CE?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Mali Empire' }, { id: 'b', text: 'Zulu Kingdom' }, { id: 'c', text: 'Aksumite Empire (present-day Ethiopia)' }, { id: 'd', text: 'Carthage' }]),
    correctOption: 'c', explanation: 'The Aksumite Empire in present-day Ethiopia minted its own coins as early as the 3rd century CE.', order: 6
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz1.id, question: 'Which is the BEST example of a SMART financial goal?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'I want to save money for the future' }, { id: 'b', text: 'I want to be rich someday' }, { id: 'c', text: 'I want to save 500,000 shillings for a six-month emergency fund within 18 months by saving 28,000 shillings per month' }, { id: 'd', text: 'I should probably start investing' }]),
    correctOption: 'c', explanation: 'A SMART goal is Specific, Measurable, Achievable, Relevant, and Time-bound. Option c meets all five criteria.', order: 7
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz1.id, question: 'What is the mathematical formula for future value?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'FV = PV x r x n' }, { id: 'b', text: 'FV = PV / (1 + r)^n' }, { id: 'c', text: 'FV = PV x (1 + r)^n' }, { id: 'd', text: 'FV = PV + r + n' }]),
    correctOption: 'c', explanation: 'The future value formula is FV = PV x (1 + r)^n, where PV is present value, r is interest rate, and n is number of periods.', order: 8
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz1.id, question: 'Explain why understanding the time value of money is important for everyday financial decisions. Provide two specific examples.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'A strong answer should explain that money today is worth more than the same amount in the future because it can be invested. Examples should include comparing a lump sum today vs. the same amount later, evaluating loan offers, or deciding between receiving cash now vs. later.'
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz1.id, question: 'Describe the role of mobile money platforms like M-Pesa in advancing financial inclusion in Africa.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'A strong answer should discuss how M-Pesa provided financial services to previously unbanked populations using basic mobile phones. Key points include bypassing physical bank branches, enabling remittances, creating agent networks, and expanding to additional services.'
  }});

  console.log('Created quiz 1 with 10 questions');

  // ═══════════════════════════════════════════════════════════════════════════
  // QUIZ 2 — Budgeting Frameworks That Work
  // ═══════════════════════════════════════════════════════════════════════════

  const quiz2 = await prisma.quiz.create({ data: { lessonId: lesson2.id, title: lesson2.title } });

  await prisma.quizQuestion.create({ data: {
    quizId: quiz2.id, question: 'In the 50/30/20 budgeting rule, what percentage of after-tax income should be allocated to needs?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '20%' }, { id: 'b', text: '30%' }, { id: 'c', text: '50%' }, { id: 'd', text: '70%' }]),
    correctOption: 'c', explanation: 'The 50/30/20 rule allocates 50% to needs, 30% to wants, and 20% to savings and debt repayment.', order: 1
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz2.id, question: 'What is the primary advantage of zero-based budgeting over the 50/30/20 rule?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'It requires less time to set up' }, { id: 'b', text: 'It provides more precision by assigning every shilling a specific purpose' }, { id: 'c', text: 'It eliminates the need for tracking expenses' }, { id: 'd', text: 'It guarantees higher investment returns' }]),
    correctOption: 'b', explanation: 'Zero-based budgeting provides precision by requiring every unit of income to be assigned a specific purpose.', order: 2
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz2.id, question: 'How does the envelope method help control spending?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'By restricting access to your bank account' }, { id: 'b', text: 'By creating physical or digital limits for each spending category' }, { id: 'c', text: 'By automatically transferring money to savings' }, { id: 'd', text: 'By preventing all non-essential purchases' }]),
    correctOption: 'b', explanation: 'The envelope method puts a predetermined amount in each category. When empty, spending stops for the month.', order: 3
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz2.id, question: 'Which is a common budgeting mistake that causes budgets to fail?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Tracking every expense' }, { id: 'b', text: 'Being too restrictive and eliminating all discretionary spending' }, { id: 'c', text: 'Reviewing your budget monthly' }, { id: 'd', text: 'Using a budgeting app' }]),
    correctOption: 'b', explanation: 'Being too restrictive causes people to feel deprived and abandon the system entirely.', order: 4
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz2.id, question: 'If your monthly take-home pay is 200,000 shillings and you follow the 50/30/20 rule, how much should you allocate to savings and debt repayment?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '20,000 shillings' }, { id: 'b', text: '30,000 shillings' }, { id: 'c', text: '40,000 shillings' }, { id: 'd', text: '60,000 shillings' }]),
    correctOption: 'c', explanation: '20% of 200,000 shillings is 40,000 shillings for savings and debt repayment.', order: 5
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz2.id, question: 'Why is the envelope method particularly effective for variable spending categories?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'It prevents you from using any payment methods' }, { id: 'b', text: 'Research shows people spend less with physical cash due to the psychological pain of parting with it' }, { id: 'c', text: 'It eliminates the need for a budget' }, { id: 'd', text: 'It guarantees you will never overspend' }]),
    correctOption: 'b', explanation: 'Behavioral economics research shows people spend less with cash because the pain of parting with physical money is more psychologically real.', order: 6
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz2.id, question: 'What should you do with annual irregular expenses like insurance premiums when creating a monthly budget?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Ignore them until they come due' }, { id: 'b', text: 'Put them on a credit card when the time comes' }, { id: 'c', text: 'Divide the annual cost by 12 and save that amount each month in a dedicated fund' }, { id: 'd', text: 'Only budget for them in the month they are due' }]),
    correctOption: 'c', explanation: 'Dividing annual irregular expenses by 12 and saving monthly prevents them from wrecking your budget.', order: 7
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz2.id, question: 'How should someone with irregular income approach budgeting differently?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'They should not budget at all' }, { id: 'b', text: 'Budget based on highest expected income' }, { id: 'c', text: 'Budget based on lowest expected monthly income and save surplus for low months' }, { id: 'd', text: 'Only budget for one month at a time' }]),
    correctOption: 'c', explanation: 'Budgeting based on lowest expected income ensures essential expenses are always covered.', order: 8
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz2.id, question: 'Compare and contrast the 50/30/20 rule and zero-based budgeting. In what situations would each be most appropriate?', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'A strong answer should compare the simplicity of 50/30/20 with the precision of zero-based budgeting. 50/30/20 works well for stable incomes and beginners, while zero-based is better for detailed tracking and irregular expenses.'
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz2.id, question: 'Explain "death by a thousand cuts" in budgeting with examples and prevention strategies.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'A strong answer should explain that small, seemingly insignificant purchases accumulate to significant amounts. Prevention strategies include tracking all expenses, setting spending limits, using the 24-hour rule, or implementing round-up savings.'
  }});

  console.log('Created quiz 2 with 10 questions');

  // ═══════════════════════════════════════════════════════════════════════════
  // QUIZ 3 — Saving Strategies & Emergency Funds
  // ═══════════════════════════════════════════════════════════════════════════

  const quiz3 = await prisma.quiz.create({ data: { lessonId: lesson3.id, title: lesson3.title } });

  await prisma.quizQuestion.create({ data: {
    quizId: quiz3.id, question: 'What is the "pay yourself first" principle?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Spending on yourself before paying bills' }, { id: 'b', text: 'Setting aside savings immediately when you receive income, before any other spending' }, { id: 'c', text: 'Paying off your most expensive debt first' }, { id: 'd', text: 'Investing in yourself through education' }]),
    correctOption: 'b', explanation: 'Pay yourself first means treating savings as the first and most important expense.', order: 1
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz3.id, question: 'How many months of essential living expenses should a typical emergency fund contain?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '1-2 months' }, { id: 'b', text: '3-6 months' }, { id: 'c', text: '12-18 months' }, { id: 'd', text: '24 months' }]),
    correctOption: 'b', explanation: 'Financial advisors typically recommend 3-6 months, though self-employed individuals may need 6-12 months.', order: 2
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz3.id, question: 'Why is keeping an emergency fund in a low-interest savings account potentially problematic in high-inflation economies?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Because the bank might close' }, { id: 'b', text: 'Because inflation erodes purchasing power faster than low interest rates can grow it' }, { id: 'c', text: 'Because emergency funds should always be kept in cash at home' }, { id: 'd', text: 'Because banks charge fees for savings accounts' }]),
    correctOption: 'b', explanation: 'In high-inflation economies (8-15%), money in low-interest accounts (1-3%) loses purchasing power over time.', order: 3
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz3.id, question: 'Which is NOT a true financial emergency that justifies using an emergency fund?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Unexpected medical bill' }, { id: 'b', text: 'Urgent car repair needed for work' }, { id: 'c', text: 'A sale at your favorite clothing store' }, { id: 'd', text: 'Job loss requiring income replacement' }]),
    correctOption: 'c', explanation: 'A sale at a clothing store is not an emergency. The fund is for unexpected, necessary expenses.', order: 4
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz3.id, question: 'What psychological phenomenon makes saving money difficult?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Present bias — prioritizing immediate rewards over future benefits' }, { id: 'b', text: 'Future bias — prioritizing future rewards over immediate benefits' }, { id: 'c', text: 'Money illusion — only thinking in nominal terms' }, { id: 'd', text: 'Anchoring effect — being influenced by first numbers seen' }]),
    correctOption: 'a', explanation: 'Present bias is the tendency to prioritize immediate rewards over future benefits.', order: 5
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz3.id, question: 'How does the 24-hour rule help with saving?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Forces you to wait 24 hours before checking your bank balance' }, { id: 'b', text: 'Gives you time to cool down and reassess whether a non-essential purchase is truly needed' }, { id: 'c', text: 'Requires you to save for 24 hours straight' }, { id: 'd', text: 'Limits your banking transactions to once per day' }]),
    correctOption: 'b', explanation: 'The 24-hour rule means waiting a full day before making non-essential purchases above a certain amount.', order: 6
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz3.id, question: 'A self-employed consultant with variable income wants to build an emergency fund. What approach is most appropriate?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Save nothing until income is stable' }, { id: 'b', text: 'Build a 6-12 month emergency fund since income is less predictable' }, { id: 'c', text: 'Save only 1 month of expenses' }, { id: 'd', text: 'Invest emergency funds in stocks' }]),
    correctOption: 'b', explanation: 'Self-employed individuals with variable income need 6-12 months because they lack employer safety nets.', order: 7
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz3.id, question: 'Why keep your emergency fund in a separate account?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Because banks require it by law' }, { id: 'b', text: 'Because it earns more interest in a separate account' }, { id: 'c', text: 'Because it creates a psychological barrier against impulse withdrawals' }, { id: 'd', text: 'Because it is not legally yours in the same account' }]),
    correctOption: 'c', explanation: 'Separating your emergency fund creates a psychological barrier against dipping into it for non-emergencies.', order: 8
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz3.id, question: 'Explain why automation is one of the most effective strategies for building savings, and provide three examples of automated saving methods.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'A strong answer should explain that automation removes the need for willpower by making saving automatic on payday. Examples should include standing orders, round-up savings apps, or recurring mobile money transfers.'
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz3.id, question: 'A friend earns 150,000 shillings per month and has no savings. Describe three specific strategies to help them start saving.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'A strong answer should provide practical strategies such as starting with small amounts, reducing specific expenses, saving windfalls, using round-up tools, finding accountability partners, or automating transfers. Emphasize that the habit matters more than the amount.'
  }});

  console.log('Created quiz 3 with 10 questions');

  // ═══════════════════════════════════════════════════════════════════════════
  // QUIZ 4 — Understanding Debt & Credit
  // ═══════════════════════════════════════════════════════════════════════════

  const quiz4 = await prisma.quiz.create({ data: { lessonId: lesson4.id, title: lesson4.title } });

  await prisma.quizQuestion.create({ data: {
    quizId: quiz4.id, question: 'Which is an example of "good debt"?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'A credit card balance from a shopping spree' }, { id: 'b', text: 'A mortgage to purchase a home that appreciates in value' }, { id: 'c', text: 'A payday loan to cover daily expenses' }, { id: 'd', text: 'A loan to buy a luxury designer handbag' }]),
    correctOption: 'b', explanation: 'A mortgage is good debt because it finances an asset that appreciates and builds equity.', order: 1
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz4.id, question: 'If you borrow 100,000 shillings at 10% compound interest annually, how much do you owe after 2 years?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '110,000 shillings' }, { id: 'b', text: '120,000 shillings' }, { id: 'c', text: '121,000 shillings' }, { id: 'd', text: '130,000 shillings' }]),
    correctOption: 'c', explanation: 'Year 1: 100,000 x 1.10 = 110,000. Year 2: 110,000 x 1.10 = 121,000.', order: 2
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz4.id, question: 'What is the single most important factor in determining a credit score?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Length of credit history' }, { id: 'b', text: 'Credit utilization ratio' }, { id: 'c', text: 'Payment history (on-time payments)' }, { id: 'd', text: 'Number of credit accounts' }]),
    correctOption: 'c', explanation: 'Payment history accounts for approximately 35% of a credit score, making it the most important factor.', order: 3
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz4.id, question: 'In the debt snowball method, which debt do you pay off first?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'The debt with the highest interest rate' }, { id: 'b', text: 'The debt with the largest balance' }, { id: 'c', text: 'The debt with the smallest balance' }, { id: 'd', text: 'The oldest debt' }]),
    correctOption: 'c', explanation: 'The debt snowball targets the smallest balance first for quick psychological wins.', order: 4
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz4.id, question: 'What credit utilization ratio is generally recommended?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Below 10%' }, { id: 'b', text: 'Below 30%' }, { id: 'c', text: 'Below 50%' }, { id: 'd', text: 'Below 75%' }]),
    correctOption: 'b', explanation: 'Keeping credit utilization below 30% (ideally below 10%) demonstrates responsible credit management.', order: 5
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz4.id, question: 'Which is a red flag for predatory lending?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'A clearly disclosed fixed interest rate' }, { id: 'b', text: 'Time to review the loan agreement before signing' }, { id: 'c', text: 'Mandatory insurance bundled into the loan without clear disclosure' }, { id: 'd', text: 'A licensed and regulated lender' }]),
    correctOption: 'c', explanation: 'Hidden fees and mandatory insurance without disclosure are red flags for predatory lending.', order: 6
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz4.id, question: 'What is the key difference between debt snowball and debt avalanche?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Snowball is faster; avalanche is slower' }, { id: 'b', text: 'Snowball prioritizes smallest balance; avalanche prioritizes highest interest rate' }, { id: 'c', text: 'Snowball is for credit cards; avalanche is for student loans' }, { id: 'd', text: 'No meaningful difference' }]),
    correctOption: 'b', explanation: 'Snowball targets smallest balances for psychological wins; avalanche targets highest interest rates to minimize total interest.', order: 7
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz4.id, question: 'Why might a mobile lending app charging 200% annual interest be considered predatory?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Because all lending is predatory' }, { id: 'b', text: 'Because the exorbitant interest rate traps borrowers in a nearly inescapable cycle of debt' }, { id: 'c', text: 'Because mobile lending is illegal' }, { id: 'd', text: 'Because only banks should lend money' }]),
    correctOption: 'b', explanation: 'Extremely high interest rates trap borrowers in debt cycles where they pay more in interest than the original loan.', order: 8
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz4.id, question: 'Compare good debt and bad debt with examples. When can the same type of debt be both?', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'A strong answer should define good debt as borrowing that builds wealth (mortgage, student loans) and bad debt as borrowing for depreciating items (credit card debt). It should explain that context matters — a car loan can be good if it enables commuting but bad if financing a luxury vehicle.'
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz4.id, question: 'A person has three debts: credit card at 25% interest with 15,000 balance, personal loan at 12% with 50,000 balance, and family loan at 0% with 30,000 balance. Which should be prioritized first using the debt avalanche method and why?', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'A strong answer should identify the credit card as first priority because it has the highest interest rate (25%). The avalanche method targets highest interest rates first to minimize total interest paid.'
  }});

  console.log('Created quiz 4 with 10 questions');

  // ═══════════════════════════════════════════════════════════════════════════
  // QUIZ 5 — Introduction to Investing
  // ═══════════════════════════════════════════════════════════════════════════

  const quiz5 = await prisma.quiz.create({ data: { lessonId: lesson5.id, title: lesson5.title } });

  await prisma.quizQuestion.create({ data: {
    quizId: quiz5.id, question: 'What does owning a stock represent?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'A loan to the company' }, { id: 'b', text: 'A small ownership interest in the company' }, { id: 'c', text: 'A guarantee of fixed returns' }, { id: 'd', text: 'A voting right in all company decisions' }]),
    correctOption: 'b', explanation: 'A stock represents a small ownership interest in a publicly traded company.', order: 1
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz5.id, question: 'What is the primary advantage of ETFs or index funds over individual stocks?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'They always outperform individual stocks' }, { id: 'b', text: 'They provide instant diversification across many holdings' }, { id: 'c', text: 'They guarantee no losses' }, { id: 'd', text: 'They require no research' }]),
    correctOption: 'b', explanation: 'ETFs and index funds hold many securities, providing instant diversification that reduces risk.', order: 2
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz5.id, question: 'Why is time in the market generally more important than timing the market?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Because the stock market always goes up' }, { id: 'b', text: 'Because compound growth over long periods is more reliable than predicting short-term movements' }, { id: 'c', text: 'Because timing the market is illegal' }, { id: 'd', text: 'Because short-term investing always loses' }]),
    correctOption: 'b', explanation: 'Compound interest rewards patience. Markets fluctuate short-term but historically deliver positive returns over long periods.', order: 3
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz5.id, question: 'What is the relationship between risk tolerance and time horizon?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'They are unrelated' }, { id: 'b', text: 'Longer time horizons generally allow for higher risk tolerance' }, { id: 'c', text: 'Shorter time horizons allow for higher risk tolerance' }, { id: 'd', text: 'Risk tolerance decreases with age regardless of goals' }]),
    correctOption: 'b', explanation: 'Investors with longer time horizons can tolerate more risk because they have more time to recover from downturns.', order: 4
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz5.id, question: 'How does a bond differ fundamentally from a stock?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Bonds are always safer than stocks' }, { id: 'b', text: 'A bond is a loan you make; a stock represents ownership' }, { id: 'c', text: 'Bonds pay higher returns' }, { id: 'd', text: 'No meaningful difference' }]),
    correctOption: 'b', explanation: 'A bond is a loan to a government or corporation with interest payments. A stock represents partial ownership with potential for dividends and appreciation.', order: 5
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz5.id, question: 'If you invest 10,000 shillings per month at 10% annual return starting at age 25, approximately how much will you have by age 55?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '3.6 million shillings' }, { id: 'b', text: '4.2 million shillings' }, { id: 'c', text: '12.5 million shillings' }, { id: 'd', text: '20 million shillings' }]),
    correctOption: 'c', explanation: 'Investing 10,000 monthly for 30 years at 10% accumulates approximately 12.5 million shillings.', order: 6
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz5.id, question: 'What investment is most appropriate for someone who needs money in 2 years and cannot afford losses?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Growth stocks' }, { id: 'b', text: 'Cryptocurrency' }, { id: 'c', text: 'A diversified mix of bonds and high-yield savings' }, { id: 'd', text: 'Leveraged ETFs' }]),
    correctOption: 'c', explanation: 'For short time horizons with low risk tolerance, conservative investments provide stability without volatility.', order: 7
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz5.id, question: 'Why do advisors recommend starting to invest early, even with small amounts?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Because young people have more money' }, { id: 'b', text: 'Because compound interest has more time to work, requiring smaller contributions to reach the same goal' }, { id: 'c', text: 'Because platforms only accept young users' }, { id: 'd', text: 'Because early investors always earn higher returns' }]),
    correctOption: 'b', explanation: 'Starting at 25 requires ~340/month to reach 1M by 65, while starting at 35 requires ~1,000/month — nearly three times as much.', order: 8
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz5.id, question: 'Explain compound interest and why it is called the "eighth wonder of the world." Provide a numerical example.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'A strong answer should explain compound interest as interest calculated on principal plus accumulated interest, causing exponential growth. Provide a clear example showing the difference between simple and compound interest over several years.'
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz5.id, question: 'A colleague earns 80,000 shillings per month and says they cannot afford to invest. Describe three practical strategies for them to begin investing.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'A strong answer should provide practical strategies: starting with very small amounts, using micro-investing apps, investing windfalls, reducing expenses, investing in low-cost index funds, or investing in skills that increase earning potential.'
  }});

  console.log('Created quiz 5 with 10 questions');

  // ═══════════════════════════════════════════════════════════════════════════
  // QUIZ 6 — Banking & Digital Payments in Africa
  // ═══════════════════════════════════════════════════════════════════════════

  const quiz6 = await prisma.quiz.create({ data: { lessonId: lesson6.id, title: lesson6.title } });

  await prisma.quizQuestion.create({ data: {
    quizId: quiz6.id, question: 'What percentage of global mobile money transactions does Sub-Saharan Africa account for?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Approximately 25%' }, { id: 'b', text: 'Approximately 50%' }, { id: 'c', text: 'Approximately 70%' }, { id: 'd', text: 'Approximately 90%' }]),
    correctOption: 'c', explanation: 'Sub-Saharan Africa accounts for approximately 70% of global mobile money transactions.', order: 1
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz6.id, question: 'Why was M-Pesa designed to work on basic feature phones through USSD codes?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Smartphones were not yet invented' }, { id: 'b', text: 'To maximize accessibility for populations without smartphones' }, { id: 'c', text: 'USSD is more secure than apps' }, { id: 'd', text: 'Regulators required it' }]),
    correctOption: 'b', explanation: 'M-Pesa works on basic phones through USSD to reach the widest possible population.', order: 2
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz6.id, question: 'What is the primary advantage of QR code payments over traditional card-based POS systems?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'QR codes are more secure' }, { id: 'b', text: 'QR codes require expensive hardware' }, { id: 'c', text: 'QR codes dramatically reduce the cost for small merchants to accept digital payments' }, { id: 'd', text: 'QR codes only work with specific banks' }]),
    correctOption: 'c', explanation: 'QR payments only require a printed code, unlike expensive card terminals, making digital payments accessible to small merchants.', order: 3
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz6.id, question: 'What is SIM swap fraud and how can you protect yourself?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'When someone steals your SIM card; keep it in a safe' }, { id: 'b', text: 'When a criminal transfers your phone number to their SIM to access your accounts; set up PINs and transaction alerts' }, { id: 'c', text: 'When your SIM card expires; renew it annually' }, { id: 'd', text: 'When your network goes down; use multiple SIMs' }]),
    correctOption: 'b', explanation: 'SIM swap fraud involves transferring your number to a criminal\'s SIM. Protection includes PINs on accounts and transaction alerts.', order: 4
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz6.id, question: 'How does agent banking expand financial access?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'By building new bank branches in rural areas' }, { id: 'b', text: 'By partnering with local shops to provide basic banking services' }, { id: 'c', text: 'By requiring all transactions to be digital' }, { id: 'd', text: 'By limiting services to urban areas' }]),
    correctOption: 'b', explanation: 'Agent banking partners financial institutions with retail shops and pharmacies to provide services in underserved areas.', order: 5
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz6.id, question: 'What is "technological leapfrogging" in African financial services?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'African countries skipping technology adoption entirely' }, { id: 'b', text: 'Moving directly from cash to mobile money, skipping intermediate steps' }, { id: 'c', text: 'Using only Western technology' }, { id: 'd', text: 'Rejecting digital payments' }]),
    correctOption: 'b', explanation: 'Technological leapfrogging describes moving directly from cash to mobile money, skipping checks and credit cards.', order: 6
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz6.id, question: 'By what year is Africa\'s urban population projected to double?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '2030' }, { id: 'b', text: '2040' }, { id: 'c', text: '2050' }, { id: 'd', text: '2060' }]),
    correctOption: 'c', explanation: 'The UN projects Africa\'s urban population will double by 2050, creating enormous demand for housing.', order: 7
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz6.id, question: 'What are three security best practices for protecting mobile money accounts?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Share your PIN with family, use same password everywhere, ignore alerts' }, { id: 'b', text: 'Never share your PIN, enable biometric authentication, set up transaction alerts' }, { id: 'c', text: 'Write PIN on your phone, disable security, use public Wi-Fi' }, { id: 'd', text: 'Use simple passwords, ignore updates, click all links' }]),
    correctOption: 'b', explanation: 'Never share your PIN, enable biometric authentication, and set up transaction alerts for immediate notification.', order: 8
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz6.id, question: 'Explain how mobile money impacted financial inclusion in Africa. What were the inclusion rates in 2011 and 2022?', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'A strong answer should mention inclusion grew from approximately 23% in 2011 to over 55% by 2022. Discuss impacts like enabling remittances, providing access to savings/credit, reducing transaction costs, and creating economic opportunities.'
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz6.id, question: 'Compare advantages and limitations of mobile money, agent banking, and QR payments for expanding financial access in Africa.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'A strong answer should discuss: Mobile money advantages (accessibility, no bank needed) and limitations (network coverage). Agent banking advantages (human touch, cash access) and limitations (availability). QR payments advantages (low merchant cost) and limitations (requires smartphone).'
  }});

  console.log('Created quiz 6 with 10 questions');

  // ═══════════════════════════════════════════════════════════════════════════
  // QUIZ 7 — Financial Planning for Your Career
  // ═══════════════════════════════════════════════════════════════════════════

  const quiz7 = await prisma.quiz.create({ data: { lessonId: lesson7.id, title: lesson7.title } });

  await prisma.quizQuestion.create({ data: {
    quizId: quiz7.id, question: 'How much can failing to negotiate a starting salary of 50,000 dollars cost over a 40-year career?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Over 50,000 dollars' }, { id: 'b', text: 'Over 100,000 dollars' }, { id: 'c', text: 'Over 500,000 dollars' }, { id: 'd', text: 'Over 1,000,000 dollars' }]),
    correctOption: 'c', explanation: 'Failing to negotiate can cost over 500,000 dollars over a career due to compounding effects and salary baselines.', order: 1
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz7.id, question: 'Why is it generally better to let the employer make the first offer in salary negotiation?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Employers always offer the maximum' }, { id: 'b', text: 'It reveals their budget and creates an anchor for negotiation' }, { id: 'c', text: 'It is illegal to negotiate first' }, { id: 'd', text: 'It shows you are not confident' }]),
    correctOption: 'b', explanation: 'Letting the employer offer first reveals their budget and creates an anchor point for further negotiation.', order: 2
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz7.id, question: 'If your employer matches retirement contributions up to 5%, what is the minimum you should contribute?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '1%' }, { id: 'b', text: '3%' }, { id: 'c', text: '5%' }, { id: 'd', text: '10%' }]),
    correctOption: 'c', explanation: 'Contributing at least 5% captures the full employer match — not doing so is leaving free money on the table.', order: 3
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz7.id, question: 'What percentage of income should you save and invest for retirement?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '5%' }, { id: 'b', text: '10%' }, { id: 'c', text: '15-20% including employer contributions' }, { id: 'd', text: '30%' }]),
    correctOption: 'c', explanation: 'Many advisors recommend 15-20% of income for retirement, including employer contributions.', order: 4
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz7.id, question: 'Why insure against catastrophic risks rather than minor inconveniences?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Insurance companies refuse minor claims' }, { id: 'b', text: 'You can absorb minor costs yourself, but major costs could be financially devastating' }, { id: 'c', text: 'Minor risks never materialize' }, { id: 'd', text: 'Government covers all minor expenses' }]),
    correctOption: 'b', explanation: 'Insurance protects against risks you cannot afford to bear yourself. A major surgery or disability is not absorbable.', order: 5
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz7.id, question: 'A person starting at age 25 needs approximately how much per month to accumulate 1M by age 65 at 10% returns?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '100 shillings' }, { id: 'b', text: '340 shillings' }, { id: 'c', text: '1,000 shillings' }, { id: 'd', text: '2,000 shillings' }]),
    correctOption: 'b', explanation: 'Starting at 25 with 40 years of compound growth at 10%, approximately 340/month grows to 1 million.', order: 6
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz7.id, question: 'Which employee benefit has the highest long-term financial impact?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Free coffee in the office' }, { id: 'b', text: 'Employer-matched retirement contributions' }, { id: 'c', text: 'Casual dress code' }, { id: 'd', text: 'Free parking' }]),
    correctOption: 'b', explanation: 'Employer-matched retirement contributions provide immediate 100% returns and compound over decades.', order: 7
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz7.id, question: 'What is the difference between term and whole life insurance?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Term life is always better' }, { id: 'b', text: 'Term covers a specific period at lower cost; whole life covers lifetime at higher cost. Term is generally recommended.' }, { id: 'c', text: 'Whole life is always better' }, { id: 'd', text: 'No difference' }]),
    correctOption: 'b', explanation: 'Term life covers a specific period at lower cost and is suitable for most people during working years.', order: 8
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz7.id, question: 'Explain "total compensation" and why it is important to consider beyond just salary.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'A strong answer should explain that total compensation includes salary plus all benefits: health insurance, retirement contributions, professional development, flexible work, leave days, bonuses. Benefits can represent 20-40% of total compensation.'
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz7.id, question: 'Describe three principles of effective salary negotiation and how to research market rate in African job markets.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'A strong answer should discuss principles like letting employer offer first, negotiating total package, backing requests with data. For research: networking with peers, industry surveys, job postings, LinkedIn, recruitment agencies. Acknowledge challenges of salary transparency in many African markets.'
  }});

  console.log('Created quiz 7 with 10 questions');

  // ═══════════════════════════════════════════════════════════════════════════
  // QUIZ 8 — Building Long-Term Wealth
  // ═══════════════════════════════════════════════════════════════════════════

  const quiz8 = await prisma.quiz.create({ data: { lessonId: lesson8.id, title: lesson8.title } });

  await prisma.quizQuestion.create({ data: {
    quizId: quiz8.id, question: 'Using the 4% safe withdrawal rule, how much do you need invested to sustain 1M annual expenses?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '10 million shillings' }, { id: 'b', text: '25 million shillings' }, { id: 'c', text: '50 million shillings' }, { id: 'd', text: '100 million shillings' }]),
    correctOption: 'b', explanation: 'Multiply annual expenses by 25. 1M x 25 = 25 million shillings.', order: 1
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz8.id, question: 'What is a Real Estate Investment Trust (REIT)?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'A trust fund for buying a house' }, { id: 'b', text: 'A company that owns income-producing real estate, traded on stock exchanges like shares' }, { id: 'c', text: 'A government housing program' }, { id: 'd', text: 'A type of mortgage' }]),
    correctOption: 'b', explanation: 'REITs are companies owning portfolios of income-producing properties, traded on exchanges for liquidity and diversification.', order: 2
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz8.id, question: 'Why is reinvesting returns critical for wealth building?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Because it is required by law' }, { id: 'b', text: 'Because reinvested returns generate their own returns, creating exponential growth' }, { id: 'c', text: 'Because it reduces taxes' }, { id: 'd', text: 'Because it guarantees no losses' }]),
    correctOption: 'b', explanation: 'Reinvesting triggers compound growth — returns on returns generate ever-increasing wealth.', order: 3
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz8.id, question: 'What happens to assets if you die without a will?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'They go to the government' }, { id: 'b', text: 'Distributed by default legal rules that may not reflect your wishes' }, { id: 'c', text: 'Frozen indefinitely' }, { id: 'd', text: 'Automatically donated to charity' }]),
    correctOption: 'b', explanation: 'Without a will, intestacy laws determine distribution, which may not align with your intentions.', order: 4
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz8.id, question: 'By when will Africa\'s urban population double?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '2030' }, { id: 'b', text: '2040' }, { id: 'c', text: '2050' }, { id: 'd', text: '2060' }]),
    correctOption: 'c', explanation: 'The UN projects Africa\'s urban population will double by 2050.', order: 5
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz8.id, question: 'What percentage of Africans engage in informal economic activity alongside primary employment?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'Over 20%' }, { id: 'b', text: 'Over 35%' }, { id: 'c', text: 'Over 50%' }, { id: 'd', text: 'Over 75%' }]),
    correctOption: 'c', explanation: 'Statistics suggest over 50% of working-age Africans engage in informal economic activity alongside primary employment.', order: 6
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz8.id, question: 'How much faster could you reach financial independence saving 50% vs 10% of income?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: 'About 2 years faster' }, { id: 'b', text: 'About 5 years faster' }, { id: 'c', text: 'About 15 years faster (from 50+ years to approximately 15 years)' }, { id: 'd', text: 'No difference' }]),
    correctOption: 'c', explanation: 'Saving 10% might take 50+ years while saving 50% could achieve it in approximately 15 years.', order: 7
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz8.id, question: 'What percentage of wealthy families lose their wealth by the second generation?', type: 'MC',
    options: JSON.stringify([{ id: 'a', text: '30%' }, { id: 'b', text: '50%' }, { id: 'c', text: '70%' }, { id: 'd', text: '90%' }]),
    correctOption: 'c', explanation: 'Studies show 70% of wealthy families lose their wealth by the second generation, primarily due to lack of financial education.', order: 8
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz8.id, question: 'Explain why starting to save early is more important than saving a large amount later, with a numerical example.', type: 'OPEN',
    options: '[]', correctOption: '', order: 9,
    rubric: 'A strong answer must explain compound interest mathematically. Provide example comparing early vs late start. Reference opportunity cost of delaying.'
  }});

  await prisma.quizQuestion.create({ data: {
    quizId: quiz8.id, question: 'You earn 40,000 shillings/month. Create a 50/30/20 budget with specific allocations for each category.', type: 'OPEN',
    options: '[]', correctOption: '', order: 10,
    rubric: 'Must correctly apply 50/30/20 rule. Show specific line items: Needs (20,000), Wants (12,000), Savings (8,000) with concrete examples for each.'
  }});

  console.log('Created quiz 8 with 10 questions');

  // ═══════════════════════════════════════════════════════════════════════════
  // FINAL EXAM — 20 questions (15 MC + 5 OPEN)
  // ═══════════════════════════════════════════════════════════════════════════

  const exam = await prisma.finalExam.create({ data: {
    courseId: course.id,
    title: 'Financial Literacy — Final Examination',
    description: 'Complete this proctored exam to earn your certificate. You must score at least 50% to pass.',
    durationMin: 60,
    passingScore: 50,
  }});

  // MC Questions (1-15)
  const mcQuestions = [
    { q: 'What are the three fundamental functions of money?', opts: [{ id: 'a', text: 'Printing, storing, spending' }, { id: 'b', text: 'Medium of exchange, store of value, unit of account' }, { id: 'c', text: 'Earning, saving, investing' }, { id: 'd', text: 'Lending, borrowing, trading' }], ans: 'b' },
    { q: 'In the 50/30/20 rule, what does 50% go toward?', opts: [{ id: 'a', text: 'Wants' }, { id: 'b', text: 'Savings' }, { id: 'c', text: 'Needs' }, { id: 'd', text: 'Investments' }], ans: 'c' },
    { q: 'How many months of expenses should an emergency fund typically hold?', opts: [{ id: 'a', text: '1' }, { id: 'b', text: '3-6' }, { id: 'c', text: '12' }, { id: 'd', text: '24' }], ans: 'b' },
    { q: 'What is the annualized rate of a loan charging 5% per month?', opts: [{ id: 'a', text: '5%' }, { id: 'b', text: '15%' }, { id: 'c', text: '30%' }, { id: 'd', text: '60%' }], ans: 'd' },
    { q: 'Which method uses cash in labeled envelopes?', opts: [{ id: 'a', text: 'Zero-based' }, { id: 'b', text: 'Envelope system' }, { id: 'c', text: '50/30/20' }, { id: 'd', text: 'Baseline' }], ans: 'b' },
    { q: 'The debt avalanche method targets which debt first?', opts: [{ id: 'a', text: 'Smallest balance' }, { id: 'b', text: 'Highest interest rate' }, { id: 'c', text: 'Oldest debt' }, { id: 'd', text: 'Largest balance' }], ans: 'b' },
    { q: 'What is the key risk of mobile lending apps?', opts: [{ id: 'a', text: 'Slow processing' }, { id: 'b', text: 'Very high annualized interest rates' }, { id: 'c', text: 'Required collateral' }, { id: 'd', text: 'Smartphone only' }], ans: 'b' },
    { q: 'Compound interest is calculated on:', opts: [{ id: 'a', text: 'Principal only' }, { id: 'b', text: 'Principal plus accumulated interest' }, { id: 'c', text: 'Interest only' }, { id: 'd', text: 'Fees' }], ans: 'b' },
    { q: 'Which is the lowest risk investment in Africa?', opts: [{ id: 'a', text: 'Cryptocurrency' }, { id: 'b', text: 'Individual stocks' }, { id: 'c', text: 'Government bonds' }, { id: 'd', text: 'Startup equity' }], ans: 'c' },
    { q: 'What percentage of income is recommended for career development?', opts: [{ id: 'a', text: '1-2%' }, { id: 'b', text: '5-10%' }, { id: 'c', text: '20-30%' }, { id: 'd', text: '50%' }], ans: 'b' },
    { q: 'What is a SACCO?', opts: [{ id: 'a', text: 'A bank' }, { id: 'b', text: 'A member-owned cooperative financial institution' }, { id: 'c', text: 'A government agency' }, { id: 'd', text: 'An insurance company' }], ans: 'b' },
    { q: '"Pay yourself first" means:', opts: [{ id: 'a', text: 'Buy wants before needs' }, { id: 'b', text: 'Save before any spending' }, { id: 'c', text: 'Invest in education only' }, { id: 'd', text: 'Pay smallest debt first' }], ans: 'b' },
    { q: 'What is opportunity cost?', opts: [{ id: 'a', text: 'Price of an opportunity' }, { id: 'b', text: 'Cost of running a business' }, { id: 'c', text: 'Value of the next best alternative given up' }, { id: 'd', text: 'Transaction fee' }], ans: 'c' },
    { q: 'What is the first stage of wealth building?', opts: [{ id: 'a', text: 'Independence' }, { id: 'b', text: 'Freedom' }, { id: 'c', text: 'Stability' }, { id: 'd', text: 'Security' }], ans: 'c' },
    { q: 'What is phishing?', opts: [{ id: 'a', text: 'A fishing technique' }, { id: 'b', text: 'Fake messages designed to steal financial information' }, { id: 'c', text: 'A security feature' }, { id: 'd', text: 'A type of loan' }], ans: 'b' },
  ];

  for (let i = 0; i < mcQuestions.length; i++) {
    const mq = mcQuestions[i];
    await prisma.finalExamQuestion.create({ data: {
      examId: exam.id, question: mq.q, type: 'MC',
      options: JSON.stringify(mq.opts), correctOption: mq.ans, order: i + 1
    }});
  }

  // OPEN Questions (16-20)
  const openQuestions = [
    { q: 'Explain why starting to save early is more important than saving a large amount later. Provide a numerical example using compound interest.', rubric: 'Must explain compound interest mathematically. Provide example comparing early vs late start. Reference opportunity cost of delaying savings.' },
    { q: 'You earn 40,000 shillings per month. Create a 50/30/20 budget with specific allocations for each category.', rubric: 'Must correctly apply 50/30/20. Show Needs (20,000), Wants (12,000), Savings (8,000) with concrete line items for each.' },
    { q: 'Compare the debt avalanche and debt snowball methods for someone with: KES 50,000 at 25% interest, KES 20,000 at 15%, and KES 10,000 at 10%.', rubric: 'Avalanche targets 25% first. Snowball targets 10K first. Explain trade-offs between mathematical efficiency and psychological momentum.' },
    { q: 'You have 2,000 shillings per month to invest. Create a practical investment plan for a beginner in Africa.', rubric: 'Recommend emergency fund first. Suggest diversified platform or index fund. Warn against concentrating in crypto or single stocks.' },
    { q: 'Explain the four dimensions of wealth (financial, social, human, time) with practical examples for each.', rubric: 'Define financial wealth (money, assets), social wealth (relationships, community), human wealth (skills, health, knowledge), and time wealth (freedom to choose how to spend time).' },
  ];

  for (let i = 0; i < openQuestions.length; i++) {
    const oq = openQuestions[i];
    await prisma.finalExamQuestion.create({ data: {
      examId: exam.id, question: oq.q, type: 'OPEN',
      options: '[]', correctOption: '', rubric: oq.rubric, order: 16 + i
    }});
  }

  console.log('Created final exam with 20 questions (15 MC + 5 OPEN)');
  console.log('Done! Course 9 (Financial Literacy) seeded successfully.');
}

main().catch(console.error).finally(() => prisma.$disconnect());
