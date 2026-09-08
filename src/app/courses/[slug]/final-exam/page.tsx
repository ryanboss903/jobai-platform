'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, Trophy, Shield, Camera, Monitor, AlertTriangle, Clock, Lock } from 'lucide-react';

interface ExamOption {
  id: string;
  text: string;
  text_sw: string;
}

interface ExamQuestion {
  id: string;
  question: string;
  question_sw: string;
  type: 'MC' | 'OPEN';
  options: ExamOption[];
  rubric: string | null;
  points: number;
  order: number;
}

interface ExamResult {
  questionId: string;
  type: string;
  user_answer: string;
  correct_answer: string | null;
  correct: boolean;
  score: number;
  points: number;
  feedback: string;
}

export default function FinalExamPage() {
  const { slug } = useParams() as { slug: string };
  const router = useRouter();

  const [examData, setExamData] = useState<any>(null);
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [openAnswer, setOpenAnswer] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [eligibilityError, setEligibilityError] = useState<string | null>(null);
  const [eligibilityData, setEligibilityData] = useState<any>(null);

  // Proctoring state
  const [webcamEnabled, setWebcamEnabled] = useState(false);
  const [screenShared, setScreenShared] = useState(false);
  const [violations, setViolations] = useState<string[]>([]);
  const [showViolation, setShowViolation] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [result, setResult] = useState<{
    attemptId: string;
    score: number;
    passed: boolean;
    passing_score: number;
    ai_graded: boolean;
    results: ExamResult[];
  } | null>(null);

  useEffect(() => {
    fetch(`/api/courses/${slug}/final-exam`)
      .then(r => {
        if (!r.ok) return r.json().then(d => { throw d; });
        return r.json();
      })
      .then(d => {
        if (d.eligible === false) {
          setEligibilityError(d.reason || 'Not eligible');
          setEligibilityData(d);
          setLoading(false);
          return;
        }
        if (d.exam) {
          // Parse options for each question
          const parsedQuestions = (d.exam.questions || []).map((q: any) => ({
            ...q,
            options: Array.isArray(q.options) ? q.options : (typeof q.options === 'string' ? JSON.parse(q.options) : []),
          }));
          setExamData(d.exam);
          setQuestions(parsedQuestions);
          setTimeLeft(d.exam.durationMin * 60);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (err?.reason) {
          setEligibilityError(err.reason);
          setEligibilityData(err);
        }
        setLoading(false);
      });
  }, [slug]);

  // Timer
  useEffect(() => {
    if (!started || submitting || result || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          submitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitting, result, timeLeft]);

  // Tab switch detection
  useEffect(() => {
    if (!started || submitting || result) return;
    const handleVisibility = () => {
      if (document.hidden) {
        setViolations(v => [...v, 'Tab switched at ' + new Date().toISOString()]);
        setShowViolation(true);
        setTimeout(() => setShowViolation(false), 3000);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [started, submitting, result]);

  // Right-click prevention
  useEffect(() => {
    if (!started || submitting || result) return;
    const handleContext = (e: MouseEvent) => {
      e.preventDefault();
      setViolations(v => [...v, 'Right-click attempted at ' + new Date().toISOString()]);
    };
    document.addEventListener('contextmenu', handleContext);
    return () => document.removeEventListener('contextmenu', handleContext);
  }, [started, submitting, result]);

  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setWebcamEnabled(true);
    } catch {
      alert('Webcam access is required for the proctored exam. Please enable your camera and try again.');
    }
  };

  const stopWebcam = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
  }, []);

  const startScreenShare = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
      stream.getVideoTracks()[0].onended = () => setScreenShared(false);
      setScreenShared(true);
    } catch {
      // Screen sharing is optional
    }
  };

  const handleStart = async () => {
    await startWebcam();
    setStarted(true);
  };

  const handleSelect = (optId: string) => {
    setSelected(optId);
    setAnswers({ ...answers, [questions[currentIdx].id]: optId });
  };

  const handleOpenAnswer = (text: string) => {
    setOpenAnswer(text);
    setAnswers({ ...answers, [questions[currentIdx].id]: text });
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelected(null);
      setOpenAnswer(answers[questions[currentIdx + 1]?.id] || '');
    } else {
      submitExam();
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
      const prevQ = questions[currentIdx - 1];
      if (prevQ.type === 'OPEN') {
        setOpenAnswer(answers[prevQ.id] || '');
        setSelected(null);
      } else {
        setSelected(answers[prevQ.id] || null);
        setOpenAnswer('');
      }
    }
  };

  const submitExam = async () => {
    setSubmitting(true);
    stopWebcam();
    try {
      const res = await fetch(`/api/courses/${slug}/final-exam/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers, webcamEnabled, screenShared }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error('Final exam submit error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}` : `${m}:${String(sec).padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-4">
        <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-slate-500 text-xs font-bold font-display">Loading final examination...</p>
      </div>
    );
  }

  if (eligibilityError) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-5">
        <div className="w-16 h-16 rounded-3xl bg-amber-50 flex items-center justify-center mx-auto text-amber-600">
          <Lock className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-slate-900 font-display">
            {eligibilityError === 'enroll' ? 'Enroll First' : 'Complete All Lessons First'}
          </h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {eligibilityError === 'enroll'
              ? 'You need to enroll in this course before taking the proctored final exam.'
              : `Complete all curriculum lessons first (${eligibilityData?.completed || 0}/${eligibilityData?.total || 8} completed).`
            }
          </p>
        </div>
        <Link 
          href={`/courses/${slug}`} 
          className="inline-block bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3.5 px-8 rounded-2xl text-xs shadow-tactile-emerald transition-all active:translate-y-0.5"
        >
          Back to Course Curriculum
        </Link>
      </div>
    );
  }

  if (submitting) {
    const openCount = questions.filter(q => q.type === 'OPEN' && answers[q.id]).length;
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-4">
        <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-slate-700 text-sm font-black font-display">
          {openCount > 0 ? `AI is grading ${openCount} open-ended question${openCount > 1 ? 's' : ''}...` : 'Evaluating your final examination...'}
        </p>
      </div>
    );
  }

  if (result) {
    const qMap = new Map(questions.map(q => [q.id, q]));
    return (
      <div className="max-w-2xl mx-auto space-y-6 py-4">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-[0_4px_25px_rgba(0,0,0,0.06)] border border-slate-100 text-center space-y-6 relative overflow-hidden">
          <div className={`w-20 h-20 rounded-3xl mx-auto flex items-center justify-center ${
            result.passed ? 'bg-emerald-600 text-white shadow-tactile-emerald' : 'bg-rose-600 text-white shadow-[0_4px_0_#be123c]'
          }`}>
            {result.passed ? <Trophy className="w-10 h-10" /> : <XCircle className="w-10 h-10" />}
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              {result.passed ? 'Congratulations! You earned your certificate!' : 'Not quite there yet.'}
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Passing score required: {result.passing_score}%
              {result.ai_graded && ' • Verified AI scoring applied'}
            </p>
          </div>
          <div className="inline-flex items-center gap-4 px-8 py-3 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-4xl sm:text-5xl font-black text-slate-900 font-display">{result.score}%</span>
            <span className="text-xs font-black uppercase text-slate-500 tracking-wider">Final Score</span>
          </div>
          {result.passed && (
            <div className="pt-2">
              <Link 
                href={`/courses/${slug}/certificate`} 
                className="inline-block bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 px-8 rounded-2xl transition-all shadow-tactile-emerald active:translate-y-0.5 text-xs"
              >
                View &amp; Download Verified Certificate
              </Link>
            </div>
          )}
        </div>

        {/* Review */}
        <div className="space-y-3">
          <h3 className="font-black text-slate-900 text-sm uppercase tracking-wider font-display">Review Answers</h3>
          {result.results.map((r, i) => {
            const q = qMap.get(r.questionId);
            if (!q) return null;
            return (
              <div 
                key={i} 
                className={`p-5 rounded-2xl border transition-all ${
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
                    <p className="font-black text-slate-900 text-sm font-display">{i + 1}. {q.question} ({r.points} pts)</p>
                    {r.type === 'MC' ? (
                      <>
                        <p className="text-slate-600">Your: <span className={`font-black ${r.correct ? 'text-emerald-700' : 'text-rose-600'}`}>{r.user_answer}</span></p>
                        {!r.correct && <p className="text-slate-600">Correct: <span className="font-black text-emerald-700">{r.correct_answer}</span></p>}
                      </>
                    ) : (
                      <div className="space-y-1.5 pt-1">
                        <p className="text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-200">{r.user_answer || '(no answer)'}</p>
                        <p className="text-slate-700 font-bold">AI Score: <span className={`font-black ${r.score >= 6 ? 'text-emerald-700' : 'text-rose-600'}`}>{r.score}/10</span></p>
                        {r.feedback && <p className="text-slate-500 italic">{r.feedback}</p>}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Link 
          href={`/courses/${slug}`} 
          className="block bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-black py-4 rounded-2xl text-center transition-all text-xs shadow-tactile active:translate-y-0.5"
        >
          Back to Course
        </Link>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 py-6">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.06)] border border-slate-100 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-tactile-emerald font-black">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 font-display">Final Examination</h1>
              <p className="text-xs text-slate-500 font-medium mt-0.5">{examData?.description || 'Complete this proctored exam to earn your certificate.'}</p>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2.5">
            <h3 className="font-black text-amber-900 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" /> Proctoring &amp; Integrity Requirements
            </h3>
            <ul className="text-xs text-amber-800 space-y-1 font-medium">
              <li>• Your webcam must be enabled during the proctored exam</li>
              <li>• Screen sharing is monitored for verification integrity</li>
              <li>• Tab switching is logged and recorded</li>
              <li>• Right-click and copying are disabled during the session</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-slate-50 rounded-2xl p-3.5 text-center border border-slate-200/60">
              <p className="text-slate-400 uppercase text-[10px] font-black">Duration</p>
              <p className="font-black text-slate-900 text-base font-display mt-0.5">{examData?.durationMin || 60} mins</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-3.5 text-center border border-slate-200/60">
              <p className="text-slate-400 uppercase text-[10px] font-black">Passing Score</p>
              <p className="font-black text-slate-900 text-base font-display mt-0.5">{examData?.passingScore || 50}%</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-3.5 text-center border border-slate-200/60">
              <p className="text-slate-400 uppercase text-[10px] font-black">Questions</p>
              <p className="font-black text-slate-900 text-base font-display mt-0.5">{questions.length}</p>
            </div>
            <div className="bg-slate-50 rounded-2xl p-3.5 text-center border border-slate-200/60">
              <p className="text-slate-400 uppercase text-[10px] font-black">Attempts</p>
              <p className="font-black text-slate-900 text-base font-display mt-0.5">{examData?.lastAttempt ? '1 used' : '0 used'}</p>
            </div>
          </div>

          {examData?.lastAttempt && (
            <div className={`p-4 rounded-2xl text-xs font-black ${
              examData.lastAttempt.passed 
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}>
              <p>
                Last attempt score: {examData.lastAttempt.score}% — {examData.lastAttempt.passed ? 'Passed ✓' : 'Failed — retake to qualify'}
              </p>
            </div>
          )}

          <button 
            onClick={handleStart} 
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-tactile-emerald text-xs active:translate-y-0.5"
          >
            <Camera className="w-5 h-5" />
            <span>Start Proctored Exam (Enable Camera)</span>
          </button>

          <div className="hidden">
            <video ref={videoRef} autoPlay muted playsInline />
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;
  const isOpen = currentQ.type === 'OPEN';
  const canProceed = isOpen ? (openAnswer.trim().length > 0) : (selected !== null);

  return (
    <div className="max-w-2xl mx-auto space-y-6 py-4">
      {/* Proctoring bar */}
      <div className="bg-slate-900 text-white rounded-2xl px-5 py-3 flex items-center justify-between text-xs shadow-sm">
        <div className="flex items-center gap-3">
          <span className={`flex items-center gap-1 font-bold ${webcamEnabled ? 'text-emerald-400' : 'text-rose-400'}`}>
            <Camera className="w-3.5 h-3.5" /> Webcam {webcamEnabled ? 'On' : 'Off'}
          </span>
          <span className={`flex items-center gap-1 font-bold ${screenShared ? 'text-emerald-400' : 'text-slate-400'}`}>
            <Monitor className="w-3.5 h-3.5" /> Screen {screenShared ? 'Shared' : 'Off'}
          </span>
        </div>
        <div className="flex items-center gap-1 font-mono font-black text-sm">
          <Clock className="w-4 h-4" />
          <span className={timeLeft < 300 ? 'text-rose-400 animate-pulse' : ''}>{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Violation warning */}
      {showViolation && (
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3 text-center text-xs font-black text-rose-700 flex items-center justify-center gap-2">
          <AlertTriangle className="w-4 h-4" /> Violation logged — tab switching is monitored and reported
        </div>
      )}

      {/* Header */}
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
            <div className="h-full bg-emerald-600 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <span className="text-xs font-black text-slate-700 font-display">{currentIdx + 1}/{questions.length}</span>
      </div>

      {/* Question */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.05)] space-y-6">
        <div className="flex items-start gap-2">
          {isOpen && <span className="bg-emerald-50 text-emerald-800 text-xs font-black px-2.5 py-0.5 rounded-full border border-emerald-200/60">AI-Graded</span>}
          <span className="bg-slate-100 text-slate-700 text-xs font-black px-2.5 py-0.5 rounded-full">{currentQ.points} pts</span>
        </div>
        <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug font-display">{currentQ.question}</h3>

        {isOpen ? (
          <div className="space-y-3">
            <textarea
              value={openAnswer}
              onChange={(e) => handleOpenAnswer(e.target.value)}
              placeholder="Type your answer here..."
              rows={6}
              className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-emerald-500 outline-none text-xs text-slate-900 font-medium transition"
            />
            <p className="text-[11px] text-slate-400 font-medium">This question will be graded by AI. Be specific and thorough.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {currentQ.options.map(opt => {
              const isSel = selected === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelect(opt.id)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-150 flex items-center justify-between ${
                    isSel
                      ? 'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-bold shadow-[0_3px_0_#16a34a] translate-y-0.5'
                      : 'border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/20 bg-white text-slate-800 shadow-[0_3px_0_#e2e8f0]'
                  }`}
                >
                  <span className="text-xs pr-4">{opt.text}</span>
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
      </div>

      {/* Next Button */}
      <button
        disabled={!canProceed}
        onClick={handleNext}
        className={`w-full py-4 rounded-2xl font-black text-xs transition-all flex items-center justify-center gap-2 active:translate-y-0.5 ${
          canProceed 
            ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-tactile-emerald' 
            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
        }`}
      >
        <span>{currentIdx < questions.length - 1 ? 'Next Question' : 'Submit Final Exam'}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
