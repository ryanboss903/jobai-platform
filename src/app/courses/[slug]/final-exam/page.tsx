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
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-gray-500 text-sm">Loading final exam...</p>
      </div>
    );
  }

  if (eligibilityError) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <Lock className="w-12 h-12 text-amber-400 mx-auto" />
        <h2 className="text-2xl font-bold text-gray-900">
          {eligibilityError === 'enroll' ? 'Enroll First' : 'Complete All Lessons First'}
        </h2>
        <p className="text-gray-500">
          {eligibilityError === 'enroll'
            ? 'You need to enroll in this course before taking the final exam.'
            : `Complete all lessons first (${eligibilityData?.completed || 0}/${eligibilityData?.total || 8} done). ${eligibilityData?.remaining || 0} remaining.`
          }
        </p>
        <Link href={`/courses/${slug}`} className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition">
          Back to Course
        </Link>
      </div>
    );
  }

  if (submitting) {
    const openCount = questions.filter(q => q.type === 'OPEN' && answers[q.id]).length;
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-gray-500 text-sm">
          {openCount > 0 ? `AI is grading ${openCount} open-ended question${openCount > 1 ? 's' : ''}...` : 'Grading your exam...'}
        </p>
      </div>
    );
  }

  if (result) {
    const qMap = new Map(questions.map(q => [q.id, q]));
    return (
      <div className="max-w-2xl mx-auto space-y-6 py-4">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 text-center space-y-6 relative overflow-hidden">
          <div className={`absolute top-0 left-0 w-full h-2 ${result.passed ? 'bg-emerald-500' : 'bg-red-500'}`} />
          <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center ${result.passed ? 'bg-emerald-100' : 'bg-red-100'}`}>
            {result.passed ? <Trophy className="w-10 h-10 text-emerald-600" /> : <XCircle className="w-10 h-10 text-red-500" />}
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">
              {result.passed ? 'Congratulations! You earned your certificate!' : 'Not quite there yet.'}
            </h2>
            <p className="text-gray-500 mt-1">
              Passing score: {result.passing_score}%
              {result.ai_graded && ' · Some questions AI-graded'}
            </p>
          </div>
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gray-50 border border-gray-200">
            <span className="text-4xl font-extrabold text-gray-900">{result.score}%</span>
            <span className="text-sm text-gray-500">Score</span>
          </div>
          {result.passed && (
            <Link href={`/courses/${slug}`} className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-xl transition">
              View Certificate
            </Link>
          )}
        </div>

        {/* Review */}
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900">Review Answers</h3>
          {result.results.map((r, i) => {
            const q = qMap.get(r.questionId);
            if (!q) return null;
            return (
              <div key={i} className={`p-4 rounded-2xl border ${r.correct ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
                <div className="flex items-start gap-3">
                  {r.correct ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />}
                  <div className="space-y-1 flex-1">
                    <p className="font-semibold text-gray-900 text-sm">{i + 1}. {q.question} ({r.points} pts)</p>
                    {r.type === 'MC' ? (
                      <>
                        <p className="text-xs text-gray-600">Your: <span className={`font-bold ${r.correct ? 'text-emerald-600' : 'text-red-600'}`}>{r.user_answer}</span></p>
                        {!r.correct && <p className="text-xs text-gray-600">Correct: <span className="font-bold text-emerald-600">{r.correct_answer}</span></p>}
                      </>
                    ) : (
                      <div className="space-y-1">
                        <p className="text-xs text-gray-700 bg-white/60 p-2 rounded-lg border border-gray-100">{r.user_answer || '(no answer)'}</p>
                        <p className="text-xs text-gray-600">AI Score: <span className={`font-bold ${r.score >= 6 ? 'text-emerald-600' : 'text-red-600'}`}>{r.score}/10</span></p>
                        {r.feedback && <p className="text-xs text-gray-500 italic">{r.feedback}</p>}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Link href={`/courses/${slug}`} className="block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-center transition">
          Back to Course
        </Link>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 py-8">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 space-y-6">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-extrabold text-gray-900">Final Examination</h1>
          </div>
          <p className="text-gray-600">{examData?.description || 'Complete this proctored exam to earn your certificate.'}</p>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-3">
            <h3 className="font-bold text-amber-800 flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Proctoring Requirements</h3>
            <ul className="text-sm text-amber-700 space-y-1">
              <li>• Your webcam must be enabled during the exam</li>
              <li>• Screen sharing is recommended for verification</li>
              <li>• Tab switching is monitored and recorded</li>
              <li>• Right-click is disabled during the exam</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-gray-500">Duration</p>
              <p className="font-bold text-gray-900">{examData?.durationMin || 60} minutes</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-gray-500">Passing Score</p>
              <p className="font-bold text-gray-900">{examData?.passingScore || 50}%</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-gray-500">Questions</p>
              <p className="font-bold text-gray-900">{questions.length}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-gray-500">Attempts</p>
              <p className="font-bold text-gray-900">{examData?.lastAttempt ? '1 used' : '0 used'}</p>
            </div>
          </div>

          {examData?.lastAttempt && (
            <div className={`p-3 rounded-xl ${examData.lastAttempt.passed ? 'bg-emerald-50 border border-emerald-200' : 'bg-red-50 border border-red-200'}`}>
              <p className="text-sm font-medium">
                Last attempt: {examData.lastAttempt.score}% — {examData.lastAttempt.passed ? 'Passed' : 'Failed'}
              </p>
            </div>
          )}

          <button onClick={handleStart} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2">
            <Camera className="w-5 h-5" />
            Start Exam (Enable Webcam)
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
      <div className="bg-gray-900 text-white rounded-xl px-4 py-2 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <span className={`flex items-center gap-1 ${webcamEnabled ? 'text-emerald-400' : 'text-red-400'}`}>
            <Camera className="w-3.5 h-3.5" /> Webcam {webcamEnabled ? 'On' : 'Off'}
          </span>
          <span className={`flex items-center gap-1 ${screenShared ? 'text-emerald-400' : 'text-gray-400'}`}>
            <Monitor className="w-3.5 h-3.5" /> Screen {screenShared ? 'Shared' : 'Off'}
          </span>
        </div>
        <div className="flex items-center gap-1 font-mono">
          <Clock className="w-3.5 h-3.5" />
          <span className={timeLeft < 300 ? 'text-red-400' : ''}>{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Violation warning */}
      {showViolation && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-center text-sm text-red-700 flex items-center justify-center gap-2">
          <AlertTriangle className="w-4 h-4" /> Violation recorded — tab switching is monitored
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={handlePrev} disabled={currentIdx === 0} className="p-2 rounded-xl hover:bg-gray-100 text-gray-500 disabled:opacity-30">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 px-4">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <span className="text-xs font-bold text-gray-500">{currentIdx + 1}/{questions.length}</span>
      </div>

      {/* Question */}
      <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-6">
        <div className="flex items-start gap-2">
          {isOpen && <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-lg">AI-Graded</span>}
          <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-0.5 rounded-lg">{currentQ.points} pts</span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 leading-snug">{currentQ.question}</h3>

        {isOpen ? (
          <div className="space-y-3">
            <textarea
              value={openAnswer}
              onChange={(e) => handleOpenAnswer(e.target.value)}
              placeholder="Type your answer here..."
              rows={6}
              className="w-full p-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none resize-none text-sm text-gray-700 transition"
            />
            <p className="text-xs text-gray-400">This question will be graded by AI. Be specific and thorough.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {currentQ.options.map(opt => (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.id)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  selected === opt.id
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <span className={`font-medium text-sm ${selected === opt.id ? 'text-blue-700' : 'text-gray-700'}`}>
                  {opt.text}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Next Button */}
      <button
        disabled={!canProceed}
        onClick={handleNext}
        className={`w-full py-4 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 ${
          canProceed ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        }`}
      >
        <span>{currentIdx < questions.length - 1 ? 'Next Question' : 'Submit Exam'}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
