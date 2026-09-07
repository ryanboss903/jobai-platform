import { prisma } from './prisma';

export interface MissingLessonInfo {
  id: string;
  title: string;
  order: number;
}

export interface MissingQuizInfo {
  lessonId: string;
  lessonTitle: string;
  order: number;
  score: number | null;
  passed: boolean;
}

export interface FinalExamStatus {
  hasFinalExam: boolean;
  examId?: string;
  title?: string;
  durationMin?: number;
  passingScore: number;
  attempted: boolean;
  passed: boolean;
  score: number | null;
}

export interface CourseEligibilityResult {
  progressPercentage: number;
  isEligibleForCertificate: boolean;

  // Lessons
  totalLessons: number;
  completedLessonsCount: number;
  allLessonsCompleted: boolean;
  missingLessons: MissingLessonInfo[];

  // Quizzes
  totalQuizzes: number;
  passedQuizzesCount: number;
  allQuizzesPassed: boolean;
  missingQuizzes: MissingQuizInfo[];
  quizScores: number[];

  // Final Exam
  finalExam: FinalExamStatus;

  // Average Score across Quizzes + Final Exam
  allScores: number[];
  averageScore: number | null;
  requiredAverageScore: number;
  meetsScoreRequirement: boolean;

  // Human-friendly actionable notifications
  actionableMessages: string[];
}

/**
 * Calculates comprehensive progress and eligibility for a course:
 * 1. Must complete all lessons
 * 2. Must complete and pass all quizzes (score >= 50%)
 * 3. Must complete and pass final exam (score >= 50%)
 * 4. Must have combined average score across quizzes & final exam >= 50%
 */
