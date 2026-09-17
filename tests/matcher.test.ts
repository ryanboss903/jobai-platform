import { computeMatchScore, getMatchLabel } from '../src/lib/job-matcher-v2';

// Minimal mock types
const makeStudent = (overrides: Record<string, any> = {}) => ({
  id: 'user-1',
  name: 'Test Student',
  skills: ['JavaScript', 'React', 'Node.js', 'Python'],
  desiredCategories: ['Tech'],
  desiredLocation: 'Nairobi',
  openToRemote: true,
  cv: {
    jsonContent: {
      skills: ['JavaScript', 'React', 'Node.js', 'Python', 'SQL'],
    },
  },
  ...overrides,
});

const makeJob = (overrides: Record<string, any> = {}) => ({
  id: 'job-1',
  title: 'Frontend Developer',
  company: 'TechCorp',
  description: 'We need a React developer with JavaScript experience. Remote work available.',
  requirements: '2+ years React, JavaScript, HTML/CSS',
  location: 'Nairobi',
  isRemote: true,
  category: 'Tech',
  skills: ['React', 'JavaScript', 'TypeScript'],
  salaryMin: 50000,
  salaryMax: 100000,
  source: 'internal',
  ...overrides,
});

describe('Match Engine', () => {
  test('returns a score between 0 and 100', () => {
    const student = makeStudent();
    const job = makeJob();
    const result = computeMatchScore(student, job);
    expect(result.score).toBeGreaterThanOrEqual(0);
    expect(result.score).toBeLessThanOrEqual(100);
  });

  test('gives high score for strong match', () => {
    const student = makeStudent({
      skills: ['React', 'JavaScript', 'TypeScript'],
      desiredCategories: ['Tech'],
      desiredLocation: 'Nairobi',
      openToRemote: true,
    });
    const job = makeJob({
      category: 'Tech',
      location: 'Nairobi',
      isRemote: true,
      description: 'React developer with JavaScript and TypeScript',
    });
    const result = computeMatchScore(student, job);
    expect(result.score).toBeGreaterThanOrEqual(70);
    expect(result.label).toBe('Strong match');
  });

  test('gives low score for weak match', () => {
    const student = makeStudent({
      skills: ['Cooking', 'Baking'],
      desiredCategories: ['Marketing'],
      desiredLocation: 'Lagos',
      openToRemote: false,
    });
    const job = makeJob({
      category: 'Tech',
      location: 'New York',
      isRemote: false,
      description: 'Software engineer with React experience',
    });
    const result = computeMatchScore(student, job);
    expect(result.score).toBeLessThan(40);
  });

  test('category match contributes ~30 points', () => {
    const student = makeStudent({ desiredCategories: ['Tech'] });
    const job = makeJob({ category: 'Tech' });
    const result = computeMatchScore(student, job);
    // Category should contribute around 30 points
    expect(result.score).toBeGreaterThanOrEqual(25);
  });

  test('location match contributes ~20 points', () => {
    const student = makeStudent({ desiredLocation: 'Nairobi' });
    const job = makeJob({ location: 'Nairobi', isRemote: false });
    const result = computeMatchScore(student, job);
    expect(result.score).toBeGreaterThanOrEqual(15);
  });

  test('returns meaningful reasons', () => {
    const student = makeStudent();
    const job = makeJob();
    const result = computeMatchScore(student, job);
    expect(result.reasons.length).toBeGreaterThan(0);
    expect(typeof result.reasons[0]).toBe('string');
  });
});

describe('getMatchLabel', () => {
  test('returns Strong match for >= 75', () => {
    expect(getMatchLabel(75)).toBe('Strong match');
    expect(getMatchLabel(90)).toBe('Strong match');
    expect(getMatchLabel(100)).toBe('Strong match');
  });

  test('returns Good match for >= 50', () => {
    expect(getMatchLabel(50)).toBe('Good match');
    expect(getMatchLabel(65)).toBe('Good match');
  });

  test('returns Possible match for >= 30', () => {
    expect(getMatchLabel(30)).toBe('Possible match');
    expect(getMatchLabel(45)).toBe('Possible match');
  });

  test('returns Weak match for < 30', () => {
    expect(getMatchLabel(0)).toBe('Weak match');
    expect(getMatchLabel(29)).toBe('Weak match');
  });
});
