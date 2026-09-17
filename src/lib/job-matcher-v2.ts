import { prisma } from '@/lib/prisma';

// Weighted matching engine v2
// - Category match: 30 points (exact = 30, related = 15, no match = 0)
// - Skill overlap: 35 points (proportion of student skills found in job text)
// - Location match: 20 points (exact = 20, remote match = 15, different = 5)
// - Remote preference: 15 points (both want remote = 15, compatible = 10, mismatch = 0)

interface StudentProfile {
  id?: string;
  skills?: string[] | null;
  desiredCategories?: string[] | null;
  desiredLocation?: string | null;
  openToRemote?: boolean | null;
  cv?: {
    jsonContent?: Record<string, unknown> | null;
  } | null;
  certificates?: Array<{
    course: { category: string };
  }>;
}

interface JobData {
  id?: string;
  title: string;
  description: string;
  requirements?: string | null;
  category?: string | null;
  location?: string | null;
  isRemote?: boolean | null;
}

const CATEGORY_MAP: Record<string, string[]> = {
  Tech: ['Tech', 'DigitalSkills', 'AILiteracy', 'DataAnalytics', 'Cybersecurity'],
  'Customer Support': ['Customer Support', 'ProfessionalSkills', 'JobReadiness'],
  Sales: ['Sales', 'ProfessionalSkills', 'JobReadiness'],
  Admin: ['Admin', 'ProfessionalSkills', 'DigitalSkills'],
  Marketing: ['Marketing', 'DigitalSkills', 'ProfessionalSkills'],
};

function normalize(text: string): string {
  return text.toLowerCase().trim().replace(/[^a-z0-9\s]/g, '');
}

