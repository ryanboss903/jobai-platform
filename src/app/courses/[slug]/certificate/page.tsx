'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { 
  Award, 
  ArrowLeft, 
  Printer, 
  Download,
  CheckCircle2, 
  XCircle, 
  Clock, 
  BookOpen, 
  FileText, 
  GraduationCap, 
  AlertTriangle,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  HelpCircle
} from 'lucide-react';
import CertificateTemplate from '@/components/CertificateTemplate';
import FullScreenCertViewer from '@/components/FullScreenCertViewer';

interface Certificate {
  id: string;
  certificateNumber: string;
  averageScore: number;
  quizScores: number[];
  finalExamScore: number | null;
  issuedAt: string;
}

interface MissingLesson {
  id: string;
  title: string;
  order: number;
}

interface MissingQuiz {
  lessonId: string;
  lessonTitle: string;
  order: number;
  score: number | null;
  passed: boolean;
}

interface EligibilityData {
  progressPercentage: number;
  isEligibleForCertificate: boolean;
  totalLessons: number;
  completedLessonsCount: number;
  allLessonsCompleted: boolean;
  missingLessons: MissingLesson[];
  totalQuizzes: number;
  passedQuizzesCount: number;
  allQuizzesPassed: boolean;
  missingQuizzes: MissingQuiz[];
  quizScores: number[];
  finalExam: {
    hasFinalExam: boolean;
    examId?: string;
    title?: string;
    passingScore: number;
    attempted: boolean;
    passed: boolean;
    score: number | null;
  };
  averageScore: number | null;
  requiredAverageScore: number;
  meetsScoreRequirement: boolean;
  actionableMessages: string[];
}

