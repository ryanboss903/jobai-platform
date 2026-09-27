'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { getCourseFallback, getCourseImage, getCourseGradient } from '@/lib/course-images';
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
  rating: string;
}> = {
  JobReadiness: {
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    categoryName: 'Job Readiness',
    badgeBg: 'bg-emerald-50 border border-emerald-200',
    badgeText: 'text-emerald-800',
    accentIcon: '💼',
    rating: '4.9',
  },
  CVAndInterview: {
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    categoryName: 'CV & Interview',
    badgeBg: 'bg-teal-50 border border-teal-200',
    badgeText: 'text-teal-800',
    accentIcon: '📝',
    rating: '4.8',
  },
  DigitalSkills: {
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    categoryName: 'Digital Skills',
    badgeBg: 'bg-purple-50 border border-purple-200',
    badgeText: 'text-purple-800',
    accentIcon: '💻',
    rating: '4.9',
  },
  AILiteracy: {
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80',
    categoryName: 'AI Literacy',
    badgeBg: 'bg-amber-50 border border-amber-200',
    badgeText: 'text-amber-800',
    accentIcon: '🤖',
    rating: '5.0',
  },
  DataAnalytics: {
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    categoryName: 'Data Analytics',
    badgeBg: 'bg-sky-50 border border-sky-200',
    badgeText: 'text-sky-800',
    accentIcon: '📊',
    rating: '4.8',
  },
  Cybersecurity: {
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    categoryName: 'Cybersecurity',
    badgeBg: 'bg-rose-50 border border-rose-200',
    badgeText: 'text-rose-800',
    accentIcon: '🔒',
    rating: '4.9',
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

  const dynamicCategories = [
    { id: 'ALL', label: 'All Tracks' },
    ...Array.from(new Set(courses.map(c => c.category))).map(cat => ({
      id: cat,
      label: cat.replace(/([A-Z])/g, ' $1').trim(),
    })),
  ];

  const filteredCourses = courses.filter((c) => {
    const matchesCat = selectedCategory === 'ALL' || c.category === selectedCategory;
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto py-2">
      {/* Header Banner */}
      <div className="relative overflow-hidden p-6 sm:p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4 bg-white dark:bg-slate-900">
        <div className="absolute inset-0 hero-gradient-animated bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-slate-900 dark:via-slate-900/90 dark:to-emerald-950/60" />
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-emerald-100/40 dark:bg-emerald-500/10 blur-3xl" />
        <div className="relative z-10">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800">
            Certified Learning Tracks
          </span>
          <h1 className="text-2xl sm:text-3xl font-display font-black tracking-tight text-slate-900 dark:text-white mt-2">
            Explore All Courses
          </h1>
          <p className="text-slate-500 dark:text-slate-300 text-xs sm:text-sm mt-1 max-w-xl font-medium">
            Industry-aligned certifications, hands-on quizzes, and verified digital credentials to elevate your career.
          </p>
        </div>

        {/* Search & Categories */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-2">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-950 transition outline-none font-medium"
            />
          </div>

          {/* Dynamic Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 scrollbar-none">
            {dynamicCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-display font-bold whitespace-nowrap transition shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-600 text-white shadow-tactile-emerald'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
        </div>
      </div>

      {/* Modern Photographic Course Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="bg-slate-100 p-8 rounded-[2rem] h-64 animate-pulse space-y-4" />
          ))}
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
          <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-900">No courses match your filter</h3>
          <p className="text-xs text-slate-500">Try selecting a different category or search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCourses.map((course) => {
            const isEnrolled = course.enrolled;
            const progress = course.progress || 0;
            const isCompleted = progress === 100;
            const theme = cardThemes[course.category] || cardThemes.JobReadiness;
            const courseImage = getCourseImage(course);
            const courseHours = Math.max(12, course.durationHours || 12);
            const isLiked = !!likedCourses[course.id];

            return (
              <div
                key={course.id}
                className="bg-white rounded-[2rem] p-5 sm:p-6 border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                {/* Photographic Header with Badges */}
                <div className="relative h-44 w-full rounded-2xl overflow-hidden mb-4 course-card-gradient course-card-shimmer" style={{ background: getCourseGradient(course) }}>
                  <img
                    src={courseImage}
                    alt={course.title}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = getCourseFallback(course);
                    }}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 z-[1]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 text-slate-900 backdrop-blur-md shadow-xs">
                      {theme.categoryName}
                    </span>
                    <button
                      onClick={(e) => toggleLike(course.id, e)}
                      className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center shadow-xs transition transform hover:scale-105"
                    >
                      <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : 'text-slate-700'}`} />
                    </button>
                  </div>

                  {/* Bottom Image Badges */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-black/60 text-white backdrop-blur-xs flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      {courseHours}h
                    </span>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-black/60 text-white backdrop-blur-xs">
                      ★ {theme.rating}
                    </span>
                  </div>

                  {/* Circular Arrow Button */}
                  <Link
                    href={`/courses/${course.slug}`}
                    className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-md group-hover:bg-emerald-600 group-hover:text-white transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Card Body */}
                <div className="space-y-2 mb-4">
                  <h2 className="text-xl sm:text-2xl font-display font-black text-slate-900 leading-snug group-hover:text-emerald-600 transition">
                    <Link href={`/courses/${course.slug}`}>
                      {course.title}
                    </Link>
                  </h2>
                  <p className="text-xs sm:text-sm font-medium text-slate-500 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                {/* Progress bar if enrolled */}
                {isEnrolled && (
                  <div className="mb-4 space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                      <span className="text-slate-500">Track Progress</span>
                      <span className="text-emerald-600 font-display">{progress}% {isCompleted && '✓'}</span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden p-0.5">
                      <div 
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-500 transition-all duration-500" 
                        style={{ width: `${progress}%` }} 
                      />
                    </div>
                  </div>
                )}

                {/* Card Footer CTA */}
                <div className="pt-3 flex items-center justify-between gap-3 border-t border-slate-100">
                  <div className="text-xs font-bold text-slate-500 bg-slate-50 px-3 py-1 rounded-lg border border-slate-200/60">
                    <span className="capitalize">{course.level || 'All Levels'}</span> • {course._count?.lessons || 4} Lessons
                  </div>

                  <Link
                    href={`/courses/${course.slug}`}
                    className={`px-5 py-2.5 rounded-xl text-xs font-display font-bold transition flex items-center gap-1.5 ${
                      isCompleted
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                        : isEnrolled
                        ? 'bg-slate-900 hover:bg-slate-800 text-white'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>View Certificate</span>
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
