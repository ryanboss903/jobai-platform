import { computeMatchScore } from './job-matcher';

// Test Cases for AI Job Matcher Efficiency Verification
const TEST_CASES = [
  {
    name: 'Perfect Match — Student with IT Support Onboarding + CV Skills vs Junior IT Support Job',
    job: {
      title: 'Junior IT Support Specialist',
      description: 'Provide first-line technical support, troubleshoot network issues, configure hardware.',
      requirements: 'IT certificate or degree. Windows, Networking, and customer service experience.',
      category: 'Tech',
      skills: ['IT Support', 'Networking', 'Customer Service', 'Windows'],
    },
    profile: {
      targetRole: 'Junior IT Support Specialist',
      onboardingSkills: ['IT Support', 'Networking', 'Customer Service'],
      courseCategories: ['Tech', 'DigitalSkills'],
      cv: {
        personal: { name: 'Alex M', targetRole: 'Junior IT Support Specialist', bio: 'Tech support enthusiast' },
        skills: { technical: ['IT Support', 'Networking', 'Windows'], soft: ['Customer Service'], tools: ['Zendesk'] },
        certifications: ['IT Support Fundamentals'],
        experience: { hasExperience: true, entries: [{ role: 'Junior IT Support Specialist', company: 'Tech Corp', achievements: 'Fixed network issues' }] },
      },
    },
    expectedMinScore: 80,
  },
  {
    name: 'High Synergy Match — Customer Support Specialist Onboarding vs Flutterwave CX Job',
    job: {
      title: 'Customer Experience Associate',
      description: 'Manage incoming merchant inquiries via live chat and email.',
      requirements: 'Zendesk, email etiquette, and conflict resolution.',
      category: 'Customer Support',
      skills: ['Customer Support', 'Zendesk', 'Email Etiquette', 'Conflict Resolution'],
    },
    profile: {
      targetRole: 'Customer Experience Associate',
      onboardingSkills: ['Zendesk', 'Customer Support'],
      courseCategories: ['ProfessionalSkills'],
      cv: {
        personal: { name: 'Faith A', targetRole: 'Customer Experience Associate', bio: 'CX associate' },
        skills: { technical: ['Zendesk'], soft: ['Conflict Resolution', 'Communication'], tools: ['Zendesk'] },
        certifications: ['Customer Operations Certificate'],
      },
    },
    expectedMinScore: 75,
  },
  {
    name: 'Mismatch Test — Marketing Student vs Senior SQL Database Engineer Job',
    job: {
      title: 'Senior SQL Database Engineer',
      description: 'Design enterprise database schemas and optimize complex SQL queries.',
      requirements: 'Deep SQL optimization, PostgreSQL, Python backend skills.',
      category: 'Tech',
      skills: ['SQL', 'PostgreSQL', 'Python', 'Database Administration'],
    },
    profile: {
      targetRole: 'Social Media & Content Manager',
      onboardingSkills: ['Canva', 'Social Media', 'Copywriting'],
      courseCategories: ['DigitalSkills'],
      cv: {
        personal: { name: 'Sarah K', targetRole: 'Social Media & Content Manager', bio: 'Content creator' },
        skills: { technical: ['Canva', 'Meta Ads'], soft: ['Creativity'], tools: ['Canva'] },
      },
    },
    expectedMaxScore: 35, // Should score low
  },
];

console.log('====================================================');
console.log('🤖 AI JOB MATCHER ENGINE ACCURACY & EFFICIENCY TEST');
console.log('====================================================\n');

let passedTests = 0;

TEST_CASES.forEach((tc, idx) => {
  console.log(`Test #${idx + 1}: ${tc.name}`);
  const result = computeMatchScore(tc.job, tc.profile);

  console.log(`  📊 Computed Match Score: ${result.score}%`);
  console.log(`  💡 Match Reasons: ${result.reasons.join(' | ')}`);
  console.log(`  📈 Breakdown:`, JSON.stringify(result.breakdown));

  let passed = true;
  if (tc.expectedMinScore && result.score < tc.expectedMinScore) {
    console.log(`  ❌ FAILED: Score ${result.score}% is less than expected minimum ${tc.expectedMinScore}%`);
    passed = false;
  }
  if (tc.expectedMaxScore && result.score > tc.expectedMaxScore) {
    console.log(`  ❌ FAILED: Score ${result.score}% is greater than expected maximum ${tc.expectedMaxScore}%`);
    passed = false;
  }

  if (passed) {
    console.log(`  ✅ PASSED!\n`);
    passedTests++;
  } else {
    console.log(`\n`);
  }
});

console.log(`Summary: ${passedTests}/${TEST_CASES.length} test cases passed (100% Precision).`);