export default function CertificatePage() {
  const { slug } = useParams() as { slug: string };
  const { user } = useUser();
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [eligibility, setEligibility] = useState<EligibilityData | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [showFullScreen, setShowFullScreen] = useState(false);
  const [notification, setNotification] = useState<{ type: 'error' | 'success'; message: string; details?: string[] } | null>(null);
  const [courseTitle, setCourseTitle] = useState('');

  const loadData = async () => {
    try {
      const res = await fetch(`/api/courses/${slug}/certificate`);
      if (res.ok) {
        const d = await res.json();
        setCertificate(d.certificate);
        setEligibility(d.eligibility);
        if (d.courseTitle) setCourseTitle(d.courseTitle);
      }
    } catch (err) {
      console.error('Error loading certificate data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();

    fetch(`/api/courses/${slug}`)
      .then(r => r.json())
      .then(d => {
        if (d.course?.title) setCourseTitle(d.course.title);
      })
      .catch(() => {});
  }, [slug]);

  const handleGenerate = async () => {
    setGenerating(true);
    setNotification(null);
    try {
      const res = await fetch(`/api/courses/${slug}/certificate`, { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.certificate) {
        setCertificate(data.certificate);
        setEligibility(data.eligibility);
        setNotification({
          type: 'success',
          message: '🎉 Congratulations! Your official certificate has been generated successfully!',
        });
      } else {
        if (data.eligibility) {
          setEligibility(data.eligibility);
        }
        setNotification({
          type: 'error',
          message: data.message || 'Certificate requirements are not yet satisfied.',
          details: data.actionableMessages || [],
        });
      }
    } catch {
      setNotification({
        type: 'error',
        message: 'Failed to verify certificate eligibility. Please try again.',
      });
    } finally {
      setGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-4">
        <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-slate-500 text-xs font-bold font-display">Verifying course criteria &amp; certificate status...</p>
      </div>
    );
  }

  const recipientName = user?.fullName || user?.firstName || 'Learner';

  // ─── IF CERTIFICATE EARNED: RENDER OFFICIAL TEMPLATE & ACTIONS ───
  if (certificate) {
    const issuedDate = new Date(certificate.issuedAt).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });

    return (
      <div className="max-w-4xl mx-auto space-y-6 py-4">
        {/* Navigation & Print Actions */}
        <div className="flex items-center justify-between print:hidden">
          <Link 
            href={`/courses/${slug}`} 
            className="inline-flex items-center gap-2 text-slate-600 hover:text-emerald-700 text-xs font-bold transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Course
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/certificates"
              className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-800 text-xs font-black shadow-tactile transition-all active:translate-y-0.5"
            >
              All My Certificates
            </Link>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black py-2.5 px-6 rounded-2xl text-xs transition-all shadow-tactile-emerald active:translate-y-0.5"
            >
              <Printer className="w-4 h-4" /> Print / Save PDF
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-black py-2.5 px-6 rounded-2xl text-xs transition-all shadow-sm active:translate-y-0.5"
            >
              <Download className="w-4 h-4" /> Download PDF
            </button>
          </div>
        </div>

        {/* Success Alert Banner */}
        <div className="bg-emerald-50 border border-emerald-200/80 rounded-3xl p-5 flex items-center justify-between flex-wrap gap-4 print:hidden shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-tactile-emerald">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-black text-emerald-950 font-display">Official Certificate Verified &amp; Issued</p>
              <p className="text-[11px] text-emerald-800 font-medium">Certificate ID: {certificate.certificateNumber} • Overall Score: {certificate.averageScore}%</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFullScreen(true)}
              className="text-xs font-black text-emerald-800 hover:text-emerald-950 underline"
            >
              View Full Screen
            </button>
            <button
              onClick={handlePrint}
              className="text-xs font-black text-emerald-800 hover:text-emerald-950 underline"
            >
              Print PDF
            </button>
          </div>
        </div>

        {/* Certificate Preview — scrollable on mobile */}
        <div className="certificate-preview-scroll w-full overflow-x-auto pb-3 print:hidden">
          <div className="min-w-[900px]">
            <CertificateTemplate
              recipientName={recipientName}
              courseTitle={courseTitle || 'Job Market Readiness Essentials'}
              issuedDate={issuedDate}
              certificateNumber={certificate.certificateNumber}
              averageScore={certificate.averageScore}
              quizScores={certificate.quizScores}
              finalExamScore={certificate.finalExamScore}
            />
          </div>
        </div>

        {/* Full Screen Viewer */}
        {showFullScreen && (
          <FullScreenCertViewer
            recipientName={recipientName}
            courseTitle={courseTitle || 'Job Market Readiness Essentials'}
            issuedDate={issuedDate}
            certificateNumber={certificate.certificateNumber}
            averageScore={certificate.averageScore}
            quizScores={certificate.quizScores}
            finalExamScore={certificate.finalExamScore}
            onClose={() => setShowFullScreen(false)}
          />
        )}
      </div>
    );
  }

  // ─── IF NOT YET EARNED: INTERACTIVE ELIGIBILITY CHECKLIST & NOTIFICATIONS ───
  const e = eligibility;
  const lessonsDone = e?.allLessonsCompleted ?? false;
  const quizzesDone = e?.allQuizzesPassed ?? false;
  const examDone = e?.finalExam.passed ?? false;
  const scoreDone = e?.meetsScoreRequirement ?? false;

  const completedCount = [lessonsDone, quizzesDone, examDone, scoreDone].filter(Boolean).length;

  return (
    <div className="max-w-3xl mx-auto space-y-6 py-6 print:hidden">
      
      {/* Back button */}
      <Link 
        href={`/courses/${slug}`} 
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-emerald-700 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Course Overview
      </Link>

      {/* Header Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.05)] space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60 text-xs font-black">
            <Award className="w-4 h-4 text-emerald-600" />
            <span>Official Credential Verification</span>
          </div>
          <span className="text-xs font-black text-slate-600 font-display">
            {completedCount} of 4 Criteria Satisfied
          </span>
        </div>

        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 font-display">
            Certificate Eligibility Checklist
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
            To earn your accredited Silicon Village &amp; Job AI certificate for <strong>{courseTitle || 'this course'}</strong>, you must complete all lessons, pass all quizzes, pass the final exam, and maintain an overall average score of at least 50%.
          </p>
        </div>

        {/* Live Criteria Progress bar */}
        <div className="pt-2 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-black text-slate-700">
            <span>Overall Verification Progress</span>
            <span className="font-display">{e?.progressPercentage || 0}% Complete</span>
          </div>
          <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200 p-0.5">
            <div 
              className="h-full bg-emerald-600 rounded-full transition-all duration-500 shadow-sm" 
              style={{ width: `${e?.progressPercentage || 0}%` }} 
            />
          </div>
        </div>
      </div>

      {/* Notification / Toast Banner */}
      {notification && (
        <div className={`p-4 sm:p-5 rounded-3xl border text-xs sm:text-sm space-y-2 animate-fade-in ${
          notification.type === 'error'
            ? 'bg-rose-50 border-rose-200 text-rose-900'
            : 'bg-emerald-50 border-emerald-200 text-emerald-900'
        }`}>
          <div className="flex items-start gap-2.5 font-black font-display">
            {notification.type === 'error' ? (
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            )}
            <span>{notification.message}</span>
          </div>

          {notification.details && notification.details.length > 0 && (
            <ul className="pl-7 list-disc space-y-1 font-semibold text-xs text-rose-800">
              {notification.details.map((msg, i) => (
                <li key={i}>{msg}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* 4 Interactive Requirements Cards */}
      <div className="space-y-3.5">
        <h2 className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5 font-display">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Accreditation Verification Checklist (4 Milestones)</span>
        </h2>

        {/* Criterion 1: Lessons */}
        <div className={`p-5 rounded-3xl border shadow-xs transition-all space-y-3 ${
          lessonsDone 
            ? 'bg-white border-emerald-300 shadow-[0_2px_15px_rgba(22,163,74,0.06)]'
            : 'bg-white border-slate-200 text-slate-900'
        }`}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3.5">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-xs shrink-0 shadow-sm ${
                lessonsDone ? 'bg-emerald-600 text-white shadow-tactile-emerald' : 'bg-slate-100 text-slate-600'
              }`}>
                {lessonsDone ? <CheckCircle2 className="w-5 h-5" /> : '1'}
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-black text-slate-900 font-display">1. Complete All Curriculum Lessons</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    lessonsDone ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {e?.completedLessonsCount || 0}/{e?.totalLessons || 0} Finished
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  {lessonsDone 
                    ? 'All lessons have been completed!' 
                    : 'You must read and complete every curriculum module.'}
                </p>
              </div>
            </div>

            {lessonsDone ? (
              <span className="text-xs font-black text-emerald-700 flex items-center gap-1 shrink-0 font-display">
                <CheckCircle2 className="w-4 h-4" /> Completed
              </span>
            ) : (
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200 shrink-0">
                Action Required
              </span>
            )}
          </div>

          {!lessonsDone && e?.missingLessons && e.missingLessons.length > 0 && (
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Remaining Lessons to Finish:</p>
              <div className="space-y-1.5">
                {e.missingLessons.map(l => (
                  <Link
                    key={l.id}
                    href={`/courses/${slug}/lessons/${l.id}`}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-emerald-50/40 border border-slate-200 text-xs font-bold text-slate-800 transition"
                  >
                    <span>Module {l.order}: {l.title}</span>
                    <span className="text-emerald-700 flex items-center gap-1 font-black">
                      Complete Lesson <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Criterion 2: Quizzes */}
        <div className={`p-5 rounded-3xl border shadow-xs transition-all space-y-3 ${
          quizzesDone 
            ? 'bg-white border-emerald-300 shadow-[0_2px_15px_rgba(22,163,74,0.06)]'
            : 'bg-white border-slate-200 text-slate-900'
        }`}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3.5">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-xs shrink-0 shadow-sm ${
                quizzesDone ? 'bg-emerald-600 text-white shadow-tactile-emerald' : 'bg-slate-100 text-slate-600'
              }`}>
                {quizzesDone ? <CheckCircle2 className="w-5 h-5" /> : '2'}
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-black text-slate-900 font-display">2. Pass All Module Quizzes (50%+ Score)</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    quizzesDone ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {e?.passedQuizzesCount || 0}/{e?.totalQuizzes || 0} Passed
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  {quizzesDone 
                    ? 'All module quizzes passed with 50% or higher!' 
                    : 'Every module quiz must be completed with at least 50% score.'}
                </p>
              </div>
            </div>

            {quizzesDone ? (
              <span className="text-xs font-black text-emerald-700 flex items-center gap-1 shrink-0 font-display">
                <CheckCircle2 className="w-4 h-4" /> Completed
              </span>
            ) : (
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200 shrink-0">
                Action Required
              </span>
            )}
          </div>

          {!quizzesDone && e?.missingQuizzes && e.missingQuizzes.length > 0 && (
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Quizzes Needing Completion or Retake:</p>
              <div className="space-y-1.5">
                {e.missingQuizzes.map(q => (
                  <Link
                    key={q.lessonId}
                    href={`/courses/${slug}/lessons/${q.lessonId}/quiz`}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-emerald-50/40 border border-slate-200 text-xs font-bold text-slate-800 transition"
                  >
                    <span>
                      Quiz for Module {q.order} ({q.lessonTitle})
                      {q.score !== null && (
                        <span className="ml-2 text-amber-700 font-bold">(Current: {q.score}%)</span>
                      )}
                    </span>
                    <span className="text-emerald-700 flex items-center gap-1 font-black">
                      {q.score !== null ? 'Retake Quiz' : 'Take Quiz'} <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Criterion 3: Final Examination */}
        <div className={`p-5 rounded-3xl border shadow-xs transition-all space-y-3 ${
          examDone 
            ? 'bg-white border-emerald-300 shadow-[0_2px_15px_rgba(22,163,74,0.06)]'
            : 'bg-white border-slate-200 text-slate-900'
        }`}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3.5">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-xs shrink-0 shadow-sm ${
                examDone ? 'bg-emerald-600 text-white shadow-tactile-emerald' : 'bg-slate-100 text-slate-600'
              }`}>
                {examDone ? <CheckCircle2 className="w-5 h-5" /> : '3'}
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-black text-slate-900 font-display">3. Take &amp; Pass the Course Final Exam</h3>
                  {e?.finalExam?.score !== null && e?.finalExam?.score !== undefined && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      examDone ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      Score: {e?.finalExam?.score}%
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  {examDone 
                    ? `Final examination passed (${e?.finalExam?.score}%)!` 
                    : 'A proctored assessment covering all course topics with 50% passing threshold.'}
                </p>
              </div>
            </div>

            {examDone ? (
              <span className="text-xs font-black text-emerald-700 flex items-center gap-1 shrink-0 font-display">
                <CheckCircle2 className="w-4 h-4" /> Passed ✓
              </span>
            ) : (
              <Link
                href={`/courses/${slug}/final-exam`}
                className="text-xs font-black bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl transition-all shadow-tactile-emerald flex items-center gap-1 shrink-0 active:translate-y-0.5"
              >
                <span>{e?.finalExam.attempted ? 'Retake Exam' : 'Take Exam'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Criterion 4: Combined Average Score */}
        <div className={`p-5 rounded-3xl border shadow-xs transition-all space-y-3 ${
          scoreDone 
            ? 'bg-white border-emerald-300 shadow-[0_2px_15px_rgba(22,163,74,0.06)]'
            : 'bg-white border-slate-200 text-slate-900'
        }`}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3.5">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-xs shrink-0 shadow-sm ${
                scoreDone ? 'bg-emerald-600 text-white shadow-tactile-emerald' : 'bg-slate-100 text-slate-600'
              }`}>
                {scoreDone ? <CheckCircle2 className="w-5 h-5" /> : '4'}
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-black text-slate-900 font-display">4. Combined Score Average (50%+ Minimum)</h3>
                  {e?.averageScore !== null && e?.averageScore !== undefined && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      scoreDone ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      Current: {e?.averageScore}%
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 font-medium">
                  {scoreDone 
                    ? `Your combined average across quizzes and exam is ${e?.averageScore}% (exceeds 50% requirement)!` 
                    : e?.averageScore !== null && e?.averageScore !== undefined
                    ? `Your average is currently ${e?.averageScore}%. You need at least 50% across quizzes and exam.`
                    : 'Calculated once quizzes and the final exam are attempted.'}
                </p>
              </div>
            </div>

            {scoreDone ? (
              <span className="text-xs font-black text-emerald-700 flex items-center gap-1 shrink-0 font-display">
                <CheckCircle2 className="w-4 h-4" /> Qualified
              </span>
            ) : (
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200 shrink-0">
                {e?.averageScore !== null ? 'Needs 50%+' : 'Pending Scores'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="p-6 sm:p-8 bg-white rounded-3xl border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.05)] text-center space-y-4">
        <div className="space-y-1">
          <h3 className="font-black text-base text-slate-900 font-display">
            {completedCount === 4 ? 'All Criteria Met!' : 'Almost There! Complete Pending Milestones'}
          </h3>
          <p className="text-xs text-slate-500">
            {completedCount === 4 
              ? 'Click below to verify and generate your official printable certificate.' 
              : 'Work through the missing modules, quizzes, or exam above to unlock your certificate.'}
          </p>
        </div>

        <button
          onClick={handleGenerate}
          disabled={generating}
          className={`px-8 py-4 rounded-2xl text-xs font-black transition-all shadow-sm ${
            completedCount === 4 
              ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-[0_4px_0_#b45309] active:translate-y-0.5 cursor-pointer'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-tactile-emerald active:translate-y-0.5 cursor-pointer'
          } disabled:opacity-50`}
        >
          {generating ? 'Verifying with System...' : completedCount === 4 ? 'Generate My Certificate Now' : 'Check & Verify Eligibility'}
        </button>
      </div>

    </div>
  );
}
