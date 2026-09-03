import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const SEED_JOBS = [
  {
    title: 'Junior IT Support Specialist',
    company: 'Safaricom Telecommunications',
    location: 'Nairobi, Kenya (Hybrid)',
    isRemote: false,
    type: 'Full-Time',
    category: 'Tech',
    salary: 'KES 65,000 - 85,000 / mo',
    skills: ['Hardware Support', 'Networking', 'Customer Service', 'Windows', 'IT Support'],
    description: 'Provide first-line technical support, troubleshoot network issues, configure hardware, and support internal enterprise software.',
    requirements: 'Degree or Certificate in IT, Computer Science or related field. Basic understanding of DNS, DHCP, and Windows administration.',
    status: 'active',
  },
  {
    title: 'Customer Experience Associate',
    company: 'Flutterwave Global',
    location: 'Remote (Pan-Africa)',
    isRemote: true,
    type: 'Full-Time',
    category: 'Customer Support',
    salary: 'KES 75,000 - 95,000 / mo',
    skills: ['Customer Support', 'Zendesk', 'Email Etiquette', 'Conflict Resolution', 'Communication'],
    description: 'Manage incoming merchant inquiries via live chat and email. Resolve payment disputes and maintain high satisfaction metrics.',
    requirements: 'Excellent written and verbal communication skills. Problem-solving mindset and passion for financial technology.',
    status: 'active',
  },
  {
    title: 'Digital Marketing & Content Specialist',
    company: 'Kasha E-Commerce',
    location: 'Nairobi, Kenya (On-site)',
    isRemote: false,
    type: 'Full-Time',
    category: 'Marketing',
    salary: 'KES 60,000 - 80,000 / mo',
    skills: ['Social Media', 'Content Creation', 'Canva', 'Meta Ads', 'Copywriting', 'Digital Marketing'],
    description: 'Create engaging social media campaigns, write blog copy, monitor community channels, and track conversion analytics.',
    requirements: 'Experience managing brand social accounts. Strong copywriting skills and basic graphics creation with Canva.',
    status: 'active',
  },
  {
    title: 'Operations & Admin Assistant',
    company: 'Andela Talent Network',
    location: 'Remote (Pan-Africa)',
    isRemote: true,
    type: 'Internship',
    category: 'Admin',
    salary: 'KES 45,000 - 55,000 / mo',
    skills: ['Google Sheets', 'Calendar Management', 'Data Entry', 'Slack', 'Excel'],
    description: 'Coordinate cross-functional team schedules, assist with contractor onboarding documentation, and organize virtual workshops.',
    requirements: 'High proficiency in Google Workspace and Microsoft Excel. Attention to detail and organizational skills.',
    status: 'active',
  },
  {
    title: 'Junior Data Analyst Intern',
    company: 'Twiga Foods',
    location: 'Nairobi, Kenya',
    isRemote: false,
    type: 'Internship',
    category: 'Tech',
    salary: 'KES 40,000 - 50,000 / mo',
    skills: ['Excel Advanced', 'SQL', 'Data Visualization', 'Reporting', 'Data Analysis'],
    description: 'Clean retail operational datasets, build weekly supply chain dashboards, and support category managers with demand forecasting.',
    requirements: 'Strong analytical mindset. Familiarity with SQL queries and advanced Excel functions (VLOOKUP, Pivot Tables).',
    status: 'active',
  },
];

async function seed() {
  console.log('Seeding initial jobs...');

  // Get or create a default seed employer user
  let employer = await prisma.user.findFirst({
    where: { role: 'EMPLOYER' },
  });

  if (!employer) {
    employer = await prisma.user.findFirst();
  }

  if (!employer) {
    console.error('No user found in database to attach seed jobs to.');
    process.exit(1);
  }

  for (const jobData of SEED_JOBS) {
    const existing = await prisma.jobPosting.findFirst({
      where: { title: jobData.title, company: jobData.company },
    });

    if (!existing) {
      await prisma.jobPosting.create({
        data: {
          ...jobData,
          authorId: employer.id,
        },
      });
      console.log(`Created job: ${jobData.title}`);
    } else {
      console.log(`Job already exists: ${jobData.title}`);
    }
  }

  console.log('Seed completed successfully!');
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
