'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  BookOpen, 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight, 
  Award, 
  Clock,
  Menu,
  X,
  Bot,
  Volume2,
  VolumeX,
  Languages,
  PenLine,
  Lock,
  FileText
} from 'lucide-react';
import { LessonSkeleton } from '@/components/Skeleton';

interface Lesson {
  id: string;
  title: string;
  content: string;
  order: number;
  durationMinutes: number;
}

interface Course {
  id: string;
  slug: string;
  title: string;
  lessons: Lesson[];
}

export default function LessonReaderPage({ 
  params 
}: { 
  params: { slug: string; lessonId: string } 
}) {
  const router = useRouter();
  const [course, setCourse] = useState<Course | null>(null);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [enrollment, setEnrollment] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updatingProgress, setUpdatingProgress] = useState(false);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [certificateData, setCertificateData] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [ttsLang, setTtsLang] = useState<'en-US' | 'sw-KE'>('en-US');
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [readingPage, setReadingPage] = useState(0);
  const [voiceReady, setVoiceReady] = useState(false);

  useEffect(() => {
    setReadingPage(0);
  }, [params.lessonId]);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch(`/api/courses/${params.slug}`);
        if (res.ok) {
          const data = await res.json();
          setCourse(data.course);
          setEnrollment(data.enrollment);
          setCompletedLessonIds(data.completedLessonIds || []);

          const found = data.course?.lessons?.find((l: Lesson) => l.id === params.lessonId);
          setCurrentLesson(found || data.course?.lessons?.[0] || null);
        } else if (retryCount < 3) {
          setTimeout(() => setRetryCount(c => c + 1), 1000);
          return;
        }
      } catch (err) {
        console.error('Error loading lesson:', err);
        if (retryCount < 3) {
          setTimeout(() => setRetryCount(c => c + 1), 1000);
          return;
        }
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [params.slug, params.lessonId, retryCount]);

  // TTS functions. Voices load asynchronously in some browsers, so choose a
  // matching English or Swahili voice when available and queue long lessons.
  const startSpeaking = () => {
    if (!currentLesson?.content || typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const text = currentLesson.content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    const chunks = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map((chunk) => chunk.trim()).filter(Boolean) || [text];
    const voices = window.speechSynthesis.getVoices();
    const languagePrefix = ttsLang.split('-')[0];
    const voice = voices.find((candidate) => candidate.lang.toLowerCase() === ttsLang.toLowerCase())
      || voices.find((candidate) => candidate.lang.toLowerCase().startsWith(languagePrefix));

    window.speechSynthesis.cancel();
    let index = 0;
    const speakNext = () => {
      if (index >= chunks.length) {
        setSpeaking(false);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(chunks[index++]);
      utterance.lang = ttsLang;
      utterance.voice = voice || null;
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.onend = speakNext;
      utterance.onerror = () => setSpeaking(false);
      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    };

    setSpeaking(true);
    speakNext();
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [currentLesson?.id, ttsLang]);

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const toggleTts = () => {
    if (speaking) {
      stopSpeaking();
    } else {
      startSpeaking();
    }
  };

  // Google Translate widget loader
  useEffect(() => {
    const addGoogleTranslate = () => {
      if (document.getElementById('google-translate-script')) return;
      const script = document.createElement('script');
      script.id = 'google-translate-script';
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);

      (window as any).googleTranslateElementInit = () => {
        if (document.getElementById('google_translate_element')?.children.length === 0) {
          new (window as any).google.translate.TranslateElement({
            pageLanguage: 'en',
            includedLanguages: 'en,sw,fr,pt,ar,zh-CN,ha,yo,am,mg',
            layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
          }, 'google_translate_element');
        }
      };
    };
    addGoogleTranslate();
  }, []);

  if (loading) {
    return <LessonSkeleton />;
  }

  if (!course || !currentLesson) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-4">
        <h2 className="text-2xl font-black text-slate-900 font-display">Lesson Not Found</h2>
        <Link 
          href={`/courses/${params.slug}`} 
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-5 py-3 rounded-2xl text-xs shadow-tactile-emerald transition-all"
        >
          Back to Course Overview
        </Link>
      </div>
    );
  }

  // Check enrollment
  if (!enrollment) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 font-display">Enroll to Access Lessons</h2>
        <p className="text-xs text-slate-500">You need to enroll in this course before accessing lesson content.</p>
        <Link 
          href={`/courses/${params.slug}`} 
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-2xl text-xs shadow-tactile-emerald transition-all"
        >
          Go to Course Page &amp; Enroll
        </Link>
      </div>
    );
  }

  const lessons = course.lessons;
  const currentIndex = lessons.findIndex(l => l.id === currentLesson.id);
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  // Sequential access: check if previous lesson is completed
  const prevLessonCompleted = currentIndex === 0 || completedLessonIds.includes(lessons[currentIndex - 1].id);
  const isLocked = !prevLessonCompleted && currentIndex > 0;

  if (isLocked) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-amber-50 flex items-center justify-center mx-auto text-amber-600">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 font-display">Lesson Locked</h2>
        <p className="text-xs text-slate-500">Complete <strong>{lessons[currentIndex - 1].title}</strong> first to unlock this lesson.</p>
        <Link 
          href={`/courses/${params.slug}/lessons/${lessons[currentIndex - 1].id}`} 
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-2xl text-xs shadow-tactile-emerald transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Go to Previous Lesson
        </Link>
      </div>
    );
  }

  const isCurrentCompleted = completedLessonIds.includes(currentLesson.id);

  const handleToggleComplete = async () => {
    const newStatus = !isCurrentCompleted;
    
    if (newStatus) {
      setCompletedLessonIds(prev => [...prev, currentLesson.id]);
    } else {
      setCompletedLessonIds(prev => prev.filter(id => id !== currentLesson.id));
    }
    setUpdatingProgress(true);

    try {
      const res = await fetch('/api/courses/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: course.id,
          lessonId: currentLesson.id,
          completed: newStatus
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.isFinished && data.certificate) {
          setCertificateData(data.certificate);
          setShowCertificateModal(true);
        } else if (newStatus) {
          router.push(`/courses/${course.slug}/lessons/${currentLesson.id}/quiz`);
        }
      } else {
        if (newStatus) {
          setCompletedLessonIds(prev => prev.filter(id => id !== currentLesson.id));
        } else {
          setCompletedLessonIds(prev => [...prev, currentLesson.id]);
        }
      }
    } catch (err) {
      if (newStatus) {
        setCompletedLessonIds(prev => prev.filter(id => id !== currentLesson.id));
      } else {
        setCompletedLessonIds(prev => [...prev, currentLesson.id]);
      }
      console.error('Error updating progress:', err);
    } finally {
      setUpdatingProgress(false);
    }
  };

  // Split lesson into readable pages/sections
  const getPages = (rawText: string) => {
    if (!rawText) return [''];
    const sections = rawText.split(/(?=<h[123]|<hr)/i).filter(s => s.trim().length > 0);
    return sections.length > 0 ? sections : [rawText];
  };

  const pages = getPages(currentLesson.content);
  const activeSection = pages[Math.min(readingPage, pages.length - 1)];

  return (
    <div className="max-w-7xl mx-auto space-y-6 py-2">
      
      {/* Top Header Breadcrumb Card */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={`/courses/${course.slug}`}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition text-slate-700 dark:text-slate-300 shrink-0 border border-slate-200/60 dark:border-slate-700"
            title="Back to course overview"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <div className="min-w-0">
            <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-widest block truncate">
              {course.title}
            </span>
            <h1 className="text-sm sm:text-base font-black text-slate-900 dark:text-white truncate mt-0.5 font-display">
              Module #{currentIndex + 1}: {currentLesson.title}
            </h1>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Main Lesson Content Reader Canvas (3 Cols) */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-[0_4px_25px_rgba(0,0,0,0.04)] overflow-hidden p-6 sm:p-8 space-y-6">
            
            {/* Toolbar: Section Indicator & Audio / Translation controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-xs font-black border border-emerald-200/60 dark:border-emerald-800">
                  Section {readingPage + 1} of {pages.length}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-bold hidden sm:inline">
                  Module {currentIndex + 1} of {lessons.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleTts}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shadow-sm ${
                    speaking 
                      ? 'bg-amber-500 text-slate-950 animate-pulse' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {speaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{speaking ? 'Stop Audio' : 'Listen'}</span>
                </button>

                <div id="google_translate_element" className="translate-wrapper text-xs" />
              </div>
            </div>

            {/* Section Reader Canvas */}
            <div 
              className="lesson-reader max-w-none min-h-[300px]"
              dangerouslySetInnerHTML={{ __html: activeSection }}
            />

            {/* Section Navigation Bar */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between flex-wrap gap-3">
              <button
                onClick={() => setReadingPage(p => Math.max(0, p - 1))}
                disabled={readingPage === 0}
                className="px-5 py-2.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-black text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 transition-all flex items-center gap-1.5 shadow-tactile active:translate-y-0.5"
              >
                <ArrowLeft className="w-4 h-4" /> Previous Section
              </button>

              {readingPage < pages.length - 1 ? (
                <button
                  onClick={() => setReadingPage(p => Math.min(pages.length - 1, p + 1))}
                  className="px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition-all flex items-center gap-1.5 shadow-tactile-emerald active:translate-y-0.5"
                >
                  Next Section <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleToggleComplete}
                  disabled={updatingProgress}
                  className="px-6 py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-2 shadow-tactile-emerald active:translate-y-0.5 bg-emerald-600 hover:bg-emerald-500 text-white"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isCurrentCompleted ? 'Completed ✓ Take Quiz' : 'Mark Complete & Take Quiz →'}</span>
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Course Curriculum Navigation Sidebar (1 Col) */}
        <div className={`lg:block ${sidebarOpen ? 'block' : 'hidden'} space-y-4`}>
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-4">
            <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2 font-display">
              <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Course Curriculum
            </h3>

            <div className="space-y-2">
              {lessons.map((item, idx) => {
                const isCurrent = item.id === currentLesson.id;
                const isDone = completedLessonIds.includes(item.id);
                const prevDone = idx === 0 || completedLessonIds.includes(lessons[idx - 1].id);
                const locked = !prevDone && idx > 0;

                return (
                  <Link
                    key={item.id}
                    href={locked ? '#' : `/courses/${course.slug}/lessons/${item.id}`}
                    onClick={(e) => locked && e.preventDefault()}
                    className={`p-3 rounded-2xl flex items-center justify-between text-xs font-extrabold transition-all border ${
                      isCurrent
                        ? 'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-200/80 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 shadow-xs'
                        : isDone
                        ? 'bg-slate-50 dark:bg-slate-800/60 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        : locked
                        ? 'bg-slate-50/50 dark:bg-slate-900/40 border-transparent text-slate-400 dark:text-slate-500 cursor-not-allowed'
                        : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-black shrink-0 ${
                        isCurrent
                          ? 'bg-emerald-600 text-white'
                          : isDone
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}>
                        {idx + 1}
                      </span>
                      <span className="truncate">{item.title}</span>
                    </div>

                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : locked ? (
                      <Lock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
