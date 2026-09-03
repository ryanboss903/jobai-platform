// Job Matching Engine — deterministic keyword matching, no LLM calls
// Scores a job against a student's profile (Onboarding Data + CV Data + Earned Certificates) on a 0-100 scale

interface CVSkills {
  technical?: string[];
  soft?: string[];
  tools?: string[];
  languages?: string[];
}

interface CVData {
  personal?: {
    name?: string;
    targetRole?: string;
    bio?: string;
    [key: string]: unknown;
  };
  experience?: {
    hasExperience?: boolean;
    entries?: Array<{ role: string; company: string; achievements: string }>;
  };
  skills?: CVSkills;
  certifications?: string[];
  [key: string]: unknown;
}

interface StudentProfile {
  targetRole?: string | null;
  onboardingSkills?: string[] | null;
  cv?: CVData | null;
  courseCategories?: string[];
}

interface JobData {
  title: string;
  description: string;
  requirements?: string | null;
  category?: string | null;
  skills?: string[] | null;
}

export interface MatchResult {
  score: number; // 0-100
  reasons: string[];
  breakdown: {
    skillOverlap: number;
    categoryMatch: number;
    roleAlignment: number;
    certBonus: number;
    keywordDensity: number;
  };
}

// Synonym dictionary for flexible matching
const SYNONYMS: Record<string, string[]> = {
  javascript: ['js', 'javascript', 'ecmascript'],
  typescript: ['ts', 'typescript'],
  python: ['python', 'py'],
  'customer service': ['customer support', 'cx', 'customer experience', 'client support', 'client service'],
  'data analysis': ['data analytics', 'data analyst', 'analytics'],
  'microsoft excel': ['excel', 'ms excel', 'spreadsheets'],
  'microsoft word': ['word', 'ms word'],
  'google sheets': ['sheets', 'google spreadsheets'],
  communication: ['communication skills', 'verbal communication', 'written communication'],
  'project management': ['project manager', 'pm', 'project coordination'],
  'social media': ['social media marketing', 'smm', 'social media management'],
  'graphic design': ['design', 'visual design', 'graphics'],
  'information technology': ['it', 'it support', 'tech support', 'technical support'],
  'digital marketing': ['online marketing', 'digital advertising', 'internet marketing'],
  'search engine optimization': ['seo', 'search optimization'],
  'content creation': ['content writing', 'copywriting', 'content marketing'],
  salesforce: ['sfdc', 'salesforce crm'],
  crm: ['customer relationship management', 'crm software'],
  html: ['html5', 'html/css'],
  css: ['css3', 'html/css', 'styling'],
  react: ['reactjs', 'react.js'],
  node: ['nodejs', 'node.js'],
  sql: ['mysql', 'postgresql', 'postgres', 'sql server', 'database'],
  'machine learning': ['ml', 'ai', 'artificial intelligence'],
  cybersecurity: ['cyber security', 'information security', 'infosec', 'security'],
  networking: ['computer networking', 'network administration', 'network engineering'],
};

const CATEGORY_MAP: Record<string, string[]> = {
  Tech: ['DigitalSkills', 'AILiteracy', 'DataAnalytics', 'Cybersecurity'],
  'Customer Support': ['ProfessionalSkills', 'JobReadiness'],
  Sales: ['ProfessionalSkills', 'JobReadiness'],
  Admin: ['ProfessionalSkills', 'DigitalSkills'],
  Marketing: ['DigitalSkills', 'ProfessionalSkills'],
};

function normalize(text: string): string {
  return text.toLowerCase().trim().replace(/[^a-z0-9\s]/g, '');
}

