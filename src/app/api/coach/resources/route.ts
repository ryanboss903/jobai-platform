import { NextResponse } from 'next/server';

const articles = [
  {
    id: 'cv-writing',
    title: 'How to Write a CV That Gets Noticed',
    description: 'Practical tips for crafting a strong CV, even with limited work experience.',
    icon: 'FileText',
    content: `# How to Write a CV That Gets Noticed

Your CV is your first impression — often the only chance you get to show an employer why you deserve an interview. Here's how to make it count.

## Structure That Works

Every strong CV has these sections in this order:

1. **Contact Information** — Name, phone, email, city (no full address needed)
2. **Professional Summary** — 2-3 sentences about who you are and what you bring
3. **Education** — Your most recent qualification first
4. **Skills** — Both technical and soft skills relevant to the job
5. **Experience** — Work, volunteer, or project experience
6. **References** — "Available upon request" is fine

## The Power of Action Verbs

Every bullet point should start with a strong action verb. Instead of "Responsible for," try:

- **Managed** a team of 4 to deliver a class project on time
- **Increased** social media engagement by 40% through daily content creation
- **Organized** a campus event with 150+ attendees
- **Solved** customer complaints, reducing response time by 25%

## Tailor It to Every Job

Read the job description carefully. If they mention "teamwork," "communication," or "problem-solving," make sure those exact words appear in your CV. Many companies use Applicant Tracking Systems (ATS) that scan for keywords before a human ever sees your CV.

## Keep It Clean

- One page for entry-level roles
- Use a clean font (Arial, Calibri, or Roboto)
- Consistent spacing and formatting
- No spelling errors — ask a friend to proofread
- Save as PDF, not Word

## What If I Have No Experience?

Everyone starts somewhere. Include:
- Class projects and presentations
- Volunteer work and community service
- Part-time or informal work (tutoring, freelancing)
- Leadership roles in clubs or organizations

Remember: every bullet point should answer **what you did** and **what happened as a result**.`,
  },
  {
    id: 'tell-me-about-yourself',
    title: "Answering 'Tell Me About Yourself'",
    description: 'How to deliver a confident, structured answer to the most common interview opener.',
    icon: 'MessageSquare',
    content: `# Answering "Tell Me About Yourself"

This is almost always the first question in an interview. It's not an invitation to tell your life story — it's your chance to give a focused, professional pitch that makes the interviewer want to learn more.

## The Formula: Present → Past → Future

**Present:** What you're doing now
**Past:** What led you here
**Future:** Why you're excited about this role

## Example Answers

### For a retail position:
> "I'm currently studying business administration and working part-time at a local shop where I handle customer service and stock management. Before that, I organized charity sales events at school, which taught me how to work with people and solve problems quickly. I'm excited about this role because I love the idea of helping customers find what they need and building real relationships with them."

### For an IT support role:
> "I recently completed a digital literacy course and have been building my technical skills by helping friends and family troubleshoot their devices. At university, I was the go-to person for setting up projectors and fixing Wi-Fi issues during group presentations. I'm looking for an IT support role where I can turn my passion for technology into a career while helping people solve their problems."

## Key Tips

- **Keep it under 90 seconds** — short enough to hold attention, long enough to be meaningful
- **Don't mention personal details** like family or hobbies unless they're relevant
- **Practice out loud** — it sounds different when you say it vs. think it
- **End with a bridge** to the job: "That's why I'm really excited about this opportunity..."
- **Sound natural** — don't memorize word for word, know the key points

## What to Avoid

- "I don't know where to start" (shows lack of preparation)
- Listing your entire CV from top to bottom
- Mentioning salary or benefits
- Speaking for more than 2 minutes

Practice this answer until it flows naturally. It sets the tone for the entire interview.`,
  },
  {
    id: 'what-to-wear',
    title: 'What to Wear and Bring to an Interview',
    description: 'Dress code essentials and the items you should always have ready.',
    icon: 'Sparkles',
    content: `# What to Wear and Bring to an Interview

First impressions matter. What you wear and what you bring both tell the interviewer how seriously you take the opportunity.

## Dress Code Guidelines

### For Office / Professional Roles:
- **Men:** Collared shirt (button-down or polo), neat trousers, closed shoes
- **Women:** Blouse or modest top, trousers or knee-length skirt, closed shoes
- **Colors:** Stick to neutral tones — navy, black, grey, white
- Avoid flashy jewelry, strong perfume/cologne, or casual items like caps

### For Retail / Customer Service:
- Smart casual is usually fine — neat jeans or chinos with a clean shirt or blouse
- Clean, closed-toe shoes (no sandals or slides)
- Avoid branded clothing from competitors

### General Rules:
- **Iron or steam your clothes** — wrinkled clothes signal carelessness
- **Make sure clothes fit well** — too tight or too loose looks unprofessional
- **When in doubt, dress one level above** the company's daily dress code
- **Grooming matters** — clean hair, trimmed nails, neat appearance

## What to Bring

Always have these in a neat folder or bag:

1. **2-3 printed copies of your CV** — even if they have a digital copy
2. **A pen and small notebook** — shows you're prepared and want to take notes
3. **A form of ID** — some offices require it for building entry
4. **Phone on silent** — not vibrate, silent
5. **A list of references** — with names, titles, phone numbers, and email addresses
6. **Copies of certificates** — if relevant to the role

## The Night Before

- Lay out your outfit and check for stains or damage
- Charge your phone
- Print your CV if you haven't already
- Plan your route — aim to arrive 10-15 minutes early
- Get a good night's sleep

## What NOT to Bring

- Food or chewing gum
- Headphones (take them off before entering the building)
- Backpacks or large bags (leave them at home or in a car)
- Friends or family members

Being prepared shows respect for the interviewer's time and confidence in yourself.`,
  },
  {
    id: 'follow-up',
    title: 'Following Up After an Interview',
    description: 'How to send a thank-you message and stay on the interviewer\'s radar.',
    icon: 'Send',
    content: `# Following Up After an Interview

Most candidates never send a follow-up message — which is exactly why doing so makes you stand out.

## The Thank-You Message

Send a thank-you email within 24 hours of your interview. It doesn't need to be long — 4-5 sentences is perfect.

### Template:

> Subject: Thank you for the interview — [Your Name]
>
> Dear [Interviewer's name],
>
> Thank you so much for taking the time to meet with me today about the [Job Title] position. I really enjoyed learning about [something specific you discussed — the team, a project, the company culture].
>
> I'm even more excited about the opportunity after our conversation, and I believe my [specific skill or experience] would be a great fit for [something the interviewer mentioned they need].
>
> Please don't hesitate to reach out if you need any additional information. I look forward to hearing from you.
>
> Best regards,
> [Your full name]
> [Your phone number]

## Why It Works

- Shows professionalism and gratitude
- Reinforces your interest in the role
- Gives you one more chance to highlight your fit
- Keeps your name fresh in the interviewer's mind

## What If I Don't Hear Back?

- **After 1 week:** Send a polite follow-up email asking about the timeline
- **After 2 weeks:** One more brief check-in, then wait
- **After 3+ weeks:** Assume the role may have been filled, but keep applying elsewhere

### Follow-Up Email Template:

> Subject: Following up — [Your Name]
>
> Dear [Interviewer's name],
>
> I hope you're well. I wanted to follow up on our interview on [date] for the [Job Title] position. I remain very interested in the role and would love to know if there are any updates on the hiring process.
>
> Thank you again for your time and consideration.
>
> Best regards,
> [Your name]

## Important Tips

- Be patient — hiring processes take time
- Don't call unless they specifically said they'd call you
- Keep every message short, professional, and positive
- Continue applying to other jobs in the meantime
- Never express frustration or desperation in a follow-up`,
  },
  {
    id: 'top-skills',
    title: 'Top Skills Employers Look For in 2025',
    description: 'The skills that make you stand out — and how to develop them.',
    icon: 'Target',
    content: `# Top Skills Employers Look For in 2025

Employers want more than just qualifications. Here are the skills that will set you apart in today's job market.

## 1. Digital Literacy

This isn't about being a programmer — it's about being comfortable with technology:
- Using email, spreadsheets, and document editors confidently
- Navigating project management tools (Trello, Notion, Slack)
- Basic understanding of AI tools and how they can help your work
- Being able to learn new software quickly

**How to develop it:** Take free online courses. Practice using Google Workspace and Microsoft 365. Experiment with AI tools like ChatGPT for work tasks.

## 2. Communication Skills

The ability to express ideas clearly, listen actively, and adapt your message to different audiences:
- Writing professional emails and messages
- Presenting ideas in meetings (even short ones)
- Active listening — asking good questions, not just waiting to talk
- Giving and receiving feedback gracefully

**How to develop it:** Practice summarizing articles in your own words. Record yourself speaking and review it. Join a Toastmasters club or debate group.

## 3. Problem-Solving

Employers value people who can figure things out, not just follow instructions:
- Breaking a problem into smaller parts
- Researching solutions before asking for help
- Thinking creatively with limited resources
- Making decisions when you don't have all the information

**How to develop it:** When you face a problem, write down three possible solutions before picking one. Learn from each outcome.

## 4. Teamwork and Collaboration

Almost every job involves working with others:
- Contributing your ideas while respecting different perspectives
- Taking responsibility for your part of a project
- Resolving disagreements professionally
- Supporting teammates when they need help

**How to develop it:** Volunteer for group projects. Take on a leadership role in a club. Play team sports.

## 5. Time Management

Being able to prioritize and meet deadlines consistently:
- Planning your day and week in advance
- Distinguishing between urgent and important tasks
- Avoiding distractions during focused work
- Knowing when to ask for help or renegotiate a deadline

**How to develop it:** Use a planner or digital calendar. Try the "2-minute rule" — if something takes less than 2 minutes, do it now.

## 6. Adaptability

The ability to adjust when things change — and they always change:
- Learning new skills as the job evolves
- Staying positive during uncertainty
- Taking on tasks outside your comfort zone
- Embracing feedback and improving quickly

**How to develop it:** Say yes to new challenges. Reflect on what you learned after each new experience.

## Building Your Skills

You don't need a degree to develop these skills. Start with one, practice it deliberately, and show evidence of it in your CV and interviews. Employers notice growth.`,
  },
  {
    id: 'networking',
    title: 'Building Your Professional Network',
    description: 'Why connections matter and how to build relationships even as a beginner.',
    icon: 'Users',
    content: `# Building Your Professional Network

Your network is one of your most powerful career tools. Many jobs are filled through referrals before they're ever advertised. Here's how to start building yours — even if you're just getting started.

## Why Networking Matters

- **80% of jobs** are filled through networking and referrals
- People hire people they know, like, and trust
- A strong network gives you insider information about opportunities
- Mentors in your network can guide your career decisions

## Start Where You Are

You already have a network — you just need to activate it:

- **Classmates and teachers** — they know your work ethic
- **Family friends and relatives** — they may know people in your target industry
- **Current and former employers** — even part-time or temporary work counts
- **Community members** — religious leaders, coaches, neighbors

Don't underestimate these connections. A simple conversation can lead to an unexpected opportunity.

## LinkedIn: Your Digital Network

LinkedIn is essential for professional networking:

1. **Create a complete profile** — professional photo, headline, summary, and experience
2. **Connect with people you know** — classmates, coworkers, teachers
3. **Follow companies** you'd like to work for
4. **Share and comment on posts** — even a simple "Great insight!" keeps you visible
5. **Send thoughtful connection requests** — always include a personal note

### Connection Request Template:

> Hi [Name], I'm [Your Name], a [student/recent graduate] interested in [industry/field]. I'd love to connect and learn from your experience. Thank you!

## The Art of the Informational Interview

One of the most effective networking strategies is asking someone for 15-20 minutes of their time to learn about their career:

- Find someone in a role you're interested in
- Send a polite message asking for a brief chat
- Prepare 5-6 thoughtful questions
- Thank them afterward and follow up occasionally

### Good Questions to Ask:
- What does a typical day look like in your role?
- What skills are most important for someone starting in this field?
- What advice would you give someone just starting out?

## Networking Events

- Attend career fairs (even as an observer)
- Join professional associations related to your field
- Attend free webinars and online meetups
- Volunteer at industry events

## Maintaining Your Network

Building a network is not a one-time event. Stay connected by:
- Congratulating contacts on achievements
- Sharing articles or opportunities they might find useful
- Checking in every few months with a quick message
- Offering help before asking for it

## Key Principles

1. **Give before you ask** — offer value first
2. **Be genuine** — people can spot a fake easily
3. **Follow up** — a connection without follow-up is wasted
4. **Be patient** — strong networks take time to build
5. **Stay in touch** — out of sight often means out of mind

Start today. Send one LinkedIn connection request, reach out to one former classmate, or attend one virtual event. Small steps compound into a powerful network.`,
  },
];

export async function GET() {
  return NextResponse.json({ articles });
}