function tokenize(text: string): string[] {
  return normalize(text)
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function getStudentSkills(student: StudentProfile): string[] {
  const skills: string[] = [];

  // From onboarding skills (user.skills JSON array)
  if (Array.isArray(student.skills)) {
    skills.push(...(student.skills as string[]));
  }

  // From CV JSON content
  if (student.cv?.jsonContent) {
    const cv = student.cv.jsonContent as Record<string, unknown>;
    const cvSkills = cv.skills as Record<string, unknown> | undefined;
    if (cvSkills) {
      if (Array.isArray(cvSkills.technical)) skills.push(...(cvSkills.technical as string[]));
      if (Array.isArray(cvSkills.soft)) skills.push(...(cvSkills.soft as string[]));
      if (Array.isArray(cvSkills.tools)) skills.push(...(cvSkills.tools as string[]));
      if (Array.isArray(cvSkills.languages)) skills.push(...(cvSkills.languages as string[]));
    }
  }

  return [...new Set(skills)];
}

function computeCategoryScore(
  jobCategory: string | null | undefined,
  desiredCategories: string[] | null | undefined,
  studentCategories: string[]
): { score: number; reasons: string[] } {
  const reasons: string[] = [];

  if (!jobCategory) {
    return { score: 0, reasons: [] };
  }

  // Check exact match against desired categories
  if (desiredCategories && desiredCategories.length > 0) {
    const exactMatch = desiredCategories.some(
      (dc) => normalize(dc) === normalize(jobCategory)
    );
    if (exactMatch) {
      reasons.push(`Matches your desired category: ${jobCategory}`);
      return { score: 30, reasons };
    }

    // Check related categories via CATEGORY_MAP
    const mappedJobCats = CATEGORY_MAP[jobCategory] || [];
    const relatedMatch = desiredCategories.some((dc) => {
      const mappedDesired = CATEGORY_MAP[dc] || [];
      return (
        mappedJobCats.some((mjc) => mjc === dc || mappedDesired.includes(mjc)) ||
        mappedDesired.some((mdc) => mappedJobCats.includes(mdc))
      );
    });
    if (relatedMatch) {
      reasons.push(`Related to your desired category: ${jobCategory}`);
      return { score: 15, reasons };
    }
  }

  // Check if student has certificates in this category
  if (studentCategories.length > 0) {
    const hasCert = studentCategories.some(
      (sc) => normalize(sc) === normalize(jobCategory)
    );
    if (hasCert) {
      reasons.push(`You have a certificate relevant to ${jobCategory}`);
      return { score: 15, reasons };
    }
  }

  return { score: 0, reasons: [] };
}

function computeSkillScore(
  studentSkills: string[],
  job: JobData
): { score: number; reasons: string[] } {
  const reasons: string[] = [];

  if (studentSkills.length === 0) {
    return { score: 0, reasons: [] };
  }

  // Tokenize job text into a single searchable string
  const jobText = normalize(
    `${job.title} ${job.description} ${job.requirements || ''}`
  );
  const jobTokens = new Set(tokenize(`${job.title} ${job.description} ${job.requirements || ''}`));

  let matched = 0;
  const matchedSkills: string[] = [];

  for (const skill of studentSkills) {
    const skillNorm = normalize(skill);
    const skillTokens = tokenize(skill);

    // Check if any token of the skill appears in the job text
    const found = skillTokens.some(
      (st) => jobTokens.has(st) || jobText.includes(st)
    );

    // Also check multi-word exact match in job text
    const exactFound = jobText.includes(skillNorm);

    if (found || exactFound) {
      matched++;
      matchedSkills.push(skill);
    }
  }

  const score = Math.round((matched / studentSkills.length) * 35);

  if (matched > 0) {
    reasons.push(
      `${matched} of your ${studentSkills.length} skills match: ${matchedSkills.slice(0, 3).join(', ')}${matchedSkills.length > 3 ? '...' : ''}`
    );
  }

  return { score, reasons };
}

function computeLocationScore(
  jobLocation: string | null | undefined,
  jobIsRemote: boolean | null | undefined,
  desiredLocation: string | null | undefined,
  openToRemote: boolean | null | undefined
): { score: number; reasons: string[] } {
  const reasons: string[] = [];

  if (!desiredLocation) {
    // No preference set — neutral score
    return { score: 5, reasons: [] };
  }

  const jobLoc = normalize(jobLocation || '');
  const desiredLoc = normalize(desiredLocation);

  // Exact location match
  if (jobLoc && (jobLoc.includes(desiredLoc) || desiredLoc.includes(jobLoc))) {
    reasons.push(`Located in your preferred area: ${jobLocation}`);
    return { score: 20, reasons };
  }

  // Remote match — if job is remote and student is open to remote
  if (jobIsRemote && openToRemote) {
    reasons.push('This job is remote, matching your preference');
    return { score: 15, reasons };
  }

  // Different location
  return { score: 5, reasons: [] };
}

function computeRemoteScore(
  jobIsRemote: boolean | null | undefined,
  openToRemote: boolean | null | undefined
): { score: number; reasons: string[] } {
  const reasons: string[] = [];

  // Both want remote
  if (jobIsRemote && openToRemote) {
    reasons.push('Both you and this job prefer remote work');
    return { score: 15, reasons };
  }

  // Both fine with in-office (student doesn't require remote, job isn't remote)
  if (!jobIsRemote && !openToRemote) {
    return { score: 10, reasons: [] };
  }

  // Compatible: student is open to remote but job is in-office (flexible student)
  if (!jobIsRemote && openToRemote) {
    return { score: 10, reasons: [] };
  }

  // Mismatch: job is remote but student doesn't want remote
  if (jobIsRemote && !openToRemote) {
    return { score: 0, reasons: [] };
  }

  return { score: 10, reasons: [] };
}

export function computeMatchScore(
  student: StudentProfile,
  job: JobData
): {
  score: number;
  label: 'Strong match' | 'Good match' | 'Possible match' | 'Weak match';
  reasons: string[];
} {
  const studentSkills = getStudentSkills(student);
  const desiredCategories = student.desiredCategories as string[] | null;
  const studentCertCategories =
    student.certificates?.map((c) => c.course.category) || [];

  // 1. Category match — 30 points
  const categoryResult = computeCategoryScore(
    job.category,
    desiredCategories,
    studentCertCategories
  );

  // 2. Skill overlap — 35 points
  const skillResult = computeSkillScore(studentSkills, job);

  // 3. Location match — 20 points
  const locationResult = computeLocationScore(
    job.location,
    job.isRemote,
    student.desiredLocation,
    student.openToRemote
  );

  // 4. Remote preference — 15 points
  const remoteResult = computeRemoteScore(job.isRemote, student.openToRemote);

  // Total
  const totalScore = Math.min(
    100,
    categoryResult.score +
      skillResult.score +
      locationResult.score +
      remoteResult.score
  );

  const allReasons = [
    ...categoryResult.reasons,
    ...skillResult.reasons,
    ...locationResult.reasons,
    ...remoteResult.reasons,
  ];

  return {
    score: totalScore,
    label: getMatchLabel(totalScore),
    reasons: allReasons,
  };
}

export function getMatchLabel(
  score: number
): 'Strong match' | 'Good match' | 'Possible match' | 'Weak match' {
  if (score >= 75) return 'Strong match';
  if (score >= 50) return 'Good match';
  if (score >= 30) return 'Possible match';
  return 'Weak match';
}

/**
 * Batch-score a list of jobs against a student profile.
 * Returns jobs with scores and labels sorted by score descending.
 */
export function computeBatchMatches(
  student: StudentProfile,
  jobs: JobData[]
): Array<JobData & { matchScore: number; matchLabel: string; matchReasons: string[] }> {
  return jobs
    .map((job) => {
      const result = computeMatchScore(student, job);
      return {
        ...job,
        matchScore: result.score,
        matchLabel: result.label,
        matchReasons: result.reasons,
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
}
