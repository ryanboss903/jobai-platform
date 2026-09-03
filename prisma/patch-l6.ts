import { PrismaClient } from '@prisma/client';
const p = new PrismaClient();
const extra = '<h3>CRM Integration with Communication Channels</h3><p>Modern CRM systems are most powerful when integrated with the communication channels your customers actually use. In Africa, this means WhatsApp, SMS, and phone calls are often more important than email. WhatsApp Business API integrations allow you to log conversations, send template messages, and track engagement directly within your CRM. This integration creates a complete view of customer interactions across all touchpoints, eliminating the information silos that occur when different channels are managed separately.</p><p>For teams that make frequent phone calls, CRM integration with telephony systems enables automatic call logging, call recording, and activity tracking. This eliminates the manual data entry that salespeople often resist and ensures that every customer interaction is captured for future reference. SMS integration is particularly valuable in markets where text messaging remains a primary communication channel. Automated SMS follow-ups triggered by CRM events keep customers engaged without requiring manual intervention. The key is choosing integrations that match your customers communication preferences rather than forcing them into channels they do not use.</p>';
(async () => {
  const course = await p.course.findUnique({ where: { slug: 'sales-crm' }, include: { lessons: { where: { order: 6 } } } });
  const lesson = course.lessons[0];
  await p.lesson.update({ where: { id: lesson.id }, data: { content: lesson.content + extra } });
  const words = (lesson.content + extra).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean).length;
  console.log('L6 now ' + words + ' words');
  await p.$disconnect();
})();
