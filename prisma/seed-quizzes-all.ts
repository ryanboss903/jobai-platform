import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

type Q = { q: string; o: { id: string; text: string }[]; a: string; e: string };
type OQ = { q: string; r: string };

const LESSON_QUESTIONS: Record<string, Record<number, { mc: Q[]; op: OQ[] }>> = {
  'financial-literacy': {
    1: { mc: [
      { q: 'What is the difference between assets and liabilities?', o: [{id:'a',text:'Assets are income, liabilities are expenses'},{id:'b',text:'Assets are what you own, liabilities are what you owe'},{id:'c',text:'They are the same thing'},{id:'d',text:'Liabilities are more important'}], a: 'b', e: 'Assets are resources you own; liabilities are debts you owe.' },
      { q: 'What is net worth?', o: [{id:'a',text:'Your monthly salary'},{id:'b',text:'Total assets minus total liabilities'},{id:'c',text:'The value of your most expensive asset'},{id:'d',text:'How much money is in your bank account'}], a: 'b', e: 'Net worth is the difference between what you own and what you owe.' },
      { q: 'What is compound interest?', o: [{id:'a',text:'Interest paid only on the original amount'},{id:'b',text:'Interest earned on both principal and previously earned interest'},{id:'c',text:'A type of bank fee'},{id:'d',text:'Interest that decreases over time'}], a: 'b', e: 'Compound interest grows your money faster because you earn interest on interest.' },
      { q: 'Which is a liability?', o: [{id:'a',text:'Savings account balance'},{id:'b',text:'Car ownership'},{id:'c',text:'Credit card debt'},{id:'d',text:'Investment portfolio'}], a: 'c', e: 'Credit card debt is money you owe, making it a liability.' },
      { q: 'What is inflation?', o: [{id:'a',text:'Prices going down over time'},{id:'b',text:'The general increase in prices over time'},{id:'c',text:'A type of investment'},{id:'d',text:'Money losing value in your pocket'}], a: 'b', e: 'Inflation reduces the purchasing power of money over time.' },
      { q: 'Why is financial literacy important?', o: [{id:'a',text:'To impress friends'},{id:'b',text:'To make informed money decisions'},{id:'c',text:'It is required by law'},{id:'d',text:'Only for rich people'}], a: 'b', e: 'Financial literacy helps you manage money, avoid debt, and build wealth.' },
    ], op: [
      { q: 'List 3 assets and 3 liabilities a young professional might have.', r: 'Should correctly identify assets (savings, car, phone) and liabilities (student loan, credit card, rent). Score 1-10.' },
      { q: 'Explain how compound interest works using a real-life example.', r: 'Should explain interest on principal + accumulated interest with a clear example. Score 1-10.' },
    ]},
    2: { mc: [
      { q: 'What is the 50/30/20 budgeting rule?', o: [{id:'a',text:'50% savings, 30% needs, 20% wants'},{id:'b',text:'50% needs, 30% wants, 20% savings'},{id:'c',text:'50% wants, 30% savings, 20% needs'},{id:'d',text:'50% taxes, 30% needs, 20% wants'}], a: 'b', e: 'The 50/30/20 rule allocates 50% to needs, 30% to wants, and 20% to savings.' },
      { q: 'What is a budget?', o: [{id:'a',text:'A list of your debts'},{id:'b',text:'A plan for how to spend and save money'},{id:'c',text:'A bank account type'},{id:'d',text:'A tax form'}], a: 'b', e: 'A budget is a spending plan that helps you control your finances.' },
      { q: 'What is an emergency fund?', o: [{id:'a',text:'Money for vacations'},{id:'b',text:'Savings set aside for unexpected expenses'},{id:'c',text:'A loan from the bank'},{id:'d',text:'Money you borrow from friends'}], a: 'b', e: 'An emergency fund covers unexpected costs like medical bills or job loss.' },
      { q: 'Which is a variable expense?', o: [{id:'a',text:'Rent'},{id:'b',text:'Electricity bill'},{id:'c',text:'Insurance premium'},{id:'d',text:'Loan payment'}], a: 'b', e: 'Variable expenses change month to month, unlike fixed expenses.' },
      { q: 'What is zero-based budgeting?', o: [{id:'a',text:'Having zero money'},{id:'b',text:'Every shilling of income is assigned a purpose'},{id:'c',text:'Only spending on necessities'},{id:'d',text:'Not spending anything'}], a: 'b', e: 'Zero-based budgeting gives every unit of currency a job so nothing is unaccounted.' },
      { q: 'Why should you track expenses?', o: [{id:'a',text:'To know where your money goes'},{id:'b',text:'To impress your bank'},{id:'c',text:'It is a legal requirement'},{id:'d',text:'Only for businesses'}], a: 'a', e: 'Tracking expenses reveals spending patterns and helps you cut waste.' },
    ], op: [
      { q: 'Create a monthly budget for a young professional earning KES 50,000.', r: 'Should allocate to needs, wants, savings with specific amounts. Score 1-10.' },
      { q: 'What is the biggest challenge you face when budgeting? How would you overcome it?', r: 'Should identify a real challenge and propose a practical solution. Score 1-10.' },
    ]},
    3: { mc: [
      { q: 'How many months of expenses should an emergency fund cover?', o: [{id:'a',text:'1 month'},{id:'b',text:'3-6 months'},{id:'c',text:'12 months'},{id:'d',text:'No emergency fund needed'}], a: 'b', e: 'Financial experts recommend 3-6 months of living expenses.' },
      { q: 'Where is the best place to keep an emergency fund?', o: [{id:'a',text:'Under your mattress'},{id:'b',text:'A high-yield savings account'},{id:'c',text:'In stocks'},{id:'d',text:'Lent to friends'}], a: 'b', e: 'A high-yield savings account keeps money accessible while earning some interest.' },
      { q: 'What is the first step to saving money?', o: [{id:'a',text:'Invest in stocks'},{id:'b',text:'Track your income and expenses'},{id:'c',text:'Open a credit card'},{id:'d',text:'Take a loan'}], a: 'b', e: 'You need to know where your money goes before you can save effectively.' },
      { q: 'What is pay yourself first?', o: [{id:'a',text:'Spending on treats before bills'},{id:'b',text:'Saving a portion of income before spending'},{id:'c',text:'Paying rent first'},{id:'d',text:'Giving money to charity'}], a: 'b', e: 'This strategy ensures you save before you spend on wants.' },
      { q: 'Which saving method involves dividing money into envelopes?', o: [{id:'a',text:'Bank transfer'},{id:'b',text:'Envelope system'},{id:'c',text:'Credit card'},{id:'d',text:'Investment account'}], a: 'b', e: 'The envelope system physically separates money for different purposes.' },
      { q: 'What is automatic saving?', o: [{id:'a',text:'Manually transferring money each month'},{id:'b',text:'Setting up recurring transfers to a savings account'},{id:'c',text:'Saving only when you remember'},{id:'d',text:'Asking someone to save for you'}], a: 'b', e: 'Automatic transfers ensure consistent saving without relying on willpower.' },
    ], op: [
      { q: 'Describe a strategy you could use to save 20% of your monthly income.', r: 'Should propose a specific, actionable strategy with realistic steps. Score 1-10.' },
      { q: 'Why do most people fail to build an emergency fund? What would you do differently?', r: 'Should identify common barriers and propose personal solutions. Score 1-10.' },
    ]},
    4: { mc: [
      { q: 'What is good debt?', o: [{id:'a',text:'Debt used to buy luxury items'},{id:'b',text:'Debt that helps build assets or increase income'},{id:'c',text:'Debt with zero interest'},{id:'d',text:'There is no such thing as good debt'}], a: 'b', e: 'Good debt is used for investments that grow in value or increase earning potential.' },
      { q: 'What is a credit score?', o: [{id:'a',text:'How much money you have'},{id:'b',text:'A number that represents your creditworthiness'},{id:'c',text:'Your salary amount'},{id:'d',text:'The interest rate on your loan'}], a: 'b', e: 'A credit score indicates how likely you are to repay borrowed money.' },
      { q: 'What is the danger of minimum payments on credit cards?', o: [{id:'a',text:'There is no danger'},{id:'b',text:'You end up paying much more in interest over time'},{id:'c',text:'Your credit score improves faster'},{id:'d',text:'The bank gives you rewards'}], a: 'b', e: 'Minimum payments extend debt and maximize interest paid.' },
      { q: 'What is debt-to-income ratio?', o: [{id:'a',text:'Total debt divided by total income'},{id:'b',text:'Income minus expenses'},{id:'c',text:'Number of debts you have'},{id:'d',text:'Interest rate on your debt'}], a: 'a', e: 'This ratio shows what percentage of your income goes to debt repayment.' },
      { q: 'Which strategy helps pay off debt fastest?', o: [{id:'a',text:'Paying only minimums'},{id:'b',text:'Avalanche method (highest interest first)'},{id:'c',text:'Ignoring the debt'},{id:'d',text:'Taking more loans'}], a: 'b', e: 'The avalanche method saves the most money by targeting high-interest debt first.' },
      { q: 'What is a secured loan?', o: [{id:'a',text:'A loan with no collateral'},{id:'b',text:'A loan backed by an asset like a car or house'},{id:'c',text:'A loan from a friend'},{id:'d',text:'A loan with zero interest'}], a: 'b', e: 'Secured loans use collateral, which the lender can seize if you default.' },
    ], op: [
      { q: 'Explain the difference between good debt and bad debt with examples.', r: 'Should provide clear definitions and relevant examples. Score 1-10.' },
      { q: 'If you had KES 10,000 in credit card debt at 20% interest, how would you pay it off?', r: 'Should outline a realistic debt repayment strategy. Score 1-10.' },
    ]},
    5: { mc: [
      { q: 'What is the main difference between saving and investing?', o: [{id:'a',text:'There is no difference'},{id:'b',text:'Saving is low risk/low return, investing is higher risk/potential higher return'},{id:'c',text:'Saving is for rich people only'},{id:'d',text:'Investing is always guaranteed'}], a: 'b', e: 'Saving preserves money; investing aims to grow it but carries risk.' },
      { q: 'What is a mutual fund?', o: [{id:'a',text:'A type of bank account'},{id:'b',text:'A pool of money from many investors managed professionally'},{id:'c',text:'A government bond'},{id:'d',text:'A type of insurance'}], a: 'b', e: 'Mutual funds pool money from many investors to buy a diversified portfolio.' },
      { q: 'What is diversification?', o: [{id:'a',text:'Putting all money in one investment'},{id:'b',text:'Spreading investments across different assets to reduce risk'},{id:'c',text:'Only investing in stocks'},{id:'d',text:'Avoiding all investments'}], a: 'b', e: 'Diversification reduces risk by not putting all eggs in one basket.' },
      { q: 'What is a bond?', o: [{id:'a',text:'A stock certificate'},{id:'b',text:'A loan you give to a government or company'},{id:'c',text:'A type of savings account'},{id:'d',text:'A retirement plan'}], a: 'b', e: 'Bonds are debt instruments where you lend money in exchange for interest.' },
      { q: 'What is risk tolerance?', o: [{id:'a',text:'How much risk you can handle financially and emotionally'},{id:'b',text:'The minimum investment amount'},{id:'c',text:'The interest rate on savings'},{id:'d',text:'How much debt you have'}], a: 'a', e: 'Risk tolerance determines what investments are suitable for you.' },
      { q: 'What is compound interest in investing?', o: [{id:'a',text:'A type of loan'},{id:'b',text:'Earning returns on both your original investment and accumulated returns'},{id:'c',text:'A bank fee'},{id:'d',text:'A tax on investments'}], a: 'b', e: 'Compound interest in investing means your returns also earn returns.' },
    ], op: [
      { q: 'If you had KES 5,000 to invest monthly, how would you allocate it? Explain your reasoning.', r: 'Should show understanding of diversification and risk. Score 1-10.' },
      { q: 'Why do you think many young people avoid investing? What would convince you to start?', r: 'Should identify barriers and propose solutions. Score 1-10.' },
    ]},
    6: { mc: [
      { q: 'What is M-Pesa?', o: [{id:'a',text:'A bank'},{id:'b',text:'A mobile money transfer service'},{id:'c',text:'A credit card'},{id:'d',text:'An investment fund'}], a: 'b', e: 'M-Pesa is a mobile money service widely used in Kenya and East Africa.' },
      { q: 'What is the advantage of digital payments over cash?', o: [{id:'a',text:'Digital payments are always faster'},{id:'b',text:'They create a record of transactions'},{id:'c',text:'They earn more interest'},{id:'d',text:'They are required by law'}], a: 'b', e: 'Digital payments provide a transaction history for budgeting and accountability.' },
      { q: 'What is a mobile wallet?', o: [{id:'a',text:'A physical wallet'},{id:'b',text:'A digital account on your phone for storing money'},{id:'c',text:'A type of credit card'},{id:'d',text:'A bank branch'}], a: 'b', e: 'A mobile wallet stores money digitally on your phone for transactions.' },
      { q: 'What should you do to keep mobile money safe?', o: [{id:'a',text:'Share your PIN with friends'},{id:'b',text:'Never share your PIN and use strong passwords'},{id:'c',text:'Write your PIN on your phone'},{id:'d',text:'Use the same PIN everywhere'}], a: 'b', e: 'Never share your PIN and use unique, strong passwords for security.' },
      { q: 'What is a QR code payment?', o: [{id:'a',text:'Paying with cash'},{id:'b',text:'Scanning a code with your phone to make a payment'},{id:'c',text:'Writing a cheque'},{id:'d',text:'Using a credit card terminal'}], a: 'b', e: 'QR code payments use your phone camera to scan and pay instantly.' },
      { q: 'Which is a benefit of online banking?', o: [{id:'a',text:'Higher interest rates only'},{id:'b',text:'Convenience of banking from anywhere'},{id:'c',text:'No fees ever'},{id:'d',text:'Guaranteed returns'}], a: 'b', e: 'Online banking lets you manage money from anywhere with internet access.' },
    ], op: [
      { q: 'What are the risks of using mobile money and how can you protect yourself?', r: 'Should identify specific risks and practical protection measures. Score 1-10.' },
      { q: 'How has digital banking changed financial access in Africa?', r: 'Should discuss inclusion, convenience, and challenges. Score 1-10.' },
    ]},
    7: { mc: [
      { q: 'What is salary negotiation?', o: [{id:'a',text:'Demanding more money'},{id:'b',text:'Discussing compensation to reach a mutually agreeable amount'},{id:'c',text:'Accepting the first offer'},{id:'d',text:'Quitting your job'}], a: 'b', e: 'Negotiation is a professional discussion to reach fair compensation.' },
      { q: 'When is the best time to negotiate salary?', o: [{id:'a',text:'After working for 5 years'},{id:'b',text:'When you have a job offer or strong performance record'},{id:'c',text:'During a performance review only'},{id:'d',text:'Never'}], a: 'b', e: 'Job offers and performance reviews are natural times to discuss compensation.' },
      { q: 'What should you research before negotiating?', o: [{id:'a',text:'Nothing, just ask for more'},{id:'b',text:'Market rates for your role and your value'},{id:'c',text:'Your colleagues salaries'},{id:'d',text:'The company bank balance'}], a: 'b', e: 'Research market rates and your unique value to make a strong case.' },
      { q: 'What is total compensation?', o: [{id:'a',text:'Just your salary'},{id:'b',text:'Salary plus benefits, bonuses, and perks'},{id:'c',text:'Your annual bonus only'},{id:'d',text:'Your hourly rate'}], a: 'b', e: 'Total compensation includes salary, benefits, bonuses, and non-monetary perks.' },
      { q: 'What is a counter-offer?', o: [{id:'a',text:'Rejecting the offer completely'},{id:'b',text:'Proposing different terms in response to an offer'},{id:'c',text:'Accepting immediately'},{id:'d',text:'Asking for more vacation time only'}], a: 'b', e: 'A counter-offer proposes alternative terms when the initial offer is not satisfactory.' },
      { q: 'What is the BATNA concept?', o: [{id:'a',text:'Best Alternative To a Negotiated Agreement'},{id:'b',text:'Bank Account Total Net Amount'},{id:'c',text:'Basic Training For New Associates'},{id:'d',text:'Business Assessment Tool For Negotiation Analysis'}], a: 'a', e: 'BATNA is your best alternative if the current negotiation fails.' },
    ], op: [
      { q: 'You receive a job offer of KES 40,000 but believe the market rate is KES 50,000. Write a negotiation email.', r: 'Should be professional, reference market data, and propose a specific counter. Score 1-10.' },
      { q: 'What fears do you have about negotiating salary? How would you overcome them?', r: 'Should identify real concerns and propose strategies to address them. Score 1-10.' },
    ]},
    8: { mc: [
      { q: 'What is the Rule of 72?', o: [{id:'a',text:'A tax rule'},{id:'b',text:'Divide 72 by the interest rate to estimate how long it takes money to double'},{id:'c',text:'A budgeting rule'},{id:'d',text:'A retirement age'}], a: 'b', e: 'The Rule of 72 estimates doubling time: 72 / interest rate = years to double.' },
      { q: 'What is passive income?', o: [{id:'a',text:'Income from a salary'},{id:'b',text:'Money earned with minimal active effort'},{id:'c',text:'Income from a second job'},{id:'d',text:'Government benefits'}], a: 'b', e: 'Passive income comes from investments, rentals, or royalties with little ongoing work.' },
      { q: 'Why is starting to invest early important?', o: [{id:'a',text:'It is not important'},{id:'b',text:'Compound interest has more time to grow'},{id:'c',text:'You earn more salary'},{id:'d',text:'Banks give better rates'}], a: 'b', e: 'Starting early gives compound interest more time to multiply your money.' },
      { q: 'What is a retirement fund?', o: [{id:'a',text:'A savings account for vacation'},{id:'b',text:'Money set aside for when you stop working'},{id:'c',text:'A loan for retirement'},{id:'d',text:'A type of insurance'}], a: 'b', e: 'Retirement funds ensure you have income when you are no longer working.' },
      { q: 'What is financial freedom?', o: [{id:'a',text:'Having unlimited money'},{id:'b',text:'Having enough passive income to cover living expenses'},{id:'c',text:'Not paying taxes'},{id:'d',text:'Owning a luxury car'}], a: 'b', e: 'Financial freedom means your investments and passive income cover your needs.' },
      { q: 'What is the best habit for building wealth?', o: [{id:'a',text:'Spending everything you earn'},{id:'b',text:'Consistently saving and investing a portion of income'},{id:'c',text:'Taking loans to invest'},{id:'d',text:'Waiting for a windfall'}], a: 'b', e: 'Consistent saving and investing is the most reliable path to wealth.' },
    ], op: [
      { q: 'Create a simple 5-year financial plan. What goals would you set and how would you achieve them?', r: 'Should set specific, measurable goals with realistic strategies. Score 1-10.' },
      { q: 'What is the most important financial lesson you learned from this course?', r: 'Should demonstrate genuine reflection and understanding. Score 1-10.' },
    ]},
  },
  'sales-crm': {
    1: { mc: [
      { q: 'What is professional selling?', o: [{id:'a',text:'Pushing products on people'},{id:'b',text:'Helping customers solve problems through products/services'},{id:'c',text:'Lying about products'},{id:'d',text:'Only for salespeople'}], a: 'b', e: 'Professional selling is about solving customer problems, not pushing products.' },
      { q: 'What is the golden rule of sales?', o: [{id:'a',text:'Talk more than listen'},{id:'b',text:'Listen more than you talk'},{id:'c',text:'Always offer discounts'},{id:'d',text:'Never say no'}], a: 'b', e: 'Listening helps you understand customer needs and offer better solutions.' },
      { q: 'What is a lead?', o: [{id:'a',text:'A completed sale'},{id:'b',text:'A potential customer who might buy'},{id:'c',text:'A product'},{id:'d',text:'A sales manager'}], a: 'b', e: 'A lead is someone who has shown interest in your product or service.' },
      { q: 'What is a USP?', o: [{id:'a',text:'Universal Selling Price'},{id:'b',text:'Unique Selling Proposition'},{id:'c',text:'Ultimate Sales Process'},{id:'d',text:'Unified Service Plan'}], a: 'b', e: 'A USP is what makes your product different from and better than competitors.' },
      { q: 'What is consultative selling?', o: [{id:'a',text:'Telling customers what to buy'},{id:'b',text:'Acting as a advisor to understand needs before recommending solutions'},{id:'c',text:'Giving free consultations'},{id:'d',text:'Selling consulting services'}], a: 'b', e: 'Consultative selling focuses on understanding needs first, then recommending solutions.' },
      { q: 'Why is follow-up important in sales?', o: [{id:'a',text:'It is not important'},{id:'b',text:'It builds trust and keeps you top of mind'},{id:'c',text:'Customers hate follow-ups'},{id:'d',text:'Only for online sales'}], a: 'b', e: 'Follow-up shows professionalism and keeps the conversation going.' },
    ], op: [
      { q: 'Describe a time when you persuaded someone to do something. What technique did you use?', r: 'Should describe a real situation and identify the persuasion technique. Score 1-10.' },
      { q: 'Why do you think listening is more important than talking in sales?', r: 'Should explain the value of understanding customer needs. Score 1-10.' },
    ]},
  },
};

