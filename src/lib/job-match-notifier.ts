import { prisma } from '@/lib/prisma';
import { computeMatchScore, getMatchLabel } from '@/lib/job-matcher-v2';

const STRONG_MATCH_THRESHOLD = 75;
const MAX_NOTIFICATIONS_PER_RUN = 3;

interface StudentWithPreferences {
  id: string;
  name: string | null;
  skills: unknown;
  desiredCategories: unknown;
  desiredLocation: string | null;
  openToRemote: boolean;
  jobMatchNotify: boolean;
  jobMatchFrequency: string;
  cv: {
    jsonContent: Record<string, unknown> | null;
  } | null;
  certificates: Array<{
    course: { category: string };
  }>;
}

/**
 * Run job match notifications for all eligible students.
 * Called after job ingestion completes.
 */
export async function runJobMatchNotifications(): Promise<{
  studentsProcessed: number;
  notificationsCreated: number;
}> {
  // 1. Get all students with notifications enabled
  const students = await prisma.user.findMany({
    where: {
      role: 'STUDENT',
      jobMatchNotify: true,
      onboarded: true,
    },
    include: {
      cv: true,
      certificates: {
        include: { course: { select: { category: true } } },
      },
    },
  });

  if (students.length === 0) {
    return { studentsProcessed: 0, notificationsCreated: 0 };
  }

  // 2. Get all active jobs (internal + external)
  const jobs = await prisma.jobPosting.findMany({
    where: { status: 'active' },
    orderBy: { createdAt: 'desc' },
  });

  if (jobs.length === 0) {
    return { studentsProcessed: 0, notificationsCreated: 0 };
  }

  let totalNotifications = 0;

  for (const student of students) {
    const typedStudent = student as StudentWithPreferences;

    // Parse student profile
    const skills = Array.isArray(typedStudent.skills)
      ? (typedStudent.skills as string[])
      : [];
    const desiredCategories = Array.isArray(typedStudent.desiredCategories)
      ? (typedStudent.desiredCategories as string[])
      : [];

    // Get existing job_match notification IDs for this student
    const existingNotifications = await prisma.notification.findMany({
      where: {
        userId: typedStudent.id,
        type: 'job_match',
      },
      select: { link: true },
    });

    // Extract job IDs already notified about
    const notifiedJobIds = new Set(
      existingNotifications
        .map((n) => n.link)
        .filter((link): link is string => !!link)
        .map((link) => link.replace('/jobs/', ''))
    );

    // Score each job against this student
    const scoredJobs = jobs
      .filter((job) => !notifiedJobIds.has(job.id))
      .map((job) => {
        const result = computeMatchScore(
          {
            id: typedStudent.id,
            skills,
            desiredCategories,
            desiredLocation: typedStudent.desiredLocation,
            openToRemote: typedStudent.openToRemote,
            cv: typedStudent.cv as StudentWithPreferences['cv'],
            certificates: typedStudent.certificates,
          },
          {
            id: job.id,
            title: job.title,
            description: job.description,
            requirements: job.requirements,
            category: job.category,
            location: job.location,
            isRemote: job.isRemote,
          }
        );

        return {
          jobId: job.id,
          jobTitle: job.title,
          company: job.company,
          score: result.score,
          label: result.label,
          reasons: result.reasons,
        };
      });

    // Filter for strong matches (>= 75) and cap at MAX_NOTIFICATIONS_PER_RUN
    const strongMatches = scoredJobs
      .filter((j) => j.score >= STRONG_MATCH_THRESHOLD)
      .slice(0, MAX_NOTIFICATIONS_PER_RUN);

    // Create notifications
    for (const match of strongMatches) {
      const message = [
        `New ${match.label.toLowerCase()} for "${match.jobTitle}" at ${match.company}`,
        match.reasons.length > 0
          ? `Key matches: ${match.reasons.slice(0, 2).join('; ')}`
          : `Match score: ${match.score}%`,
      ].join(' — ');

      await prisma.notification.create({
        data: {
          userId: typedStudent.id,
          type: 'job_match',
          title: `Job Match: ${match.jobTitle}`,
          message,
          link: `/jobs/${match.jobId}`,
          isRead: false,
        },
      });

      totalNotifications++;
    }
  }

  return {
    studentsProcessed: students.length,
    notificationsCreated: totalNotifications,
  };
}
