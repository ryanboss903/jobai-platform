'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@clerk/nextjs';
import { getCourseFallback, getCourseImage, getCourseGradient } from '@/lib/course-images';
import { 
  BookOpen, 
  Clock, 
  Award, 
  CheckCircle2, 
  XCircle,
  PlayCircle, 
  ArrowLeft, 
  Play,
  Lock,
  ChevronRight,
  FileText,
  Sparkles,
  Zap,
  ShieldCheck,
  GraduationCap,
  AlertCircle
} from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  order: number;
  durationMinutes: number;
  hasQuiz?: boolean;
}

interface FinalExamMeta {
  id: string;
  title: string;
  description: string;
  durationMin: number;
  passingScore: number;
  questionCount: number;
}

interface CourseDetail {
  id: string;
  slug: string;
  title: string;
  provider: string;
  category: string;
  durationHours: number;
  certificateType: string;
  description: string;
  level: string;
  imageUrl?: string | null;
  lessons: Lesson[];
  finalExam?: FinalExamMeta | null;
}

const categoryImages: Record<string, string> = {
  JobReadiness: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80',
  CVAndInterview: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1200&auto=format&fit=crop&q=80',
  DigitalSkills: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&auto=format&fit=crop&q=80',
  AILiteracy: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=1200&auto=format&fit=crop&q=80',
  DataAnalytics: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&auto=format&fit=crop&q=80',
  Cybersecurity: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&auto=format&fit=crop&q=80',
};

const categoryBadges: Record<string, { bg: string; text: string; icon: string }> = {
  JobReadiness: { bg: 'bg-emerald-50 text-emerald-800 border-emerald-200/60', text: 'text-emerald-700', icon: '💼' },
  CVAndInterview: { bg: 'bg-teal-50 text-teal-800 border-teal-200/60', text: 'text-teal-700', icon: '📝' },
  DigitalSkills: { bg: 'bg-purple-50 text-purple-800 border-purple-200/60', text: 'text-purple-700', icon: '🎨' },
  AILiteracy: { bg: 'bg-amber-50 text-amber-900 border-amber-200/60', text: 'text-amber-700', icon: '🤖' },
  DataAnalytics: { bg: 'bg-cyan-50 text-cyan-800 border-cyan-200/60', text: 'text-cyan-700', icon: '📊' },
  Cybersecurity: { bg: 'bg-rose-50 text-rose-800 border-rose-200/60', text: 'text-rose-700', icon: '🔒' },
};