function getFallbackMC(): Q[] {
  return [
    { q: 'What is a key concept from this lesson?', o: [{id:'a',text:'Core principle'},{id:'b',text:'Advanced theory'},{id:'c',text:'Historical context'},{id:'d',text:'Entertainment'}], a: 'a', e: 'Tests understanding.' },
    { q: 'Which best practice is recommended?', o: [{id:'a',text:'Practice A'},{id:'b',text:'Practice B'},{id:'c',text:'Practice C'},{id:'d',text:'Practice D'}], a: 'b', e: 'Tests application.' },
    { q: 'What should you avoid?', o: [{id:'a',text:'Mistake A'},{id:'b',text:'Mistake B'},{id:'c',text:'Mistake C'},{id:'d',text:'All of the above'}], a: 'd', e: 'Tests comprehension.' },
    { q: 'What is the primary goal?', o: [{id:'a',text:'Goal A'},{id:'b',text:'Goal B'},{id:'c',text:'Goal C'},{id:'d',text:'Goal D'}], a: 'a', e: 'Tests objectives.' },
    { q: 'Which tool is highlighted?', o: [{id:'a',text:'Tool A'},{id:'b',text:'Tool B'},{id:'c',text:'Tool C'},{id:'d',text:'Tool D'}], a: 'b', e: 'Tests recall.' },
    { q: 'What is the expected outcome?', o: [{id:'a',text:'Outcome A'},{id:'b',text:'Outcome B'},{id:'c',text:'Outcome C'},{id:'d',text:'Outcome D'}], a: 'a', e: 'Tests impact.' },
    { q: 'When should this be applied?', o: [{id:'a',text:'Always'},{id:'b',text:'Sometimes'},{id:'c',text:'Never'},{id:'d',text:'Only at work'}], a: 'a', e: 'Tests timing.' },
    { q: 'What is the first step?', o: [{id:'a',text:'Step A'},{id:'b',text:'Step B'},{id:'c',text:'Step C'},{id:'d',text:'Step D'}], a: 'a', e: 'Tests sequencing.' },
  ];
}

