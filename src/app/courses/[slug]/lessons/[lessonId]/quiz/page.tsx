'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, Trophy, PenLine, Clock, AlertTriangle, Shield, RefreshCw } from 'lucide-react';

interface QuizOption {
  id: string;
  text: string;
  text_sw: string;
}

interface QuizQuestion {
  id: string;
  question: string;
  question_sw: string;
  type: 'MC' | 'OPEN';
  options: QuizOption[];
  rubric: string | null;
  order: number;
}

interface QuizResult {
  questionId: string;
  type: string;
  user_answer: string;
  correct_answer: string | null;
  correct: boolean;
  score: number;
  feedback: string;
  explain: string;
  explain_sw: string;
}

const QUIZ_TIME_SECONDS = 15 * 60; // 15 minutes for 10 questions

export default function QuizPage() {
  const { slug, lessonId } = useParams() as { slug: string; lessonId: string };
  const router = useRouter();
  const [lang, setLang] = useState<'en' | 'sw'>('en');

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [shuffledOptions, setShuffledOptions] = useState<Record<string, QuizOption[]>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [openAnswer, setOpenAnswer] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUIZ_TIME_SECONDS);
  const [showViolation, setShowViolation] = useState(false);
  const [violations, setViolations] = useState<string[]>([]);

  const [courseData, setCourseData] = useState<any>(null);
  const [result, setResult] = useState<{
    score: number;
    passed: boolean;
    correct_count: number;
    total_questions: number;
    total_open: number;
    ai_graded: boolean;
    results: QuizResult[];
  } | null>(null);

  // Fetch quiz and course data
  useEffect(() => {
    Promise.all([
      fetch(`/api/courses/${slug}/lessons/${lessonId}/quiz`).then(r => r.json()),
      fetch(`/api/courses/${slug}`).then(r => r.json()),
    ]).then(([quizData, courseRes]) => {
      setQuestions(quizData.quiz?.questions || []);
      setCourseData(courseRes);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [slug, lessonId]);

  // Shuffle MC options on load
  useEffect(() => {
    if (questions.length === 0) return;
    const shuffled: Record<string, QuizOption[]> = {};
    for (const q of questions) {
      if (q.type === 'MC' && Array.isArray(q.options) && q.options.length > 0) {
        shuffled[q.id] = [...q.options].sort(() => Math.random() - 0.5);
      } else {
        shuffled[q.id] = q.options || [];
      }
    }
    setShuffledOptions(shuffled);
  }, [questions]);

  // Timer
  useEffect(() => {
    if (!started || submitting || result || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          submitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitting, result, timeLeft]);

  // Tab switching monitoring
  useEffect(() => {
    if (!started || submitting || result) return;
    const handleVisibilityChange = () => {
      if (document.hidden) {
        const timestamp = new Date().toLocaleTimeString();
        setViolations(prev => [...prev, `Tab switched at ${timestamp}`]);
        setShowViolation(true);
        setTimeout(() => setShowViolation(false), 5000);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [started, submitting, result]);

  // Disable right-click & copy when quiz is active
  useEffect(() => {
    if (!started || submitting || result) return;
    const preventAction = (e: Event) => e.preventDefault();
    document.addEventListener('contextmenu', preventAction);
    document.addEventListener('copy', preventAction);
    document.addEventListener('cut', preventAction);
    return () => {
      document.removeEventListener('contextmenu', preventAction);
      document.removeEventListener('copy', preventAction);
      document.removeEventListener('cut', preventAction);
    };
  }, [started, submitting, result]);

  const handleSelectOption = (optionId: string) => {
    setSelected(optionId);
    setAnswers(prev => ({ ...prev, [questions[currentIdx].id]: optionId }));
  };

  const handleOpenAnswer = (text: string) => {
    setOpenAnswer(text);
    setAnswers(prev => ({ ...prev, [questions[currentIdx].id]: text }));
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      const nextQ = questions[currentIdx + 1];
      setCurrentIdx(prev => prev + 1);
      setSelected(answers[nextQ.id] || null);
      setOpenAnswer(answers[nextQ.id] || '');
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      const prevQ = questions[currentIdx - 1];
      setCurrentIdx(prev => prev - 1);
      setSelected(answers[prevQ.id] || null);
      setOpenAnswer(answers[prevQ.id] || '');
    }
  };

  const submitQuiz = async () => {
    setSubmitting(true);
    try {
      const res = await fetch(`/api/courses/${slug}/lessons/${lessonId}/quiz/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          answers,
          violations,
          timeSpentSeconds: QUIZ_TIME_SECONDS - timeLeft,
        })
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data);
      }
    } catch (err) {
      console.error('Quiz submission failed:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-4">
        <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-slate-500 text-xs font-bold font-display">Loading module quiz...</p>
      </div>
    );
  }

  // Quiz Results Screen
  if (result) {
    const qMap = new Map(questions.map(q => [q.id, q]));

    return (
      <div className="max-w-3xl mx-auto space-y-6 py-4">
        <div className={`p-8 sm:p-10 rounded-3xl text-center space-y-4 border shadow-[0_4px_25px_rgba(0,0,0,0.06)] ${
          result.passed 
            ? 'bg-white border-emerald-200' 
            : 'bg-white border-rose-200'
        }`}>
          <div className={`w-20 h-20 rounded-3xl mx-auto flex items-center justify-center shadow-md ${
            result.passed ? 'bg-emerald-600 text-white shadow-tactile-emerald' : 'bg-rose-600 text-white shadow-[0_4px_0_#be123c]'
          }`}>
            {result.passed ? <Trophy className="w-10 h-10" /> : <XCircle className="w-10 h-10" />}
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              {result.passed ? 'Quiz Passed!' : 'Quiz Needs Review'}
            </h1>
            <p className="text-xs font-bold text-slate-600">
              {result.passed ? 'Great job! You passed this module quiz.' : 'Score 70% or higher to pass.'}
            </p>
          </div>

          <div className="text-5xl font-black text-slate-900 pt-2 font-display">
            {result.score}%
          </div>

          <div className="flex justify-center gap-6 text-xs font-black text-slate-700 pt-2 border-t border-slate-100">
            <span>Score: {result.correct_count}/{result.total_questions}</span>
            {result.total_open > 0 && <span>AI Evaluated: {result.total_open} open-ended</span>}
          </div>

          {violations.length > 0 && (
            <p className="text-[11px] font-bold text-amber-800 bg-amber-50 py-1.5 px-3 rounded-full inline-block border border-amber-200">
              {violations.length} tab switch warning(s) logged
            </p>
          )}
        </div>

        {/* Review Answers */}
        <div className="space-y-3">
          <h3 className="font-black text-slate-900 text-sm uppercase tracking-wider font-display">Review Answers</h3>
          {result.results.map((r, i) => {
            const q = qMap.get(r.questionId);
            if (!q) return null;
            const explanation = lang === 'sw' && r.explain_sw ? r.explain_sw : r.explain;
            return (
              <div 
                key={i} 
                className={`p-5 rounded-2xl border shadow-xs transition-all ${
                  r.correct 
                    ? 'bg-white border-emerald-200/80 shadow-[0_2px_10px_rgba(22,163,74,0.04)]' 
                    : 'bg-white border-rose-200/80'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  {r.correct ? (
                    <div className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0 mt-0.5">
                      <XCircle className="w-4 h-4" />
                    </div>
                  )}
                  <div className="space-y-1.5 flex-1 text-xs">
                    <div className="flex items-center gap-2">
                      <p className="font-black text-slate-900 text-sm font-display">
                        {i + 1}. {lang === 'sw' && q.question_sw ? q.question_sw : q.question}
                      </p>
                      {r.type === 'OPEN' && <PenLine className="w-3.5 h-3.5 text-emerald-600" />}
                    </div>
                    {r.type === 'MC' ? (
                      <>
                        <p className="text-slate-600">Your answer: <span className={`font-black ${r.correct ? 'text-emerald-700' : 'text-rose-600'}`}>{r.user_answer}</span></p>
                        {!r.correct && (
                          <p className="text-slate-600">Correct answer: <span className="font-black text-emerald-700">{r.correct_answer}</span></p>
                        )}
                      </>
                    ) : (
                      <div className="space-y-1.5 pt-1">
                        <p className="text-slate-500 font-bold">Your answer:</p>
                        <p className="text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200">{r.user_answer || '(no answer)'}</p>
                        <p className="text-slate-700 font-bold">AI Score: <span className={`font-black ${r.score >= 6 ? 'text-emerald-700' : 'text-rose-600'}`}>{r.score}/10</span></p>
                        {r.feedback && <p className="text-slate-600 italic">{r.feedback}</p>}
                      </div>
                    )}
                    {explanation && !r.correct && (
                      <p className="text-slate-500 italic pt-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100">{explanation}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link 
            href={`/courses/${slug}`} 
            className="flex-1 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-black py-3.5 rounded-2xl text-center transition-all text-xs shadow-tactile active:translate-y-0.5"
          >
            Back to Course
          </Link>
          {!result.passed && (
            <button
              onClick={() => window.location.reload()}
              className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3.5 rounded-2xl transition-all text-xs flex items-center justify-center gap-2 shadow-[0_4px_0_#b45309] active:translate-y-0.5"
            >
              Retake Quiz
            </button>
          )}
          {result.passed && (
            <Link 
              href={`/courses/${slug}`} 
              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3.5 rounded-2xl text-center transition-all text-xs shadow-tactile-emerald flex items-center justify-center gap-1 active:translate-y-0.5"
            >
              <span>Continue Learning Track</span> <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <p className="text-slate-500 text-xs font-bold">No quiz available for this lesson.</p>
        <Link href={`/courses/${slug}/lessons/${lessonId}`} className="text-emerald-600 font-bold text-xs hover:underline">
          Back to Lesson
        </Link>
      </div>
    );
  }

  // Pre-start screen
  if (!started) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 py-6">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.06)] space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-tactile-emerald font-black">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 font-display">Module Quiz &amp; Verification</h1>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Test your understanding of this lesson.</p>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200/70 rounded-2xl p-4 space-y-2.5">
            <h3 className="font-black text-slate-900 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" /> Quiz Rules &amp; Guidelines
            </h3>
            <ul className="text-xs text-slate-600 space-y-1 font-medium">
              <li>• Time limit: {QUIZ_TIME_SECONDS / 60} minutes for {questions.length} questions</li>
              <li>• Tab switching is monitored and recorded</li>
              <li>• Mix of multiple choice and AI-graded open-ended questions</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-extrabold">
            <div className="bg-white rounded-2xl p-3.5 text-center border border-slate-200 shadow-sm">
              <p className="text-slate-400 uppercase text-[10px] font-black">Time Limit</p>
              <p className="text-slate-900 text-base font-black font-display mt-0.5">{QUIZ_TIME_SECONDS / 60} min</p>
            </div>
            <div className="bg-white rounded-2xl p-3.5 text-center border border-slate-200 shadow-sm">
              <p className="text-slate-400 uppercase text-[10px] font-black">Questions</p>
              <p className="text-slate-900 text-base font-black font-display mt-0.5">{questions.length}</p>
            </div>
            <div className="bg-white rounded-2xl p-3.5 text-center border border-slate-200 shadow-sm">
              <p className="text-slate-400 uppercase text-[10px] font-black">Passing Score</p>
              <p className="text-slate-900 text-base font-black font-display mt-0.5">70%</p>
            </div>
            <div className="bg-white rounded-2xl p-3.5 text-center border border-slate-200 shadow-sm">
              <p className="text-slate-400 uppercase text-[10px] font-black">AI-Graded</p>
              <p className="text-slate-900 text-base font-black font-display mt-0.5">{questions.filter(q => q.type === 'OPEN').length} questions</p>
            </div>
          </div>

          <button 
            onClick={() => setStarted(true)} 
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-tactile-emerald text-xs active:translate-y-0.5"
          >
            <Clock className="w-4 h-4" />
            <span>Start Module Quiz ({QUIZ_TIME_SECONDS / 60} min)</span>
          </button>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;
  const isOpen = currentQ.type === 'OPEN';
  const canProceed = isOpen ? (openAnswer.trim().length > 0) : (selected !== null);

  return (
    <div className="max-w-2xl mx-auto space-y-5 py-2">
      {/* Timer bar */}
      <div className={`flex items-center justify-between px-5 py-3 rounded-2xl text-xs font-bold shadow-sm ${
        timeLeft < 120 ? 'bg-rose-900 text-rose-100' : 'bg-slate-900 text-white'
      }`}>
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span className="font-display font-black tracking-wide">Quiz Monitored</span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-sm font-black">
          <Clock className="w-4 h-4" />
          <span className={timeLeft < 120 ? 'text-rose-300 animate-pulse' : ''}>{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Progress header */}
      <div className="flex items-center justify-between">
        <button 
          onClick={handlePrev} 
          disabled={currentIdx === 0} 
          className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 disabled:opacity-30 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex-1 px-4">
          <div className="h-2.5 bg-slate-200/80 rounded-full overflow-hidden p-0.5">
            <div 
              className="h-full bg-emerald-600 rounded-full transition-all duration-300 shadow-sm" 
              style={{ width: `${progress}%` }} 
            />
          </div>
        </div>
        <span className="text-xs font-black text-slate-700 font-display">{currentIdx + 1}/{questions.length}</span>
      </div>

      {/* Question Card in Tactile Card Styling */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.05)] space-y-6">
        <div className="flex items-start gap-3">
          {isOpen && <PenLine className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
          <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug font-display">
            {lang === 'sw' && currentQ.question_sw ? currentQ.question_sw : currentQ.question}
          </h3>
        </div>

        {isOpen ? (
          <div className="space-y-2">
            <textarea
              value={openAnswer}
              onChange={(e) => handleOpenAnswer(e.target.value)}
              placeholder="Type your answer here..."
              rows={5}
              className="w-full p-4 rounded-2xl border-2 border-slate-200 bg-white focus:border-emerald-500 text-xs text-slate-900 outline-none transition font-medium"
            />
            <p className="text-[11px] text-slate-400 font-medium">Graded by AI using standard rubric guidelines.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {(shuffledOptions[currentQ.id] || currentQ.options || []).map(opt => {
              const isSel = selected === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`w-full p-4 rounded-2xl border-2 text-left text-xs font-bold transition-all duration-150 flex items-center justify-between ${
                    isSel 
                      ? 'bg-emerald-50/70 border-emerald-500 text-emerald-950 shadow-[0_3px_0_#16a34a] translate-y-0.5' 
                      : 'bg-white border-slate-200 text-slate-800 hover:border-emerald-300 hover:bg-emerald-50/20 shadow-[0_3px_0_#e2e8f0]'
                  }`}
                >
                  <span className="pr-4">{lang === 'sw' && opt.text_sw ? opt.text_sw : opt.text}</span>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                    isSel ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300'
                  }`}>
                    {isSel && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={handlePrev}
            disabled={currentIdx === 0}
            className="px-5 py-2.5 rounded-2xl border border-slate-200 text-xs font-black text-slate-700 hover:bg-slate-50 disabled:opacity-30 transition-all shadow-tactile active:translate-y-0.5"
          >
            Previous
          </button>

          {currentIdx < questions.length - 1 ? (
            <button
              onClick={handleNext}
              disabled={!canProceed}
              className="px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black disabled:opacity-40 transition-all shadow-tactile-emerald flex items-center gap-1 active:translate-y-0.5"
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={submitQuiz}
              disabled={submitting || !canProceed}
              className="px-7 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black disabled:opacity-40 transition-all shadow-tactile-emerald flex items-center gap-2 active:translate-y-0.5"
            >
              {submitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
              <span>{submitting ? 'Evaluating...' : 'Submit Quiz'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