export async function calculateCourseEligibilityAndProgress(
  dbUserId: string,
  courseId: string
): Promise<CourseEligibilityResult> {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      lessons: {
        orderBy: { order: 'asc' },
        include: {
          quiz: {
            include: {
              attempts: {
                where: { userId: dbUserId },
                orderBy: { createdAt: 'desc' },
                take: 1,
              },
            },
          },
        },
      },
      finalExam: {
        include: {
          attempts: {
            where: { userId: dbUserId },
            orderBy: { createdAt: 'desc' },
            take: 1,
          },
        },
      },
    },
  });

  if (!course) {
    throw new Error(`Course with ID ${courseId} not found`);
  }

  // Get enrollment & lesson progress
  const enrollment = await prisma.courseEnrollment.findUnique({
    where: {
      userId_courseId: {
        userId: dbUserId,
        courseId,
      },
    },
    include: {
      lessonProgress: {
        where: { completed: true },
      },
    },
  });

  const completedLessonIdSet = new Set(
    enrollment?.lessonProgress.map((lp) => lp.lessonId) || []
  );

  // 1. Lessons check
  const totalLessons = course.lessons.length;
  const missingLessons: MissingLessonInfo[] = [];
  let completedLessonsCount = 0;

  for (const lesson of course.lessons) {
    if (completedLessonIdSet.has(lesson.id)) {
      completedLessonsCount++;
    } else {
      missingLessons.push({
        id: lesson.id,
        title: lesson.title,
        order: lesson.order,
      });
    }
  }
  const allLessonsCompleted = totalLessons > 0 && completedLessonsCount === totalLessons;

  // 2. Quizzes check
  const lessonsWithQuizzes = course.lessons.filter((l) => l.quiz);
  const totalQuizzes = lessonsWithQuizzes.length;
  const missingQuizzes: MissingQuizInfo[] = [];
  const quizScores: number[] = [];
  let passedQuizzesCount = 0;

  for (const lesson of lessonsWithQuizzes) {
    const quiz = lesson.quiz!;
    const latestAttempt = quiz.attempts[0];
    const score = latestAttempt ? Math.round(latestAttempt.score) : null;
    const passed = latestAttempt ? (latestAttempt.passed || (score !== null && score >= 50)) : false;

    if (passed && score !== null) {
      passedQuizzesCount++;
      quizScores.push(score);
    } else {
      missingQuizzes.push({
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        order: lesson.order,
        score,
        passed: false,
      });
    }
  }
  const allQuizzesPassed = totalQuizzes === 0 || passedQuizzesCount === totalQuizzes;

  // 3. Final Exam check
  const hasFinalExam = !!course.finalExam;
  let finalExamAttempted = false;
  let finalExamPassed = false;
  let finalExamScore: number | null = null;
  const finalExamPassingScore = course.finalExam?.passingScore || 50;

  if (course.finalExam) {
    const latestExamAttempt = course.finalExam.attempts[0];
    if (latestExamAttempt) {
      finalExamAttempted = true;
      finalExamScore = Math.round(latestExamAttempt.score);
      finalExamPassed = latestExamAttempt.passed || finalExamScore >= 50;
    }
  } else {
    // No final exam exists for this course -> naturally passed
    finalExamPassed = true;
  }

  // 4. Combined Average Score Check
  const allScores = [...quizScores];
  if (hasFinalExam && finalExamScore !== null) {
    allScores.push(finalExamScore);
  }

  const averageScore =
    allScores.length > 0
      ? Math.round((allScores.reduce((sum, s) => sum + s, 0) / allScores.length) * 10) / 10
      : null;

  const requiredAverageScore = 50;
  const meetsScoreRequirement = averageScore !== null && averageScore >= requiredAverageScore;

  // Final Eligibility
  const isEligibleForCertificate =
    allLessonsCompleted &&
    allQuizzesPassed &&
    finalExamPassed &&
    meetsScoreRequirement;

  // Progress Percentage calculation
  // Total components: totalLessons + totalQuizzes + (hasFinalExam ? 1 : 0)
  const totalMilestones = totalLessons + totalQuizzes + (hasFinalExam ? 1 : 0);
  const completedMilestones =
    completedLessonsCount +
    passedQuizzesCount +
    (hasFinalExam && finalExamPassed ? 1 : 0);

  let progressPercentage = 0;
  if (totalMilestones > 0) {
    const rawProgress = Math.round((completedMilestones / totalMilestones) * 100);
    if (isEligibleForCertificate) {
      progressPercentage = 100;
    } else {
      // Progress can never be 100% until all 4 criteria are fulfilled
      progressPercentage = Math.min(99, rawProgress);
    }
  }

  // Actionable messages for users
  const actionableMessages: string[] = [];

  if (!allLessonsCompleted) {
    if (missingLessons.length <= 2) {
      missingLessons.forEach((l) =>
        actionableMessages.push(`Please complete Lesson ${l.order}: "${l.title}".`)
      );
    } else {
      actionableMessages.push(
        `Please complete the remaining ${missingLessons.length} lessons (${completedLessonsCount}/${totalLessons} completed).`
      );
    }
  }

  if (!allQuizzesPassed) {
    if (missingQuizzes.length <= 2) {
      missingQuizzes.forEach((q) => {
        if (q.score !== null) {
          actionableMessages.push(
            `Please retake Quiz for Module ${q.order} ("${q.lessonTitle}") — your score was ${q.score}% (need at least 50%).`
          );
        } else {
          actionableMessages.push(
            `Please finish Quiz for Module ${q.order} ("${q.lessonTitle}").`
          );
        }
      });
    } else {
      actionableMessages.push(
        `Please finish and pass all ${totalQuizzes} module quizzes (${passedQuizzesCount}/${totalQuizzes} passed).`
      );
    }
  }

  if (hasFinalExam && !finalExamPassed) {
    if (!finalExamAttempted) {
      actionableMessages.push(
        `Please take and pass the Final Examination (${course.finalExam!.title}).`
      );
    } else {
      actionableMessages.push(
        `Please retake the Final Examination — your score was ${finalExamScore}% (minimum 50% required to pass).`
      );
    }
  }

  if (
    allLessonsCompleted &&
    allQuizzesPassed &&
    finalExamPassed &&
    !meetsScoreRequirement
  ) {
    actionableMessages.push(
      `Your current average score across quizzes and final exam is ${averageScore}%. A minimum average score of 50% is required. Please retake any lower-scoring quizzes or final exam to increase your average.`
    );
  }

  const finalExamStatus: FinalExamStatus = {
    hasFinalExam,
    examId: course.finalExam?.id,
    title: course.finalExam?.title || 'Final Examination',
    durationMin: course.finalExam?.durationMin || 60,
    passingScore: finalExamPassingScore,
    attempted: finalExamAttempted,
    passed: finalExamPassed,
    score: finalExamScore,
  };

  return {
    progressPercentage,
    isEligibleForCertificate,
    totalLessons,
    completedLessonsCount,
    allLessonsCompleted,
    missingLessons,
    totalQuizzes,
    passedQuizzesCount,
    allQuizzesPassed,
    missingQuizzes,
    quizScores,
    finalExam: finalExamStatus,
    allScores,
    averageScore,
    requiredAverageScore,
    meetsScoreRequirement,
    actionableMessages,
  };
}

/**
 * Recalculates and updates CourseEnrollment.progress and completedAt in the DB
 */
export async function syncEnrollmentProgress(
  dbUserId: string,
  courseId: string
): Promise<CourseEligibilityResult> {
  const result = await calculateCourseEligibilityAndProgress(dbUserId, courseId);

  // Ensure enrollment exists
  await prisma.courseEnrollment.upsert({
    where: {
      userId_courseId: {
        userId: dbUserId,
        courseId,
      },
    },
    update: {
      progress: result.progressPercentage,
      completedAt: result.isEligibleForCertificate ? new Date() : null,
    },
    create: {
      userId: dbUserId,
      courseId,
      progress: result.progressPercentage,
      completedAt: result.isEligibleForCertificate ? new Date() : null,
    },
  });

  return result;
}