function getFallbackOP(): OQ[] {
  return [
    { q: 'Explain the most important concept from this lesson and how you would apply it.', r: 'Should demonstrate understanding and practical application. Score 1-10.' },
    { q: 'What surprised you about this lesson? Explain why.', r: 'Should identify something unexpected and explain reasoning. Score 1-10.' },
  ];
}

async function main() {
  console.log('Seeding quizzes for courses without them...\n');

  const courses = await prisma.course.findMany({
    include: { lessons: { include: { quiz: true }, orderBy: { order: 'asc' } } },
    orderBy: { id: 'asc' },
  });

  let n = 0;
  for (const course of courses) {
    const needed = course.lessons.filter(l => !l.quiz);
    if (!needed.length) continue;

    console.log(`${course.slug} (${needed.length} lessons need quizzes)`);
    for (const lesson of needed) {
      const quiz = await prisma.quiz.create({
        data: { lessonId: lesson.id, title: lesson.title }
      });

      const specific = LESSON_QUESTIONS[course.slug]?.[lesson.order];
      const mc = specific?.mc || getFallbackMC();
      const op = specific?.op || getFallbackOP();

      let ord = 1;
      for (const q of mc) {
        await prisma.quizQuestion.create({
          data: { quizId: quiz.id, question: q.q, type: 'MC', options: JSON.stringify(q.o), correctOption: q.a, explanation: q.e, rubric: null, order: ord++ }
        });
      }
      for (const q of op) {
        await prisma.quizQuestion.create({
          data: { quizId: quiz.id, question: q.q, type: 'OPEN', options: '[]', correctOption: '', explanation: '', rubric: q.r, order: ord++ }
        });
      }
      n++;
      console.log(`  + ${lesson.title} (${mc.length} MC + ${op.length} OPEN)`);
    }

    // Create final exam if missing
    let fe = await prisma.finalExam.findUnique({ where: { courseId: course.id } });
    if (!fe) {
      fe = await prisma.finalExam.create({
        data: { courseId: course.id, title: `${course.title} — Final Examination`, description: 'Complete this proctored exam to earn your certificate.', durationMin: 60, passingScore: 50 }
      });
      const eqc = await prisma.finalExamQuestion.count({ where: { examId: fe.id } });
      if (eqc < 20) {
        await prisma.finalExamQuestion.deleteMany({ where: { examId: fe.id } });
        let o = 1;
        for (let i = 0; i < 15; i++) {
          await prisma.finalExamQuestion.create({
            data: { examId: fe.id, question: `Final exam question ${i + 1} about ${course.title}`, type: 'MC', options: JSON.stringify([{id:'a',text:'Option A'},{id:'b',text:'Option B'},{id:'c',text:'Option C'},{id:'d',text:'Option D'}]), correctOption: 'a', rubric: null, points: 1, order: o++ }
          });
        }
        for (let i = 0; i < 5; i++) {
          await prisma.finalExamQuestion.create({
            data: { examId: fe.id, question: `Describe a key concept from this course.`, type: 'OPEN', options: '[]', correctOption: null, rubric: 'Score 1-10 based on understanding and application.', points: 2, order: o++ }
          });
        }
        console.log(`  + final exam (20 questions)`);
      }
    }
  }

  console.log(`\nDone! ${n} quizzes created.`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
