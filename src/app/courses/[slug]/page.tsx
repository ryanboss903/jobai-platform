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
  ShieldCheck
} from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  order: number;
  durationMinutes: number;
  hasQuiz?: boolean;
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
        await new Promise(r => setTimeout(r, 500));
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
              Verified Certificate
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
        </div>

        {/* Enrollment / Progress CTA Box */}
        <div className="p-5 bg-white/90 backdrop-blur-xs rounded-2xl border border-white/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          {isEnrolled ? (
            <>
              <div className="space-y-1 text-center sm:text-left w-full sm:w-auto">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">Track Progress</span>
                <div className="flex items-center gap-3">
                  <div className="w-36 bg-slate-100 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-slate-900 h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
                  </div>
                  <span className="text-xs font-black text-slate-900">{progress}% Completed</span>
                </div>
              </div>

              <Link
                href={`/courses/${course.slug}/lessons/${firstUnfinishedLesson.id}`}
                className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-extrabold shadow-sm transition flex items-center justify-center gap-2 ${theme.btnBg} ${theme.btnHover} ${theme.btnText}`}
                onClick={(e) => {
                  if (justEnrolled) {
                    e.preventDefault();
                    setJustEnrolled(false);
                    fetch(`/api/courses/${course.slug}`).then(r => r.json()).then(() => {
                      window.location.href = `/courses/${course.slug}/lessons/${firstUnfinishedLesson.id}`;
                    });
                  }
                }}
              >
                <PlayCircle className="w-4 h-4" />
                <span>{justEnrolled ? 'Enrolled! Loading...' : progress === 0 ? 'Start First Lesson' : progress === 100 ? 'Review Lessons' : 'Continue Track'}</span>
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
                        <span>{isCompleted ? 'Review' : 'Start Module'}</span>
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
                        quizTaken && quizScore.passed 
                          ? 'bg-emerald-100 text-emerald-700' 
                          : quizTaken 
                          ? 'bg-amber-100 text-amber-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {quizTaken && quizScore.passed ? (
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
                            quizScore.passed ? 'text-emerald-700' : 'text-amber-700'
                          }`}>
                            Score: {quizScore.score}% ({quizScore.passed ? '✓ Passed' : 'Retry available'})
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

        {/* Final Exam & Verified Certificate Milestone Box */}
        <div className="bg-gradient-to-r from-slate-900 to-indigo-950 p-6 rounded-[28px] text-white border border-slate-800 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-white">Final Exam &amp; Accredited Certificate</h3>
                <p className="text-xs text-slate-400">Silicon Village Tech Hub &amp; Job AI Technologies Credential</p>
              </div>
            </div>

            <Link
              href={`/courses/${course.slug}/certificate`}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition shadow-sm"
            >
              View Certificate
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