export default function CourseDetailPage({ params }: { params: { slug: string } }) {
  const router = useRouter();
  const { isLoaded, isSignedIn } = useAuth();
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [enrollment, setEnrollment] = useState<any>(null);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [quizScores, setQuizScores] = useState<Record<string, { score: number; passed: boolean }[]>>({});
  const [finalExamAttempt, setFinalExamAttempt] = useState<{ score: number; passed: boolean; createdAt: string } | null>(null);
  const [eligibility, setEligibility] = useState<any>(null);
  const [hasCertificate, setHasCertificate] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [justEnrolled, setJustEnrolled] = useState(false);
  const [enrollmentError, setEnrollmentError] = useState('');

  useEffect(() => {
    async function fetchCourse() {
      try {
        const res = await fetch(`/api/courses/${params.slug}`, { credentials: 'include', cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          setCourse(data.course);
          setEnrollment(data.enrollment);
          setCompletedLessonIds(data.completedLessonIds || []);
          setQuizScores(data.quizScores || {});
          setFinalExamAttempt(data.finalExamAttempt || null);
          setEligibility(data.eligibility || null);
          setHasCertificate(data.hasCertificate || false);
        }
      } catch (err) {
        console.error('Error fetching course:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchCourse();
  }, [params.slug]);

  const handleEnroll = async () => {
    if (!course || enrolling || !isLoaded) return;
    if (!isSignedIn) {
      const redirectUrl = `${window.location.pathname}${window.location.search}`;
      router.push(`/sign-in?redirect_url=${encodeURIComponent(redirectUrl)}`);
      return;
    }
    setEnrolling(true);
    setEnrollmentError('');

    try {
      const requestEnrollment = () => fetch('/api/courses/enroll', {
        method: 'POST',
        credentials: 'include',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ courseId: course.id }),
      });
      let res = await requestEnrollment();
      if (res.status === 401) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        res = await requestEnrollment();
      }
      const data = await res.json().catch(() => ({}));

      if (res.status === 401) {
        const redirectUrl = `${window.location.pathname}${window.location.search}`;
        router.push(`/sign-in?redirect_url=${encodeURIComponent(redirectUrl)}`);
        return;
      }

      if (!res.ok) {
        throw new Error(data.error || 'We could not enroll you right now. Please try again.');
      }

      setEnrollment(data.enrollment);
      setJustEnrolled(true);
      const refreshRes = await fetch(`/api/courses/${params.slug}`, {
        credentials: 'include',
        cache: 'no-store',
      });
      if (refreshRes.ok) {
        const refreshData = await refreshRes.json();
        setEnrollment(refreshData.enrollment);
        setCompletedLessonIds(refreshData.completedLessonIds || []);
      }
    } catch (err) {
      setEnrollmentError(err instanceof Error ? err.message : 'We could not enroll you right now. Please try again.');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 py-6 animate-pulse">
        <div className="h-72 bg-slate-200/70 rounded-3xl" />
        <div className="h-48 bg-slate-200/70 rounded-3xl" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-4">
        <h2 className="text-2xl font-black text-slate-900 font-display">Course Not Found</h2>
        <Link 
          href="/courses" 
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-3 rounded-2xl text-xs shadow-tactile-emerald transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Course Directory</span>
        </Link>
      </div>
    );
  }

  const categoryBadge = categoryBadges[course.category] || categoryBadges.JobReadiness;
  const headerImage = getCourseImage(course, 1200);
  const isEnrolled = !!enrollment;
  const progress = enrollment?.progress || 0;
  const firstUnfinishedLesson = course.lessons.find(l => !completedLessonIds.includes(l.id)) || course.lessons[0];
  const courseHours = Math.max(12, course.durationHours || 12);
  const providerName = (course.provider || '').replace(/PathFwd/gi, 'Job AI Technologies');

  // Exam unlock conditions
  const allLessonsDone = course.lessons.length > 0 && course.lessons.every(l => completedLessonIds.includes(l.id));
  const lessonsWithQuiz = course.lessons.filter(l => l.hasQuiz);
  const passedQuizzesCount = lessonsWithQuiz.filter(l => {
    const attempts = quizScores[l.id];
    return attempts && attempts.length > 0 && (attempts[0].passed || attempts[0].score >= 50);
  }).length;
  const allQuizzesDone = lessonsWithQuiz.length === 0 || passedQuizzesCount === lessonsWithQuiz.length;
  const isExamUnlocked = allLessonsDone && allQuizzesDone;

  const isEligible = hasCertificate || (eligibility?.isEligibleForCertificate ?? false);

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-2">
      
      {/* Back button */}
      <Link 
        href="/courses" 
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-emerald-700 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Courses</span>
      </Link>

      {/* Hero Card with Lively Image Background */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-100 bg-white shadow-[0_4px_25px_rgba(0,0,0,0.06)]">
        {/* Photographic Background Header */}
        <div className="relative h-60 sm:h-72 w-full overflow-hidden course-card-gradient-slow" style={{ background: getCourseGradient(course) }}>
          <Image
            src={headerImage}
            alt={course.title}
            fill
            onError={(event) => {
              event.currentTarget.src = getCourseFallback(course);
            }}
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-slate-900/20" />
          
          {/* Top Pill Badges */}
          <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 flex flex-wrap items-center justify-between gap-2.5 z-10">
            <div className="flex items-center gap-2 flex-wrap text-xs">
              <span className={`font-black px-3.5 py-1 rounded-full bg-white/95 backdrop-blur-md ${categoryBadge.text} shadow-sm border border-white/60 flex items-center gap-1.5`}>
                <span>{categoryBadge.icon}</span>
                <span>{course.category.replace(/([A-Z])/g, ' $1').trim()}</span>
              </span>
              <span className="bg-white/95 backdrop-blur-md text-slate-800 font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 border border-white/60">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                <span>Verified Certificate</span>
              </span>
              <span className="bg-slate-900/80 backdrop-blur-md text-white font-bold px-3 py-1 rounded-full shadow-sm border border-white/20">
                {course.level} Level
              </span>
            </div>
            <span className="text-xs font-bold text-white/90 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
              {providerName}
            </span>
          </div>

          {/* Bottom Title on Hero */}
          <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 z-10 space-y-2">
            <h1 className="text-2xl sm:text-4xl font-black text-white font-display tracking-tight leading-tight drop-shadow-md">
              {course.title}
            </h1>
            <p className="text-xs sm:text-sm font-medium text-slate-200 line-clamp-2 max-w-2xl leading-relaxed">
              {course.description}
            </p>
          </div>
        </div>

        {/* Hero Card Footer with Meta Stats & Tactile Enrollment Bar */}
        <div className="p-6 sm:p-8 space-y-6 bg-white">
          {/* Stats Row */}
          <div className="flex flex-wrap items-center gap-6 text-xs font-bold text-slate-700 pb-5 border-b border-slate-100">
            <span className="flex items-center gap-2 text-slate-800">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span>~{courseHours} Hours Track</span>
            </span>
            <span className="flex items-center gap-2 text-slate-800">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <span>{course.lessons.length} Modules &amp; Quizzes</span>
            </span>
            {course.finalExam && (
              <span className="flex items-center gap-2 text-indigo-700">
                <GraduationCap className="w-4 h-4 text-indigo-600" />
                <span>Accredited Final Exam</span>
              </span>
            )}
          </div>

          {/* Enrollment / Progress Action Banner */}
          <div className="p-5 bg-[#F8F9FA] rounded-2xl border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            {isEnrolled ? (
              <>
                <div className="space-y-1.5 text-center sm:text-left w-full sm:w-auto">
                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                    Overall Track Progress
                  </span>
                  <div className="flex items-center gap-3">
                    <div className="w-44 bg-slate-200/80 h-3 rounded-full overflow-hidden p-0.5">
                      <div 
                        className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-emerald-500 to-green-600"
                        style={{ width: `${progress}%` }} 
                      />
                    </div>
                    <span className="text-xs font-black text-slate-900">{progress}% Completed</span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {completedLessonIds.length}/{course.lessons.length} lessons • {passedQuizzesCount}/{lessonsWithQuiz.length} quizzes • {finalExamAttempt?.passed ? 'Exam passed' : 'Exam pending'}
                  </p>
                </div>

                <Link
                  href={`/courses/${course.slug}/lessons/${firstUnfinishedLesson.id}`}
                  className="w-full sm:w-auto px-6 py-3 rounded-2xl text-xs font-black text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-tactile-emerald flex items-center justify-center gap-2 active:translate-y-0.5"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>
                    {progress === 0 
                      ? 'Start First Module' 
                      : progress === 100 
                      ? 'Review Course Modules' 
                      : 'Continue Learning Track'}
                  </span>
                </Link>
              </>
            ) : (
              <>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm font-display">Ready to master this track?</h3>
                  <p className="text-xs text-slate-500">Enroll for free to track your progress &amp; earn your official certificate.</p>
                </div>
        {enrollmentError && (
          <p role="alert" className="mt-3 text-xs font-semibold text-rose-600">{enrollmentError}</p>
        )}
        <button
          type="button"
          onClick={handleEnroll}
                  disabled={enrolling}
                  className="w-full sm:w-auto px-6 py-3 rounded-2xl text-xs font-black text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-tactile-emerald flex items-center justify-center gap-2 active:translate-y-0.5 disabled:opacity-50"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>{enrolling ? 'Enrolling...' : 'Enroll Free & Start Track'}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Curriculum & Lessons List in Pure White Tactile Card Styling */}
      <div className="space-y-4">
        <h2 className="text-sm font-black text-slate-900 flex items-center gap-2 uppercase tracking-wider font-display">
          <BookOpen className="w-4 h-4 text-emerald-600" />
          <span>Curriculum Modules ({course.lessons.length} Lessons &amp; Quizzes)</span>
        </h2>

        <div className="space-y-3">
          {course.lessons.map((lesson, idx) => {
            const isCompleted = completedLessonIds.includes(lesson.id);
            const prevLessonCompleted = idx === 0 || completedLessonIds.includes(course.lessons[idx - 1].id);
            const isLocked = isEnrolled && !prevLessonCompleted && !isCompleted;
            const quizScore = quizScores[lesson.id]?.[0];
            const quizTaken = quizScore !== undefined;

            return (
              <div 
                key={lesson.id} 
                className={`rounded-2xl bg-white p-4 sm:p-5 border border-slate-100 shadow-[0_3px_15px_rgba(0,0,0,0.03)] transition-all duration-200 space-y-3 ${
                  isLocked ? 'opacity-60 bg-slate-50/50' : 'hover:shadow-md hover:border-emerald-200/50'
                }`}
              >
                {/* Lesson Row */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <Link
                    href={isLocked ? '#' : `/courses/${course.slug}/lessons/${lesson.id}`}
                    className={`flex items-center gap-3.5 flex-1 min-w-0 ${isLocked ? 'pointer-events-none' : ''}`}
                  >
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-xs shrink-0 shadow-sm transition-all ${
                      isCompleted 
                        ? 'bg-emerald-600 text-white shadow-tactile-emerald' 
                        : isLocked
                        ? 'bg-slate-100 text-slate-400'
                        : 'bg-slate-900 text-white'
                    }`}>
                      {isCompleted ? <CheckCircle2 className="w-5 h-5 text-white" /> : isLocked ? <Lock className="w-4 h-4" /> : idx + 1}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-extrabold text-sm sm:text-base truncate text-slate-900 font-display">
                        {lesson.title}
                      </h3>
                      <p className="text-[11px] font-semibold text-slate-500 flex items-center gap-1.5 mt-0.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {lesson.durationMinutes} mins
                        {isLocked && <span className="text-amber-700 font-bold ml-1">• Complete previous module to unlock</span>}
                      </p>
                    </div>
                  </Link>

                  <div className="flex items-center gap-2 shrink-0">
                    {!isLocked && (
                      <Link
                        href={`/courses/${course.slug}/lessons/${lesson.id}`}
                        className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1 shadow-sm ${
                          isCompleted
                            ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200/60'
                            : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-tactile-emerald'
                        }`}
                      >
                        <span>{isCompleted ? 'Review' : 'Start Module'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Lesson Quiz Pill Row */}
                {lesson.hasQuiz && (
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/80 border border-slate-100 text-xs font-semibold">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-7 h-7 rounded-xl flex items-center justify-center ${
                        quizTaken && (quizScore.passed || quizScore.score >= 50)
                          ? 'bg-emerald-100 text-emerald-700' 
                          : quizTaken 
                          ? 'bg-amber-100 text-amber-700' 
                          : 'bg-emerald-100/60 text-emerald-800'
                      }`}>
                        {quizTaken && (quizScore.passed || quizScore.score >= 50) ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : quizTaken ? (
                          <XCircle className="w-4 h-4" />
                        ) : (
                          <FileText className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <div>
                        <span className="font-black text-slate-900">Module Quiz #{idx + 1}</span>
                        {quizTaken && (
                          <span className={`ml-2 text-[11px] font-bold ${
                            quizScore.passed || quizScore.score >= 50 ? 'text-emerald-700' : 'text-amber-700'
                          }`}>
                            Score: {quizScore.score}% ({quizScore.passed || quizScore.score >= 50 ? '✓ Passed' : 'Below 50% — retake available'})
                          </span>
                        )}
                      </div>
                    </div>

                    {!isLocked && (
                      <Link
                        href={`/courses/${course.slug}/lessons/${lesson.id}/quiz`}
                        className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-extrabold transition-all shadow-tactile"
                      >
                        {quizTaken ? 'Retake Quiz' : 'Take Quiz'}
                      </Link>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ─── DEDICATED FINAL EXAM SECTION ──────────────────────── */}
        {course.finalExam && (
          <div className="space-y-3 pt-2">
            <h2 className="text-sm font-black text-slate-900 flex items-center gap-2 uppercase tracking-wider font-display">
              <GraduationCap className="w-4 h-4 text-emerald-600" />
              <span>Final Assessment &amp; Examination</span>
            </h2>

            <div className={`rounded-3xl p-6 border transition-all duration-300 space-y-4 ${
              !isExamUnlocked 
                ? 'bg-white border-slate-200 text-slate-600 shadow-sm'
                : 'bg-white border-emerald-200/80 shadow-[0_4px_25px_rgba(22,163,74,0.08)]'
            }`}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm shrink-0 shadow-sm ${
                    finalExamAttempt?.passed 
                      ? 'bg-emerald-600 text-white shadow-tactile-emerald'
                      : !isExamUnlocked
                      ? 'bg-slate-100 text-slate-400'
                      : 'bg-emerald-600 text-white shadow-tactile-emerald'
                  }`}>
                    {finalExamAttempt?.passed ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : !isExamUnlocked ? (
                      <Lock className="w-5 h-5" />
                    ) : (
                      <GraduationCap className="w-6 h-6" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-black text-base text-slate-900 font-display">
                        {course.finalExam.title}
                      </h3>
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                        {course.finalExam.questionCount || 20} Questions • {course.finalExam.durationMin} Mins • 50% to Pass
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {course.finalExam.description || 'Comprehensive proctored assessment required to earn your official certificate.'}
                    </p>

                    {finalExamAttempt && (
                      <div className="pt-1">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-black px-3 py-1 rounded-xl ${
                          finalExamAttempt.passed 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {finalExamAttempt.passed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                          Latest Attempt Score: {finalExamAttempt.score}% ({finalExamAttempt.passed ? 'Passed ✓' : 'Failed — retake to qualify'})
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="w-full sm:w-auto shrink-0">
                  {!isExamUnlocked ? (
                    <div className="text-left sm:text-right space-y-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 px-3.5 py-2 rounded-xl border border-amber-200">
                        <Lock className="w-3.5 h-3.5" />
                        Locked: Finish all modules first
                      </span>
                    </div>
                  ) : (
                    <Link
                      href={`/courses/${course.slug}/final-exam`}
                      className="w-full sm:w-auto px-6 py-3 rounded-2xl text-xs font-black bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-tactile-emerald flex items-center justify-center gap-2 active:translate-y-0.5"
                    >
                      <GraduationCap className="w-4 h-4" />
                      <span>
                        {finalExamAttempt ? (finalExamAttempt.passed ? 'Retake Exam' : 'Retake Exam Now') : 'Take Final Exam'}
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── FINAL ACCREDITED CERTIFICATE MILESTONE CARD ─────────── */}
        <div className={`p-6 sm:p-7 rounded-3xl border shadow-tactile transition-all duration-300 space-y-4 ${
          isEligible
            ? 'bg-slate-950 text-white border-amber-500/40'
            : 'bg-slate-900 text-white border-slate-800'
        }`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                isEligible
                  ? 'bg-amber-400 text-slate-950 shadow-md font-black'
                  : 'bg-slate-800 border border-slate-700 text-slate-400'
              }`}>
                <Award className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-black text-white font-display">
                    {isEligible ? '🎉 Verified Certificate Unlocked!' : 'Accredited Course Certificate'}
                  </h3>
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                    isEligible ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {isEligible ? 'Verified & Ready' : 'Criteria Locked'}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {isEligible 
                    ? 'Congratulations! You have met all requirements (Lessons + Quizzes + Final Exam + 50%+ Average).' 
                    : 'Requires completing all modules, passing all quizzes, passing the final exam, and maintaining a 50%+ score average.'}
                </p>
              </div>
            </div>

            <Link
              href={`/courses/${course.slug}/certificate`}
              className={`w-full sm:w-auto px-6 py-3 rounded-2xl font-black text-xs transition-all shadow-sm text-center ${
                isEligible
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-[0_4px_0_#b45309]'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
              }`}
            >
              {isEligible ? 'View & Download Certificate' : 'Check Requirements'}
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
