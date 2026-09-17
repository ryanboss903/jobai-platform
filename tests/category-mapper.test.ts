import { mapCategory } from '../src/lib/job-sources/category-mapper';

describe('Category Mapper', () => {
  test('maps software engineer to Tech', () => {
    expect(mapCategory('Software Engineer', 'Building web apps with React')).toBe('Tech');
  });

  test('maps data analyst to Tech', () => {
    expect(mapCategory('Data Analyst', 'SQL, Python, data visualization')).toBe('Tech');
  });

  test('maps customer service to Customer Support', () => {
    expect(mapCategory('Customer Service Rep', 'Handling customer inquiries via phone and email')).toBe('Customer Support');
  });

  test('maps sales executive to Sales', () => {
    expect(mapCategory('Sales Executive', 'Closing deals and managing pipeline')).toBe('Sales');
  });

  test('maps marketing manager to Marketing', () => {
    expect(mapCategory('Marketing Manager', 'Social media campaigns and brand strategy')).toBe('Marketing');
  });

  test('maps admin assistant to Admin', () => {
    expect(mapCategory('Administrative Assistant', 'Scheduling, filing, office management')).toBe('Admin');
  });

  test('maps unknown to Other', () => {
    expect(mapCategory('Fisherman', 'Catching fish on a boat')).toBe('Other');
  });

  test('handles null/undefined gracefully', () => {
    expect(mapCategory('', '')).toBe('Other');
    expect(mapCategory(undefined as any, undefined as any)).toBe('Other');
  });

  test('is case insensitive', () => {
    expect(mapCategory('SOFTWARE ENGINEER', 'building apps')).toBe('Tech');
    expect(mapCategory('customer service', 'helping customers')).toBe('Customer Support');
  });

  test('checks both title and description', () => {
    expect(mapCategory('Associate', 'Python developer needed for backend work')).toBe('Tech');
  });
});
