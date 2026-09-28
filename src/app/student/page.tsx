'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';
import { getCourseFallback, getCourseImage, getCourseGradient } from '@/lib/course-images';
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
  imageUrl?: string | null;
  enrolled?: boolean;
  progress?: number;
  _count?: { lessons: number };
}

const cardThemes: Record<string, {
  image: string;
  categoryName: string;
  badgeBg: string;
  badgeText: string;
  accentIcon: string;
  accentColor: string;
  rating: string;
}> = {
  JobReadiness: {
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    categoryName: 'Job Readiness',
    badgeBg: 'bg-emerald-50 border border-emerald-200',
    badgeText: 'text-emerald-800',
    accentIcon: '💼',
    accentColor: '#16a34a',
    rating: '4.9',
  },
  CVAndInterview: {
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    categoryName: 'CV & Interview',
    badgeBg: 'bg-teal-50 border border-teal-200',
    badgeText: 'text-teal-800',
    accentIcon: '📝',
    accentColor: '#0d9488',
    rating: '4.8',
  },
  DigitalSkills: {
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    categoryName: 'Digital Skills',
    badgeBg: 'bg-purple-50 border border-purple-200',
    badgeText: 'text-purple-800',
    accentIcon: '💻',
    accentColor: '#8b5cf6',
    rating: '4.9',
  },
  AILiteracy: {
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80',
    categoryName: 'AI Literacy',
    badgeBg: 'bg-amber-50 border border-amber-200',
    badgeText: 'text-amber-800',
    accentIcon: '🤖',
    accentColor: '#f59e0b',
    rating: '5.0',
  },
  DataAnalytics: {
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    categoryName: 'Data Analytics',
    badgeBg: 'bg-sky-50 border border-sky-200',
    badgeText: 'text-sky-800',
    accentIcon: '📊',
    accentColor: '#0284c7',
    rating: '4.8',
  },
  Cybersecurity: {
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    categoryName: 'Cybersecurity',
    badgeBg: 'bg-rose-50 border border-rose-200',
    badgeText: 'text-rose-800',
    accentIcon: '🔒',
    accentColor: '#f43f5e',
    rating: '4.9',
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
    <>
      <div className={`space-y-7 max-w-6xl mx-auto py-2 ${showCvModal ? 'print:hidden' : ''}`}>
        <OnboardingWidget />

      {/* Hero Header - Dribbble/Duolingo High-End Porcelain Aesthetic */}
      <div className="relative overflow-hidden rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_4px_24px_rgba(0,0,0,0.03)] bg-white dark:bg-slate-900">
        {/* Animated gradient background */}
        <div className="absolute inset-0 hero-gradient-animated bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-slate-900 dark:via-slate-900/90 dark:to-emerald-950/60" />
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-emerald-100/40 dark:bg-emerald-500/10 blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-emerald-50/60 dark:bg-teal-500/10 blur-3xl translate-y-1/3 -translate-x-1/4" />
        <div className="relative p-6 sm:p-8 space-y-4 z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Active Learning Journey
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-black tracking-tight text-slate-900 dark:text-white">
              Welcome back, {user?.firstName || 'Learner'} 👋
            </h1>
            <p className="text-slate-500 dark:text-slate-300 text-xs sm:text-sm mt-1 font-medium max-w-xl">
              {enrolled.length > 0
                ? `You have ${inProgress.length} track${inProgress.length !== 1 ? 's' : ''} in progress. Continue where you left off!`
                : 'Explore certified learning tracks and AI-powered career tools to fast-track your employment.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/coach"
              className="bg-energy-500 hover:bg-energy-600 text-white font-display font-bold px-4 sm:px-5 py-2.5 rounded-2xl transition text-xs sm:text-sm flex items-center gap-2 shadow-tactile-energy active:translate-y-0.5"
            >
              <Bot className="w-4 h-4" />
              <span>AI Suggestions</span>
            </Link>
            <Link
              href="/courses"
              className="bg-slate-900 hover:bg-slate-800 text-white font-display font-bold px-4 sm:px-5 py-2.5 rounded-2xl transition text-xs sm:text-sm flex items-center gap-2 shadow-tactile active:translate-y-0.5 dark:bg-slate-800 dark:hover:bg-slate-700 dark:border dark:border-slate-700"
            >
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>Explore Tracks</span>
            </Link>
          </div>
        </div>
        </div>
      </div>

      {/* Name Completion Prompt - shows when user has no first name */}
      {!user?.firstName && (
        <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 flex items-center justify-between flex-wrap gap-4 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-white flex items-center justify-center shrink-0 shadow-sm">
              <span className="text-lg font-black">!</span>
            </div>
            <div>
              <p className="text-xs font-black text-amber-900 font-display">Complete your profile to earn certificates</p>
              <p className="text-[11px] text-amber-700 font-medium">Add your first and last name so it appears on your certificates and credentials.</p>
            </div>
          </div>
          <Link
            href="/settings?highlight=name"
            className="px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-white text-xs font-black shadow-sm transition-all active:translate-y-0.5"
          >
            Add Your Name
          </Link>
        </div>
      )}

      {/* Quick Stats Grid - Tactile Cards with Saturated Brand Accents */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {[
          { label: 'Enrolled Tracks', value: enrolled.length, icon: BookOpen, iconBg: 'bg-emerald-50 text-emerald-600 border border-emerald-200' },
          { label: 'In Progress', value: inProgress.length, icon: PlayCircle, iconBg: 'bg-sky-50 text-sky-600 border border-sky-200' },
          { label: 'Completed', value: completed.length, icon: CheckCircle2, iconBg: 'bg-amber-50 text-amber-600 border border-amber-200' },
          { label: 'Certifications', value: completed.length, icon: Award, iconBg: 'bg-purple-50 text-purple-600 border border-purple-200' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 sm:p-5 rounded-[1.5rem] border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md transition-all flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{stat.label}</p>
              <p className="text-2xl sm:text-3xl font-display font-black text-slate-900 mt-0.5">{stat.value}</p>
            </div>
            <div className={`w-11 h-11 rounded-2xl ${stat.iconBg} flex items-center justify-center shadow-xs shrink-0`}>
              <stat.icon className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>

      {/* Active CV Quick Card */}
      {savedCv && savedCv.personal && (
        <div className="bg-white rounded-[1.75rem] p-5 sm:p-6 border border-slate-100 shadow-[0_2px_16px_rgba(0,0,0,0.03)]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 text-emerald-600 shadow-xs">
                <FileText className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                    Active Resume
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-display font-bold text-slate-900 truncate mt-1">
                  {savedCv.personal.name || 'Your Resume'} — <span className="text-slate-500 font-medium">{savedCv.personal.targetRole || 'Professional Profile'}</span>
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                onClick={() => setShowCvModal(true)}
                className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-500 text-white font-display font-bold px-4 py-2.5 rounded-xl transition text-xs flex items-center justify-center gap-1.5 shadow-tactile-emerald"
              >
                <Eye className="w-4 h-4" />
                <span>1-Click CV Preview</span>
              </button>
              <Link
                href="/student/cv"
                className="flex-1 sm:flex-none bg-slate-50 hover:bg-slate-100 text-slate-700 font-display font-bold px-4 py-2.5 rounded-xl border border-slate-200 transition text-xs flex items-center justify-center gap-1"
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
        <h2 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
          <span>Core Learning & Tools</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { href: '/courses', icon: BookOpen, title: 'Browse Tracks', desc: 'Verified certificate tracks', iconColor: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
            { href: '/student/cv', icon: FileText, title: 'Live CV Builder', desc: 'Real-time preview & ATS', iconColor: 'text-teal-600 bg-teal-50 border-teal-200' },
            { href: '/coach?mode=interview', icon: Mic, title: 'Interview Prep', desc: 'STAR mock practice', iconColor: 'text-purple-600 bg-purple-50 border-purple-200' },
            { href: '/jobs', icon: Briefcase, title: 'Job Board', desc: 'Verified opportunities', iconColor: 'text-amber-600 bg-amber-50 border-amber-200' },
          ].map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="bg-white p-4 rounded-2xl border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-slate-200 transition group flex items-center gap-3.5 min-h-[76px]"
            >
              <div className={`w-11 h-11 rounded-2xl ${action.iconColor} border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs`}>
                <action.icon className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display font-bold group-hover:text-emerald-600 transition text-sm text-slate-900 truncate">{action.title}</h3>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">{action.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Continue Learning with Modern Photographic Card Design */}
      {inProgress.length > 0 && (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-display font-extrabold text-slate-900 flex items-center gap-2">
              <PlayCircle className="w-5 h-5 text-emerald-600" />
              Continue Learning
            </h2>
            <Link href="/courses" className="text-xs font-display font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inProgress.map(course => {
              const theme = cardThemes[course.category] || cardThemes.JobReadiness;
              const courseImage = getCourseImage(course);
              return (
                <Link 
                  key={course.id} 
                  href={`/courses/${course.slug}`} 
                  className="group bg-white rounded-[1.75rem] p-4 sm:p-5 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all flex flex-col justify-between"
                >
                  {/* Photographic Header Container with Overlay */}
                  <div className="relative h-40 w-full rounded-2xl overflow-hidden mb-3.5 course-card-gradient" style={{ background: getCourseGradient(course) }}>
                    <img
                      src={courseImage}
                      alt={course.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 z-[1]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    {/* Top Badges Floating Row */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-md bg-white/90 text-slate-900 shadow-xs`}>
                        {theme.categoryName}
                      </span>
                      <span className="text-[10px] font-black px-2.5 py-1 rounded-full backdrop-blur-md bg-black/50 text-white flex items-center gap-1">
                        ★ {theme.rating}
                      </span>
                    </div>

                    {/* Circular Action Disc */}
                    <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-md group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display font-extrabold text-slate-900 group-hover:text-emerald-600 transition truncate text-base">
                      {course.title}
                    </h3>
                    
                    {/* Modern Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-500">Course Progress</span>
                        <span className="text-emerald-600">{course.progress}%</span>
                      </div>
                      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-500 transition-all duration-500"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Recommended Courses with Photographic Dribbble Cards */}
      {recommended.length > 0 && (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-display font-extrabold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              Featured Learning Tracks
            </h2>
            <Link href="/courses" className="text-xs font-display font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
              Browse all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {recommended.map(course => {
              const theme = cardThemes[course.category] || cardThemes.JobReadiness;
              const courseImage = getCourseImage(course);
              const courseHours = Math.max(12, course.durationHours || 12);
              return (
                <Link 
                  key={course.id} 
                  href={`/courses/${course.slug}`} 
                  className="group bg-white rounded-[1.75rem] p-4 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header Image with Badges */}
                    <div className="relative h-36 w-full rounded-2xl overflow-hidden mb-3 course-card-gradient" style={{ background: getCourseGradient(course) }}>
                      <img
                        src={courseImage}
                        alt={course.title}
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = getCourseFallback(course);
                        }}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 z-[1]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      
                      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-white/95 text-slate-900 backdrop-blur-xs shadow-xs">
                          {theme.categoryName}
                        </span>
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-black/60 text-white backdrop-blur-xs">
                          ★ {theme.rating}
                        </span>
                      </div>

                      <div className="absolute bottom-2.5 left-2.5">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-black/60 text-white backdrop-blur-xs flex items-center gap-1">
                          <Clock className="w-3 h-3 text-emerald-400" />
                          {courseHours}h
                        </span>
                      </div>

                      <div className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-md group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    <h3 className="font-display font-extrabold text-slate-900 group-hover:text-emerald-600 transition truncate text-sm">
                      {course.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 pt-3 border-t border-slate-100 mt-3">
                    <span className="capitalize">{course.level || 'Beginner'} Level</span>
                    <span className="text-emerald-600 font-display font-bold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                      Enroll Track <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
      </div>

      {/* 1-CLICK CV QUICK PREVIEW MODAL (Uses shared CVDocumentView & Print Support) */}
      {showCvModal && savedCv && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 print:p-0 print:static print:block print:inset-auto print:z-auto print:w-full">
          <div 
            className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm animate-fade-in print:hidden"
            onClick={() => setShowCvModal(false)}
          />
          <div className="relative z-10 bg-white rounded-3xl shadow-2xl border border-gray-200 w-full max-w-full sm:max-w-3xl max-h-[92vh] flex flex-col overflow-hidden animate-slide-up print:shadow-none print:border-none print:max-w-none print:max-h-none print:overflow-visible print:static print:block print:w-full print:bg-white">
            {/* Modal Header (Hidden on print) */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-slate-50 print:hidden">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 truncate">
                    {savedCv.personal?.name || 'Active CV Preview'}
                  </h3>
                  <p className="text-[11px] text-gray-500 truncate">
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
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-100 print:bg-white print:p-0 print:overflow-visible print:block print:w-full">
              <CVDocumentView cv={savedCv} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
