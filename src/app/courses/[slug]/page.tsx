'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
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
  lessons: Lesson[];
  finalExam?: FinalExamMeta | null;
}

const cardThemes: Record<string, {
  bgGradient: string;
  titleColor: string;
  descColor: string;
  pillBg: string;
  pillText: string;
  btnBg: string;
  btnHover: string;
  btnText: string;
  accentIcon: string;
}> = {
  JobReadiness: {
    bgGradient: 'bg-gradient-to-br from-[#eaf2ff] via-[#f0f6ff] to-[#e1edff]',
    titleColor: 'text-slate-900',
    descColor: 'text-slate-700',
    pillBg: 'bg-white/90 backdrop-blur-xs',
    pillText: 'text-blue-900 font-bold',
    btnBg: 'bg-blue-600',
    btnHover: 'hover:bg-blue-500',
    btnText: 'text-white',
    accentIcon: '💼',
  },
  CVAndInterview: {
    bgGradient: 'bg-gradient-to-br from-[#e6f4f1] via-[#edf7f5] to-[#dcf0eb]',
    titleColor: 'text-slate-900',
    descColor: 'text-teal-900/80',
    pillBg: 'bg-white/90 backdrop-blur-xs',
    pillText: 'text-teal-900 font-bold',
    btnBg: 'bg-teal-700',
    btnHover: 'hover:bg-teal-600',
    btnText: 'text-white',
    accentIcon: '📝',
  },
  DigitalSkills: {
    bgGradient: 'bg-gradient-to-br from-[#f4e8f7] via-[#f8eef6] to-[#fae6f5]',
    titleColor: 'text-slate-900',
    descColor: 'text-purple-900/80',
    pillBg: 'bg-white/90 backdrop-blur-xs',
    pillText: 'text-purple-900 font-bold',
    btnBg: 'bg-purple-600',
    btnHover: 'hover:bg-purple-500',
    btnText: 'text-white',
    accentIcon: '🎨',
  },
  AILiteracy: {
    bgGradient: 'bg-gradient-to-br from-[#fff4e8] via-[#fff8f0] to-[#ffeedc]',
    titleColor: 'text-slate-900',
    descColor: 'text-amber-900/80',
    pillBg: 'bg-white/90 backdrop-blur-xs',
    pillText: 'text-amber-900 font-bold',
    btnBg: 'bg-amber-600',
    btnHover: 'hover:bg-amber-500',
    btnText: 'text-white',
    accentIcon: '🤖',
  },
  DataAnalytics: {
    bgGradient: 'bg-gradient-to-br from-[#e6f7ff] via-[#edfaff] to-[#d6f2ff]',
    titleColor: 'text-slate-900',
    descColor: 'text-cyan-900/80',
    pillBg: 'bg-white/90 backdrop-blur-xs',
    pillText: 'text-cyan-900 font-bold',
    btnBg: 'bg-cyan-700',
    btnHover: 'hover:bg-cyan-600',
    btnText: 'text-white',
    accentIcon: '📊',
  },
  Cybersecurity: {
    bgGradient: 'bg-gradient-to-br from-[#ffeef2] via-[#fff5f7] to-[#ffdce4]',
    titleColor: 'text-slate-900',
    descColor: 'text-rose-900/80',
    pillBg: 'bg-white/90 backdrop-blur-xs',
    pillText: 'text-rose-900 font-bold',
    btnBg: 'bg-rose-600',
    btnHover: 'hover:bg-rose-500',
    btnText: 'text-white',
    accentIcon: '🔒',
  },
};

