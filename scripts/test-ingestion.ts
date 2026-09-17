import { AdzunaAdapter } from '../src/lib/job-sources/adzuna';
import { ArbeitnowAdapter } from '../src/lib/job-sources/arbeitnow';
import { mapCategory } from '../src/lib/job-sources/category-mapper';

async function testAdapters() {
  console.log('=== Testing Adzuna Adapter ===');
  try {
    const adzuna = new AdzunaAdapter();
    const jobs = await adzuna.fetch('software');
    console.log(`Adzuna: fetched ${jobs.length} jobs`);
    if (jobs.length > 0) {
      console.log('Sample:', JSON.stringify(jobs[0], null, 2));
    }
  } catch (err) {
    console.log('Adzuna error (expected if no API key):', (err as Error).message);
  }

  console.log('\n=== Testing Arbeitnow Adapter ===');
  try {
    const arbeitnow = new ArbeitnowAdapter();
    const jobs = await arbeitnow.fetch();
    console.log(`Arbeitnow: fetched ${jobs.length} jobs`);
    if (jobs.length > 0) {
      console.log('Sample:', JSON.stringify(jobs[0], null, 2));
      // Test category mapping on first 10
      console.log('\n=== Category Mapping Test ===');
      for (const job of jobs.slice(0, 10)) {
        const cat = mapCategory(job.title, job.description);
        console.log(`  "${job.title.substring(0, 50)}" → ${cat}`);
      }
    }
  } catch (err) {
    console.log('Arbeitnow error:', (err as Error).message);
  }
}

testAdapters();