function tokenize(text: string): string[] {
  return normalize(text)
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function expandWithSynonyms(term: string): string[] {
  const normalized = normalize(term);
  const expanded = [normalized];

  for (const [canonical, synonyms] of Object.entries(SYNONYMS)) {
    if (
      synonyms.some((s) => normalized.includes(s) || s.includes(normalized)) ||
      normalized.includes(canonical)
    ) {
      expanded.push(...synonyms, canonical);
    }
  }

  return [...new Set(expanded)];
}

function fuzzyMatch(a: string, b: string): boolean {
  const na = normalize(a);
  const nb = normalize(b);

  if (na === nb) return true;
  if (na.includes(nb) || nb.includes(na)) return true;

  const expandedA = expandWithSynonyms(na);
  const expandedB = expandWithSynonyms(nb);

  return expandedA.some((ea) => expandedB.some((eb) => ea === eb || ea.includes(eb) || eb.includes(ea)));
}

/**
 * Compute a match score between a job posting and a student's profile
 */
export function computeMatchScore(
  job: JobData,
  profile: StudentProfile | null
): MatchResult {
  if (!profile) {
    return {
      score: 0,
      reasons: ['Complete onboarding to see your match score'],
      breakdown: { skillOverlap: 0, categoryMatch: 0, roleAlignment: 0, certBonus: 0, keywordDensity: 0 },
    };
  }

  const cv = profile.cv || null;
  const onboardingSkills = profile.onboardingSkills || [];
  const courseCategories = profile.courseCategories || [];
  const targetRole = profile.targetRole || cv?.personal?.targetRole || '';

  // Aggregate all student skills from Onboarding + CV
  const allStudentSkills = [
    ...onboardingSkills,
    ...(cv?.skills?.technical || []),
    ...(cv?.skills?.soft || []),
    ...(cv?.skills?.tools || []),
  ];

  const reasons: string[] = [];

  // ── 1. Skill Overlap (40% weight) ─────────────────────
  let skillScore = 0;
  const rawJobSkills = job.skills || [];
  const jobSkills = (Array.isArray(rawJobSkills) ? rawJobSkills : []).map((s) => normalize(s));

  if (jobSkills.length > 0) {
    let matched = 0;
    const matchedSkillNames: string[] = [];

    for (const jobSkill of jobSkills) {
      const isMatch = allStudentSkills.some((studentSkill) => fuzzyMatch(studentSkill, jobSkill));
      if (isMatch) {
        matched++;
        matchedSkillNames.push(jobSkill);
      }
    }

    skillScore = (matched / jobSkills.length) * 100;

    if (matched > 0) {
      reasons.push(
        `Your ${matchedSkillNames.slice(0, 3).join(', ')} skills match ${matched} of ${jobSkills.length} required skills`
      );
    }
  } else {
    skillScore = 35; // Neutral baseline when no explicit skills array is attached
  }

  // ── 2. Category Match (20% weight) ────────────────────
  let categoryScore = 0;

  if (job.category && courseCategories.length > 0) {
    const relevantCourseCats = CATEGORY_MAP[job.category] || [];
    const hasMatchingCert = courseCategories.some(
      (cc) => relevantCourseCats.includes(cc) || normalize(cc).includes(normalize(job.category!))
    );

    if (hasMatchingCert) {
      categoryScore = 100;
      reasons.push(`You have a Job AI certificate directly relevant to ${job.category}`);
    }
  }

  // ── 3. Role Alignment (20% weight) ────────────────────
  let roleScore = 0;

  if (targetRole) {
    if (fuzzyMatch(targetRole, job.title)) {
      roleScore = 100;
      reasons.push(`Your target role "${targetRole}" aligns with this position`);
    } else {
      const targetWords = tokenize(targetRole);
      const titleWords = tokenize(job.title);
      const overlap = targetWords.filter((tw) =>
        titleWords.some((jw) => tw === jw || tw.includes(jw) || jw.includes(tw))
      );
      if (overlap.length > 0) {
        roleScore = Math.min(85, (overlap.length / Math.max(titleWords.length, 1)) * 100);
      }
    }
  }

  if (roleScore < 80 && cv?.experience?.entries?.length) {
    for (const exp of cv.experience.entries) {
      if (fuzzyMatch(exp.role, job.title)) {
        roleScore = Math.max(roleScore, 85);
        if (!reasons.some((r) => r.includes('experience'))) {
          reasons.push(`Your experience as "${exp.role}" is relevant to this role`);
        }
        break;
      }
    }
  }

  // ── 4. Certification Bonus (10% weight) ───────────────
  let certScore = 0;
  const cvCerts = cv?.certifications || [];

  if (cvCerts.length > 0) {
    const jobText = normalize(`${job.title} ${job.description} ${job.requirements || ''}`);
    let certMatches = 0;

    for (const cert of cvCerts) {
      const certWords = tokenize(cert);
      if (certWords.some((cw) => jobText.includes(cw))) {
        certMatches++;
      }
    }

    certScore = Math.min(100, (certMatches / Math.max(cvCerts.length, 1)) * 100 + (certMatches > 0 ? 30 : 0));
  }

  if (courseCategories.length > 0) {
    certScore = Math.max(certScore, Math.min(100, courseCategories.length * 25));
  }

  // ── 5. Keyword Density (10% weight) ───────────────────
  let keywordScore = 0;

  if (job.requirements) {
    const reqKeywords = tokenize(job.requirements).filter((w) => w.length > 3);
    const studentText = normalize(
      [
        targetRole,
        cv?.personal?.bio || '',
        ...allStudentSkills,
        ...(cv?.experience?.entries || []).map((e) => `${e.role} ${e.achievements}`),
        ...cvCerts,
      ].join(' ')
    );

    if (reqKeywords.length > 0) {
      const found = reqKeywords.filter((kw) => studentText.includes(kw));
      keywordScore = (found.length / reqKeywords.length) * 100;
    }
  }

  // ── Weighted total ────────────────────────────────────
  const score = Math.round(
    skillScore * 0.4 +
    categoryScore * 0.2 +
    roleScore * 0.2 +
    certScore * 0.1 +
    keywordScore * 0.1
  );

  if (reasons.length === 0) {
    if (score >= 40) {
      reasons.push('Your profile has good relevance to this position');
    } else {
      reasons.push('This role requires skills beyond your current profile');
    }
  }

  return {
    score: Math.min(100, Math.max(0, score)),
    reasons,
    breakdown: {
      skillOverlap: Math.round(skillScore),
      categoryMatch: Math.round(categoryScore),
      roleAlignment: Math.round(roleScore),
      certBonus: Math.round(certScore),
      keywordDensity: Math.round(keywordScore),
    },
  };
}

/**
 * Color scheme helper for UI match pills
 */
export function getMatchColor(score: number): { bg: string; text: string; border: string; label: string } {
  if (score >= 80) return { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', label: 'Excellent match' };
  if (score >= 60) return { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', label: 'Strong match' };
  if (score >= 40) return { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', label: 'Fair match' };
  return { bg: 'bg-slate-50', text: 'text-slate-600', border: 'border-slate-200', label: 'Low match' };
}
