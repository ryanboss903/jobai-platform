const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const courses = [
  // 1. JobReadiness
  {
    title: "Working in a Digital World: Professional Skills",
    provider: "IBM SkillsBuild",
    externalUrl: "https://skillsbuild.org/students/course-catalog",
    category: "JobReadiness",
    durationHours: 8,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Learn fundamental workplace habits, collaboration tools, remote work ethics, and critical problem solving for modern entry-level roles."
  },
  {
    title: "Job Search Strategies & Career Networking",
    provider: "Grow with Google",
    externalUrl: "https://grow.google/certificates/",
    category: "JobReadiness",
    durationHours: 5,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Master job search techniques, how to connect with recruiters on LinkedIn, and build an impactful personal professional brand."
  },

  // 2. CVAndInterview
  {
    title: "Build a Winning Resume & Cover Letter",
    provider: "HubSpot Academy",
    externalUrl: "https://academy.hubspot.com/",
    category: "CVAndInterview",
    durationHours: 3,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Step-by-step guidance on formatting an ATS-friendly CV, highlighting achievements, and writing custom cover letters that get read."
  },
  {
    title: "Ace Your Next Job Interview",
    provider: "Alison",
    externalUrl: "https://alison.com/course/ace-your-job-interview",
    category: "CVAndInterview",
    durationHours: 4,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Learn behavioral interview answering techniques (STAR method), body language, virtual interview readiness, and salary negotiation basics."
  },

  // 3. DigitalSkills
  {
    title: "Responsive Web Design Certification",
    provider: "freeCodeCamp",
    externalUrl: "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
    category: "DigitalSkills",
    durationHours: 30,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Learn HTML5 and CSS3 fundamentals from scratch. Build real web pages and earn a verified freeCodeCamp certificate upon completion."
  },
  {
    title: "Fundamentals of Digital Marketing",
    provider: "Grow with Google",
    externalUrl: "https://skillshop.exceedlms.com/student/catalog/list?category_ids=53-google-digital-garage",
    category: "DigitalSkills",
    durationHours: 40,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Accredited course covering search engine optimization (SEO), email marketing, social media strategy, and web analytics basics."
  },
  {
    title: "Computer Basics & Internet Safety",
    provider: "GCFGlobal",
    externalUrl: "https://edu.gcfglobal.org/en/subjects/tech/",
    category: "DigitalSkills",
    durationHours: 6,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Designed for beginners: understand operating systems, managing files, browser navigation, keyboard shortcuts, and online safety."
  },

  // 4. AILiteracy
  {
    title: "Artificial Intelligence Fundamentals",
    provider: "IBM SkillsBuild",
    externalUrl: "https://skillsbuild.org/students/course-catalog",
    category: "AILiteracy",
    durationHours: 10,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Discover how AI works, machine learning concepts, natural language processing, ethics in AI, and practical applications in the workplace."
  },
  {
    title: "CS50's Introduction to Artificial Intelligence with Python",
    provider: "Harvard / edX",
    externalUrl: "https://www.edx.org/learn/artificial-intelligence/harvard-university-cs50s-introduction-to-artificial-intelligence-with-python",
    category: "AILiteracy",
    durationHours: 35,
    certificateType: "Free to Audit",
    level: "Intermediate",
    description: "Explore the concepts and algorithms at the foundation of modern artificial intelligence, graph search, and neural networks."
  },
  {
    title: "Prompt Engineering for Everyone",
    provider: "Coursera / DeepLearning.AI",
    externalUrl: "https://www.coursera.org/learn/prompt-engineering",
    category: "AILiteracy",
    durationHours: 4,
    certificateType: "Free to Audit",
    level: "Beginner",
    description: "Learn how to write effective prompts for ChatGPT, Claude, and Gemini to automate daily tasks, write emails, and summarize complex research."
  },

  // 5. DataAnalytics
  {
    title: "Data Analysis with Python Certification",
    provider: "freeCodeCamp",
    externalUrl: "https://www.freecodecamp.org/learn/data-analysis-with-python/",
    category: "DataAnalytics",
    durationHours: 25,
    certificateType: "Free Certificate",
    level: "Intermediate",
    description: "Learn data clean-up, analysis, and visualization using NumPy, Pandas, Matplotlib, and Seaborn in Python notebooks."
  },
  {
    title: "Google Data Analytics Foundations",
    provider: "Grow with Google",
    externalUrl: "https://grow.google/certificates/data-analytics/",
    category: "DataAnalytics",
    durationHours: 20,
    certificateType: "Free to Audit",
    level: "Beginner",
    description: "Introduction to the data analysis lifecycle: data collection, cleaning, SQL queries, spreadsheet functions, and Tableau basics."
  },

  // 6. Cybersecurity
  {
    title: "Introduction to Cybersecurity",
    provider: "Cisco Networking Academy",
    externalUrl: "https://www.netacad.com/courses/cybersecurity/intro-cybersecurity",
    category: "Cybersecurity",
    durationHours: 15,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Explore the basics of online privacy, network security vulnerabilities, common cyber threats, and careers in cybersecurity."
  },
  {
    title: "Cybersecurity Fundamentals Badge",
    provider: "IBM SkillsBuild",
    externalUrl: "https://skillsbuild.org/students/course-catalog",
    category: "Cybersecurity",
    durationHours: 12,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Gain hands-on knowledge of security frameworks, cryptography basics, identity access management, and incident response."
  },

  // 7. ProfessionalSkills
  {
    title: "Inbound Sales & Customer Communication",
    provider: "HubSpot Academy",
    externalUrl: "https://academy.hubspot.com/courses/inbound-sales",
    category: "ProfessionalSkills",
    durationHours: 4,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Master client outreach, active listening, consultative sales conversations, and building trust with prospective customers."
  },
  {
    title: "Effective Communication & Teamwork in the Workplace",
    provider: "Alison",
    externalUrl: "https://alison.com/course/effective-communication-skills-for-professionals",
    category: "ProfessionalSkills",
    durationHours: 3,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Develop clear verbal and written communication techniques, managing difficult workplace conversations, and empathetic teamwork."
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    provider: "AWS Skill Builder",
    externalUrl: "https://explore.skillbuilder.aws/learn/course/external/view/elearning/134/aws-cloud-practitioner-essentials",
    category: "DigitalSkills",
    durationHours: 6,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Overall understanding of the AWS Cloud platform, core infrastructure services, security policies, and cloud economics."
  },
  {
    title: "Foundational C# with Microsoft",
    provider: "freeCodeCamp",
    externalUrl: "https://www.freecodecamp.org/learn/foundational-c-sharp-with-microsoft/",
    category: "DigitalSkills",
    durationHours: 35,
    certificateType: "Free Certificate",
    level: "Beginner",
    description: "Official co-developed certification with Microsoft covering core C# syntax, logic structures, file IO, and debugging."
  }
];

async function main() {
  console.log('Seeding PathFwd courses database...');
  await prisma.course.deleteMany();

  for (const course of courses) {
    const created = await prisma.course.create({
      data: course
    });
    console.log(`Created course: [${created.category}] ${created.title} by ${created.provider}`);
  }

  console.log(`Successfully seeded ${courses.length} courses!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
