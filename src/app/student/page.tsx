'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';
import { 
  BookOpen, 
  Bot, 
  Briefcase, 
  Award, 
  ArrowRight, 
  CheckCircle2, 
  PlayCircle, 
  Clock, 
  TrendingUp, 
  FileText, 
  Mic,
  Eye,
  X,
  Printer,
  ChevronRight,
  Heart
} from 'lucide-react';
import { DashboardSkeleton } from '@/components/Skeleton';
import OnboardingWidget from '@/components/OnboardingWidget';
import CVDocumentView from '@/components/CVDocumentView';

interface Course {
  id: string;
  slug: string;
  title: string;
  category: string;
  provider: string;
  durationHours: number;
  level?: string;
  enrolled?: boolean;
  progress?: number;
  _count?: { lessons: number };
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

export default function StudentDashboard() {
  const { user } = useUser();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [savedCv, setSavedCv] = useState<any>(null);
  const [showCvModal, setShowCvModal] = useState(false);

  useEffect(() => {
    fetch('/api/courses')
      .then(r => r.json())
      .then(d => {
        setCourses(d.courses || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    // Load CV from local storage
    try {
      const raw = localStorage.getItem('jobai_cv') || localStorage.getItem('pathfwd_cv');
      if (raw) {
        setSavedCv(JSON.parse(raw));
      }
    } catch (e) {
      console.warn('Could not parse saved CV:', e);
    }
  }, []);

  const enrolled = courses.filter(c => c.enrolled);
  const inProgress = enrolled.filter(c => (c.progress || 0) > 0 && (c.progress || 0) < 100);
  const completed = enrolled.filter(c => (c.progress || 0) === 100);
  const recommended = courses.filter(c => !c.enrolled).slice(0, 3);

  if (loading) {
    return <DashboardSkeleton />;
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto py-2">
      <OnboardingWidget />

      {/* Soft Pastel Hero Header */}
      <div className="bg-gradient-to-br from-[#eaf2ff] via-[#f0f6ff] to-[#e1edff] p-6 sm:p-8 rounded-[28px] shadow-xs border border-blue-200/60 space-y-3 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
              Welcome, {user?.firstName || 'Learner'} 👋
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 font-medium">
              Your career growth portal. {enrolled.length > 0 ? `You have ${inProgress.length} course${inProgress.length !== 1 ? 's' : ''} in progress.` : 'Explore verified courses & AI career tools.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/courses"
              className="bg-blue-600 hover:bg-blue-500 text-white font-extrabold px-4 py-2.5 rounded-2xl transition text-xs flex items-center gap-1.5 shadow-sm"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Explore Tracks</span>
            </Link>
            <Link
              href="/coach"
              className="bg-white hover:bg-slate-50 text-slate-800 font-extrabold px-4 py-2.5 rounded-2xl border border-slate-200 transition text-xs flex items-center gap-1.5 shadow-xs"
            >
              <Bot className="w-3.5 h-3.5 text-blue-600" />
              <span>AI Coach</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid with Soft Pastel Styling */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Enrolled', value: enrolled.length, icon: BookOpen, color: 'text-blue-900 bg-[#eaf2ff] border-blue-200' },
          { label: 'In Progress', value: inProgress.length, icon: PlayCircle, color: 'text-amber-900 bg-[#fff4e8] border-amber-200' },
          { label: 'Completed', value: completed.length, icon: CheckCircle2, color: 'text-teal-900 bg-[#e6f4f1] border-teal-200' },
          { label: 'Certificates', value: completed.length, icon: Award, color: 'text-purple-900 bg-[#f4e8f7] border-purple-200' },
        ].map((stat, i) => (
          <div key={i} className={`p-4 rounded-2xl border shadow-xs ${stat.color} flex items-center justify-between`}>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wider opacity-75">{stat.label}</p>
              <p className="text-2xl font-black mt-0.5">{stat.value}</p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-white/80 flex items-center justify-center shadow-xs">
              <stat.icon className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>

      {/* Active CV Quick Card - Soft Pastel */}
      {savedCv && savedCv.personal && (
        <div className="bg-gradient-to-r from-[#f4e8f7] via-[#f0eff8] to-[#eaf2ff] rounded-[28px] p-5 sm:p-6 border border-purple-200/60 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-white/80 border border-purple-200/60 flex items-center justify-center shrink-0 shadow-xs">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase tracking-wider">
                    Active Resume
                  </span>
                </div>
                <h3 className="text-sm font-extrabold text-slate-900 truncate mt-1">
                  {savedCv.personal.name || 'Your Resume'} — <span className="text-purple-700 font-normal">{savedCv.personal.targetRole || 'Professional'}</span>
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                onClick={() => setShowCvModal(true)}
                className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-500 text-white font-extrabold px-4 py-2.5 rounded-2xl transition text-xs flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Eye className="w-4 h-4" />
                <span>1-Click CV Preview</span>
              </button>
              <Link
                href="/student/cv"
                className="flex-1 sm:flex-none bg-white hover:bg-slate-50 text-slate-800 font-extrabold px-4 py-2.5 rounded-2xl border border-slate-200 transition text-xs flex items-center justify-center gap-1 shadow-xs"
              >
                <span>Edit</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Career Modules Grid */}
      <div className="space-y-3">
        <h2 className="text-xs font-black text-gray-900 uppercase tracking-widest">Career Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { href: '/courses', icon: BookOpen, title: 'Browse Tracks', desc: 'Verified certificate tracks', theme: 'bg-[#eaf2ff] border-blue-200 text-blue-900' },
            { href: '/student/cv', icon: FileText, title: 'Live CV Builder', desc: 'Real-time preview & ATS', theme: 'bg-[#e6f4f1] border-teal-200 text-teal-900' },
            { href: '/coach?mode=interview', icon: Mic, title: 'Interview Prep', desc: 'STAR mock practice', theme: 'bg-[#f4e8f7] border-purple-200 text-purple-900' },
            { href: '/jobs', icon: Briefcase, title: 'Job Board', desc: 'Verified opportunities', theme: 'bg-[#fff4e8] border-amber-200 text-amber-900' },
          ].map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className={`p-4 rounded-2xl border ${action.theme} shadow-xs hover:shadow-md transition group flex items-center gap-3.5 min-h-[76px]`}
            >
              <div className="w-10 h-10 rounded-xl bg-white/80 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs">
                <action.icon className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-extrabold group-hover:text-blue-600 transition text-xs sm:text-sm truncate">{action.title}</h3>
                <p className="text-[11px] opacity-80 truncate mt-0.5">{action.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Continue Learning with Pastel Card Design */}
      {inProgress.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
              <PlayCircle className="w-4 h-4 text-blue-600" />
              Continue Learning
            </h2>
            <Link href="/courses" className="text-xs font-extrabold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inProgress.map(course => {
              const theme = cardThemes[course.category] || cardThemes.JobReadiness;
              const courseHours = Math.max(12, course.durationHours || 12);
              return (
                <Link 
                  key={course.id} 
                  href={`/courses/${course.slug}`} 
                  className={`group rounded-2xl ${theme.bgGradient} p-5 space-y-3 border border-white/80 shadow-xs hover:shadow-md transition`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md ${theme.pillBg} ${theme.pillText}`}>
                      {course.category.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className="text-xs font-black text-slate-800">{course.progress}%</span>
                  </div>
                  <h3 className={`font-extrabold ${theme.titleColor} group-hover:text-blue-600 transition truncate text-sm`}>{course.title}</h3>
                  <div className="h-2 bg-white/80 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-slate-900 transition-all duration-500" style={{ width: `${course.progress}%` }} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Recommended Courses with Pastel Card Design */}
      {recommended.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              Recommended Tracks
            </h2>
            <Link href="/courses" className="text-xs font-extrabold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              Browse all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommended.map(course => {
              const theme = cardThemes[course.category] || cardThemes.JobReadiness;
              const courseHours = Math.max(12, course.durationHours || 12);
              return (
                <Link 
                  key={course.id} 
                  href={`/courses/${course.slug}`} 
                  className={`group rounded-2xl ${theme.bgGradient} p-5 space-y-3 border border-white/80 shadow-xs hover:shadow-md transition flex flex-col justify-between`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xl">{theme.accentIcon}</span>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${theme.pillBg} ${theme.pillText}`}>
                        {courseHours}h 00m
                      </span>
                    </div>
                    <h3 className={`font-extrabold ${theme.titleColor} group-hover:text-blue-600 transition truncate text-xs`}>{course.title}</h3>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 pt-2 border-t border-white/60">
                    <span>{course.level || 'Beginner'}</span>
                    <span className="text-blue-600 font-extrabold flex items-center gap-0.5">
                      Start <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* 1-CLICK CV QUICK PREVIEW MODAL (Uses shared CVDocumentView & Print Support) */}
      {showCvModal && savedCv && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 print:p-0 print:static">
          <div 
            className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm animate-fade-in print:hidden"
            onClick={() => setShowCvModal(false)}
          />
          <div className="relative z-10 bg-white rounded-3xl shadow-2xl border border-gray-200 w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden animate-slide-up print:shadow-none print:border-none print:max-w-none print:max-h-none">
            {/* Modal Header (Hidden on print) */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-slate-50 print:hidden">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    {savedCv.personal?.name || 'Active CV Preview'}
                  </h3>
                  <p className="text-[11px] text-gray-500">
                    {savedCv.personal?.targetRole || 'Saved Resume'} • Verified Job AI Format
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  onClick={() => setShowCvModal(false)}
                  className="p-1.5 rounded-lg bg-gray-200/80 hover:bg-gray-300 text-gray-700 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Document Content Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-100 print:bg-white print:p-0">
              <CVDocumentView cv={savedCv} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