export default function CourseDetailPage({ params }: { params: { slug: string } }) {
  const router = useRouter();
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

  useEffect(() => {
    async function fetchCourse() {
      try {
        const res = await fetch(`/api/courses/${params.slug}`);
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
    if (!course) return;
    setEnrolling(true);
    
    try {
      const res = await fetch('/api/courses/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId: course.id })
      });
      if (res.ok) {
        const data = await res.json();
        setEnrollment(data.enrollment);
        setJustEnrolled(true);
        // Refresh course data
        const refreshRes = await fetch(`/api/courses/${params.slug}`);
        if (refreshRes.ok) {
          const refreshData = await refreshRes.json();
          setEnrollment(refreshData.enrollment);
          setCompletedLessonIds(refreshData.completedLessonIds || []);
        }
      } else {
        setEnrollment(null);
      }
    } catch (err) {
      setEnrollment(null);
      console.error('Enrollment error:', err);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 py-6">
        <div className="h-64 bg-slate-100 rounded-[28px] animate-pulse" />
        <div className="h-48 bg-slate-100 rounded-[28px] animate-pulse" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-4xl mx-auto py-12 text-center space-y-4">
        <h2 className="text-2xl font-extrabold text-gray-900">Course Not Found</h2>
        <Link href="/courses" className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold px-4 py-2.5 rounded-xl text-xs">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Course Directory</span>
        </Link>
      </div>
    );
  }

  const theme = cardThemes[course.category] || cardThemes.JobReadiness;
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
      <Link href="/courses" className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Courses</span>
      </Link>

      {/* Header Info Banner in Soft Pastel Styling */}
      <div className={`relative rounded-[28px] ${theme.bgGradient} p-6 sm:p-8 border border-white/80 shadow-md space-y-5 overflow-hidden`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap text-[11px]">
            <span className={`font-extrabold px-3 py-1 rounded-full ${theme.pillBg} ${theme.pillText} shadow-xs border border-white/80`}>
              {theme.accentIcon} {course.category.replace(/([A-Z])/g, ' $1').trim()}
            </span>
            <span className="bg-white/80 text-slate-800 font-bold px-3 py-1 rounded-full shadow-xs flex items-center gap-1 border border-white/80">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              Verified Certificate Track
            </span>
            <span className="bg-white/80 text-slate-700 font-bold px-2.5 py-1 rounded-full shadow-xs">
              {course.level} Level
            </span>
          </div>

          <span className="text-xs font-bold text-slate-700">{providerName}</span>
        </div>

        <div className="space-y-2 max-w-2xl">
          <h1 className={`text-2xl sm:text-4xl font-black ${theme.titleColor} tracking-tight leading-tight`}>
            {course.title}
          </h1>
          <p className={`text-xs sm:text-sm font-medium ${theme.descColor} leading-relaxed`}>
            {course.description}
          </p>
        </div>

        {/* Stats Row */}
        <div className="flex flex-wrap items-center gap-5 text-xs font-extrabold text-slate-800 pt-3 border-t border-white/60">
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-slate-600" />
            <span>~{courseHours} Hours Track</span>
          </span>
          <span className="flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-slate-600" />
            <span>{course.lessons.length} Modules &amp; Quizzes</span>
          </span>
          {course.finalExam && (
            <span className="flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-blue-600" />
              <span>Proctored Final Exam</span>
            </span>
          )}
        </div>

        {/* Enrollment / Progress CTA Box */}
        <div className="p-5 bg-white/90 backdrop-blur-xs rounded-2xl border border-white/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          {isEnrolled ? (
            <>
              <div className="space-y-1 text-center sm:text-left w-full sm:w-auto">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                  Overall Course Progress (Lessons + Quizzes + Exam)
                </span>
                <div className="flex items-center gap-3">
                  <div className="w-40 bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        progress === 100 ? 'bg-emerald-600' : 'bg-slate-900'
                      }`} 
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
                className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-extrabold shadow-sm transition flex items-center justify-center gap-2 ${theme.btnBg} ${theme.btnHover} ${theme.btnText}`}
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
                <h3 className="font-extrabold text-slate-900 text-sm">Ready to master this track?</h3>
                <p className="text-xs text-slate-500">Enroll for free to track your progress &amp; earn your certificate.</p>
              </div>
              <button
                onClick={handleEnroll}
                disabled={enrolling}
                className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-extrabold shadow-sm transition flex items-center justify-center gap-2 ${theme.btnBg} ${theme.btnHover} ${theme.btnText}`}
              >
                <Play className="w-4 h-4" />
                <span>{enrolling ? 'Enrolling...' : 'Enroll Free & Start Track'}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Curriculum & Lessons List in Soft Pastel Card Styling */}
      <div className="space-y-4">
        <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
          <BookOpen className="w-4 h-4 text-blue-600" />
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
                className={`rounded-2xl ${theme.bgGradient} p-4 sm:p-5 border border-white/80 shadow-xs transition space-y-3 ${
                  isLocked ? 'opacity-60' : 'hover:shadow-md'
                }`}
              >
                {/* Lesson Row */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <Link
                    href={isLocked ? '#' : `/courses/${course.slug}/lessons/${lesson.id}`}
                    className={`flex items-center gap-3.5 flex-1 min-w-0 ${isLocked ? 'pointer-events-none' : ''}`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs shrink-0 shadow-xs ${
                      isCompleted 
                        ? 'bg-emerald-600 text-white' 
                        : isLocked
                        ? 'bg-slate-200 text-slate-500'
                        : 'bg-slate-900 text-white'
                    }`}>
                      {isCompleted ? <CheckCircle2 className="w-5 h-5 text-white" /> : isLocked ? <Lock className="w-4 h-4" /> : idx + 1}
                    </div>

                    <div className="min-w-0">
                      <h3 className={`font-extrabold text-sm sm:text-base truncate ${theme.titleColor}`}>
                        {lesson.title}
                      </h3>
                      <p className="text-[11px] font-semibold text-slate-600 flex items-center gap-1.5 mt-0.5">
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
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1 shadow-xs ${
                          isCompleted
                            ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                            : 'bg-white text-slate-900 hover:bg-slate-100 border border-white'
                        }`}
                      >
                        <span>{isCompleted ? 'Review Module' : 'Start Module'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Lesson Quiz Pill Row */}
                {lesson.hasQuiz && (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/80 border border-white/90 text-xs font-semibold">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                        quizTaken && (quizScore.passed || quizScore.score >= 50)
                          ? 'bg-emerald-100 text-emerald-700' 
                          : quizTaken 
                          ? 'bg-amber-100 text-amber-700' 
                          : 'bg-blue-100 text-blue-700'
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
                        <span className="font-extrabold text-slate-900">Module Quiz #{idx + 1}</span>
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
                        className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-extrabold transition shadow-xs"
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
            <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
              <GraduationCap className="w-4 h-4 text-indigo-600" />
              <span>Final Assessment &amp; Examination</span>
            </h2>

            <div className={`rounded-2xl p-5 sm:p-6 border transition space-y-4 ${
              !isExamUnlocked 
                ? 'bg-slate-50 border-slate-200 text-slate-600'
                : 'bg-gradient-to-br from-indigo-50 via-blue-50 to-indigo-100/60 border-indigo-200 shadow-sm'
            }`}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-sm shrink-0 shadow-xs ${
                    finalExamAttempt?.passed 
                      ? 'bg-emerald-600 text-white'
                      : !isExamUnlocked
                      ? 'bg-slate-200 text-slate-500'
                      : 'bg-indigo-600 text-white'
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
                      <h3 className="font-extrabold text-base text-slate-900">
                        {course.finalExam.title}
                      </h3>
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-md bg-indigo-100 text-indigo-800">
                        {course.finalExam.questionCount || 20} Questions • {course.finalExam.durationMin} Mins • 50% to Pass
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {course.finalExam.description || 'Comprehensive proctored assessment required to earn your official certificate.'}
                    </p>

                    {finalExamAttempt && (
                      <div className="pt-1">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-extrabold px-2.5 py-1 rounded-lg ${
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
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200">
                        <Lock className="w-3.5 h-3.5" />
                        Locked: Finish all modules &amp; quizzes first
                      </span>
                    </div>
                  ) : (
                    <Link
                      href={`/courses/${course.slug}/final-exam`}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-extrabold bg-indigo-600 hover:bg-indigo-500 text-white transition shadow-sm flex items-center justify-center gap-2"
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
        <div className={`p-6 rounded-[28px] border shadow-md space-y-4 transition ${
          isEligible
            ? 'bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border-amber-500/40'
            : 'bg-slate-900 text-white border-slate-800'
        }`}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                isEligible
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'bg-slate-800 border border-slate-700 text-slate-400'
              }`}>
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-black text-white">
                    {isEligible ? '🎉 Accredited Certificate Unlocked!' : 'Accredited Course Certificate'}
                  </h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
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
              className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-extrabold text-xs transition shadow-sm text-center ${
                isEligible
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-black'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
              }`}
            >
              {isEligible ? 'View & Download Certificate' : 'Check Requirements Checklist'}
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
