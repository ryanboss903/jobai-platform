const { PrismaClient, Prisma } = require('@prisma/client');
const p = new PrismaClient();

function stripHtml(html) {
  return html.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
}

const KW = {
  Tech: ['engineer','developer','software','programming','coding','data','python','java','javascript','react','node','devops','cloud','aws','azure','machine learning','ai','ml','blockchain','cybersecurity','security','infrastructure','qa','frontend','backend','fullstack','full stack','mobile app','ios','android','ux','ui design','technical','database','sql','api','microservices','linux','docker','kubernetes','terraform'],
  'Customer Support': ['customer service','customer support','helpdesk','help desk','call center','technical support','client success','account support','troubleshoot','ticket','service desk','customer care','customer representative','client support','customer service rep','service rep'],
  Sales: ['sales','account executive','account manager','business development','bdr','sdr','revenue','pipeline','quota','closing deals','negotiation','prospecting','lead generation','inside sales','outside sales'],
  Admin: ['administrative assistant','office manager','receptionist','executive assistant','data entry','office clerk','coordinator','filing','scheduling','bookkeeper','accounting','finance','hr','human resources','payroll','recruiter','recruitment'],
  Marketing: ['marketing','content writer','seo','sem','social media','brand','advertising','campaign','email marketing','growth','copywriter','public relations','digital marketing','affiliate','influencer'],
};

function mapCategory(title, desc) {
  const c = `${title} ${desc}`.toLowerCase();
  let best = 'Other', bestScore = 0;
  for (const [cat, kws] of Object.entries(KW)) {
    let score = 0;
    for (const kw of kws) { if (c.includes(kw)) score++; }
    if (score > bestScore) { bestScore = score; best = cat; }
  }
  return best;
}

async function main() {
  console.log('Fetching from Arbeitnow...');
  const resp = await fetch('https://www.arbeitnow.com/api/job-board-api?page=1');
  if (!resp.ok) throw new Error(`API ${resp.status}`);
  const data = await resp.json();
  console.log(`Fetched ${data.data.length} jobs`);

  const admin = await p.user.findFirst({ where: { role: 'ADMIN' } });
  if (!admin) throw new Error('No admin');

  let inserted = 0, skipped = 0, errored = 0;
  const seen = new Set();

  for (const j of data.data) {
    try {
      const title = (j.title || '').trim();
      const company = (j.company_name || 'Unknown').trim();
      const location = (j.location || 'Remote').trim();
      if (!title) { skipped++; continue; }

      const softKey = `${title.toLowerCase()}|${company.toLowerCase()}|${location.toLowerCase()}`;
      if (seen.has(softKey)) { skipped++; continue; }
      seen.add(softKey);

      const desc = stripHtml(j.description || '');
      const externalId = String(j.id);

      // Check hard dup
      const existing = await p.jobPosting.findUnique({
        where: { source_externalId: { source: 'arbeitnow', externalId } },
      });
      if (existing) { skipped++; continue; }

      await p.jobPosting.create({
        data: {
          authorId: admin.id,
          title,
          company,
          description: desc,
          location,
          isRemote: !!j.remote,
          category: mapCategory(title, desc),
          skills: (j.tags || []).length > 0 ? JSON.stringify(j.tags.filter(Boolean)) : Prisma.JsonNull,
          status: 'active',
          source: 'arbeitnow',
          externalId,
          externalUrl: j.url || '',
          sourceName: 'Arbeitnow',
          ingestedAt: new Date(),
          lastSeenAt: new Date(),
          rawPayload: j,
        },
      });
      inserted++;
      if (inserted % 25 === 0) console.log(`  ...${inserted} inserted`);
    } catch (err) {
      errored++;
    }
  }

  await p.ingestionRun.create({
    data: {
      source: 'arbeitnow',
      status: errored > 0 ? 'partial' : 'completed',
      fetched: data.data.length,
      inserted, updated: 0, skipped, errored,
      errorMessages: Prisma.JsonNull,
      durationMs: 0,
    },
  });

  const total = await p.jobPosting.count({ where: { status: 'active' } });
  console.log(`\nDONE: ${inserted} inserted, ${skipped} skipped, ${errored} errored`);
  console.log(`Total active jobs in DB: ${total}`);
  await p.$disconnect();
}

main().catch(e => { console.error('FATAL:', e.message); process.exit(1); });
