'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  BookOpen, 
  Search, 
  Clock, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  PlayCircle, 
  Bot,
  Heart,
  Sparkles,
  Layers,
  Zap
} from 'lucide-react';

interface Course {
  id: string;
  slug: string;
  title: string;
  category: string;
  provider: string;
  durationHours: number;
  description: string;
  level: string;
  certificateType: string;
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
  illustrationBg: string;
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
    illustrationBg: 'from-blue-400/20 to-indigo-500/20',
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
    illustrationBg: 'from-teal-400/20 to-emerald-500/20',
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
    illustrationBg: 'from-purple-400/20 to-pink-500/20',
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
    illustrationBg: 'from-amber-400/20 to-orange-500/20',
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
    illustrationBg: 'from-cyan-400/20 to-blue-500/20',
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
    illustrationBg: 'from-rose-400/20 to-pink-500/20',
    accentIcon: '🔒',
  },
};

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [likedCourses, setLikedCourses] = useState<Record<string, boolean>>({});

  useEffect(() => {
    async function loadCourses() {
      try {
        const res = await fetch('/api/courses');
        if (res.ok) {
          const data = await res.json();
          setCourses(data.courses || []);
        }
      } catch (err) {
        console.error('Failed to load courses:', err);
      } finally {
        setLoading(false);
      }
    }
    loadCourses();
  }, []);

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLikedCourses(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Dynamically extract categories from fetched courses
  const dynamicCategories = [
    { id: 'ALL', label: 'All Courses' },
    ...Array.from(new Set(courses.map(c => c.category))).map(cat => ({
      id: cat,
      label: cat.replace(/([A-Z])/g, ' $1').trim()
    }))
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesCategory = selectedCategory === 'ALL' || course.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || 
      course.title.toLowerCase().includes(q) ||
      course.description.toLowerCase().includes(q) ||
      course.category.toLowerCase().includes(q) ||
      course.level.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto py-2">
      
      {/* Soft Pastel Header */}
      <div className="bg-gradient-to-br from-[#e6f4f1] via-[#edf7f5] to-[#e0f0eb] p-6 sm:p-8 rounded-3xl shadow-xs border border-teal-200/60 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Courses &amp; Certifications
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 font-medium">
              Verified skills tracks certified by Silicon Village Tech Hub &amp; Job AI.
            </p>
          </div>
          <Link
            href="/coach"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-sm shrink-0"
          >
            <Bot className="w-4 h-4" />
            <span>AI Recommendations</span>
          </Link>
        </div>
      </div>

      {/* Search & Dynamic Category Filter Bar */}
      <div className="space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-white border border-gray-200 text-xs text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition outline-none"
            />
          </div>

          {/* Dynamic Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 scrollbar-none">
            {dynamicCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Beautiful Soft-Gradient Pastel Course Cards Grid (Matching Sample Image 2) */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="bg-slate-100 p-8 rounded-[28px] h-64 animate-pulse space-y-4" />
          ))}
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-gray-200 text-center space-y-3">
          <BookOpen className="w-10 h-10 text-gray-400 mx-auto" />
          <h3 className="text-base font-bold text-gray-900">No courses match your filter</h3>
          <p className="text-xs text-gray-500">Try selecting a different category or search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCourses.map((course) => {
            const isEnrolled = course.enrolled;
            const progress = course.progress || 0;
            const isCompleted = progress === 100;
            const theme = cardThemes[course.category] || cardThemes.JobReadiness;
            const courseHours = Math.max(12, course.durationHours || 12);
            const isLiked = !!likedCourses[course.id];

            return (
              <div
                key={course.id}
                className={`relative rounded-[28px] ${theme.bgGradient} p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden border border-white/60 group`}
              >
                {/* 3D Background Decorative Geometric Shapes (Matching sample image style) */}
                <div className={`absolute -right-6 -bottom-6 w-44 h-44 rounded-full bg-gradient-to-tr ${theme.illustrationBg} blur-xl pointer-events-none group-hover:scale-110 transition-transform duration-500`} />

                {/* Top Header Pill Row (Time Pill + Bookmark Heart) */}
                <div className="flex items-center justify-between z-10">
                  <div className={`px-3.5 py-1.5 rounded-full ${theme.pillBg} ${theme.pillText} text-xs shadow-xs flex items-center gap-1.5 border border-white/80`}>
                    <Clock className="w-3.5 h-3.5" />
                    <span>{courseHours}h 00m</span>
                  </div>

                  <button
                    onClick={(e) => toggleLike(course.id, e)}
                    className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center shadow-xs transition transform hover:scale-105"
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : 'text-slate-700'}`} />
                  </button>
                </div>

                {/* Card Main Body */}
                <div className="my-6 z-10 space-y-2.5 max-w-[85%]">
                  <span className="text-2xl">{theme.accentIcon}</span>
                  <h2 className={`text-xl sm:text-2xl font-black ${theme.titleColor} leading-tight tracking-tight`}>
                    <Link href={`/courses/${course.slug}`} className="hover:opacity-80 transition">
                      {course.title}
                    </Link>
                  </h2>
                  <p className={`text-xs sm:text-sm font-medium ${theme.descColor} line-clamp-2 leading-relaxed`}>
                    {course.description}
                  </p>
                </div>

                {/* Progress bar if enrolled */}
                {isEnrolled && (
                  <div className="z-10 mb-4 space-y-1">
                    <div className="flex justify-between items-center text-[11px] font-extrabold text-slate-800">
                      <span>Progress</span>
                      <span>{progress}% {isCompleted && '✓'}</span>
                    </div>
                    <div className="h-2 bg-white/80 rounded-full overflow-hidden shadow-inner">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          isCompleted ? 'bg-emerald-500' : 'bg-slate-900'
                        }`} 
                        style={{ width: `${progress}%` }} 
                      />
                    </div>
                  </div>
                )}

                {/* Card Action Footer CTA */}
                <div className="z-10 pt-2 flex items-center justify-between gap-3">
                  <div className="text-[11px] font-bold text-slate-700 bg-white/70 px-2.5 py-1 rounded-lg border border-white/80">
                    {course.level} • {course._count?.lessons || 4} Lessons
                  </div>

                  <Link
                    href={`/courses/${course.slug}`}
                    className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition flex items-center gap-1.5 shadow-sm ${
                      isCompleted
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                        : isEnrolled
                        ? 'bg-slate-900 hover:bg-slate-800 text-white'
                        : `${theme.btnBg} ${theme.btnHover} ${theme.btnText}`
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>View Cert</span>
                      </>
                    ) : isEnrolled ? (
                      <>
                        <PlayCircle className="w-4 h-4" />
                        <span>Continue</span>
                      </>
                    ) : (
                      <>
                        <span>Start Track</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </Link>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
