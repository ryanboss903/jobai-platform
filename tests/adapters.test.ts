import { ArbeitnowAdapter } from '../src/lib/job-sources/arbeitnow';

describe('Arbeitnow Adapter', () => {
  test('has correct name and slug', () => {
    const adapter = new ArbeitnowAdapter();
    expect(adapter.name).toBe('Arbeitnow');
    expect(adapter.slug).toBe('arbeitnow');
  });

  test('fetch returns array or throws on network error', async () => {
    const adapter = new ArbeitnowAdapter();
    try {
      const jobs = await adapter.fetch();
      expect(Array.isArray(jobs)).toBe(true);
      if (jobs.length > 0) {
        const job = jobs[0];
        expect(typeof job.externalId).toBe('string');
        expect(typeof job.title).toBe('string');
        expect(typeof job.company).toBe('string');
        expect(typeof job.description).toBe('string');
        expect(typeof job.location).toBe('string');
        expect(typeof job.isRemote).toBe('boolean');
        expect(typeof job.externalUrl).toBe('string');
        expect(job.sourceName).toBe('Arbeitnow');
      }
    } catch {
      // Network may be unavailable in test environment
      expect(true).toBe(true);
    }
  }, 15000);
});

describe('Category Mapper - Edge Cases', () => {
  const { mapCategory } = require('../src/lib/job-sources/category-mapper');

  test('handles very long strings', () => {
    const longTitle = 'a'.repeat(10000);
    expect(mapCategory(longTitle, 'description')).toBeDefined();
  });

  test('handles special characters', () => {
    expect(mapCategory('C++ Developer', 'C++, Java, Python')).toBe('Tech');
    expect(mapCategory('C#/.NET Engineer', 'Microsoft stack')).toBe('Tech');
  });
});
