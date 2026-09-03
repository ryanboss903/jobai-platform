'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Briefcase,
  MapPin,
  Building,
  DollarSign,
  Sparkles,
  Bookmark,
  CheckCircle2,
  FileText,
  Zap,
  Globe,
  X,
  AlertCircle,
  ChevronRight,
} from 'lucide-react';
import { getMatchColor } from '@/lib/job-matcher';

interface JobDetail {
  id: string;
  title: string;
  company: string;
  location: string;
  isRemote: boolean;
  type: string | null;
  category: string | null;
  salary: string | null;
  description: string;
  requirements: string | null;
  skills: string[] | null;
  status: string;
  createdAt: string;
}

export default function StudentJobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const jobId = params?.id as string;

  const [job, setJob] = useState<JobDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasCv, setHasCv] = useState<boolean>(false);
  const [cvName, setCvName] = useState<string>('');
  const [alreadyApplied, setAlreadyApplied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [matchScore, setMatchScore] = useState<number | null>(null);
  const [matchReasons, setMatchReasons] = useState<string[]>([]);

  // Confirmation modal state
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    async function loadDetail() {
      try {
        const [jobRes, cvRes, appsRes, savedRes, matchRes] = await Promise.all([
          fetch(`/api/jobs/${jobId}`),
          fetch('/api/cv'),
          fetch('/api/applications'),
          fetch('/api/saved-jobs'),
          fetch('/api/jobs/match'),
        ]);

        if (jobRes.ok) {
          const data = await jobRes.json();
          setJob(data.job || null);
        }

        if (cvRes.ok) {
          const cvData = await cvRes.json();
          if (cvData.cv) {
            setHasCv(true);
            const content = cvData.cv.jsonContent;
            setCvName(content?.personal?.name || 'Job AI CV');
          } else {
            setHasCv(false);
          }
        }

        if (appsRes.ok) {
          const appsData = await appsRes.json();
          const userApps: Array<{ jobId: string }> = appsData.applications || [];
          setAlreadyApplied(userApps.some((a) => a.jobId === jobId));
        }

        if (savedRes.ok) {
          const savedData = await savedRes.json();
          const ids: string[] = savedData.savedJobIds || [];
          setIsSaved(ids.includes(jobId));
        }

        if (matchRes.ok) {
          const mData = await matchRes.json();
          const allScored: Array<{ id: string; matchScore: number; matchReasons: string[] }> = [
            ...(mData.recommended || []),
            ...(mData.others || []),
          ];
          const found = allScored.find((j) => j.id === jobId);
          if (found) {
            setMatchScore(found.matchScore);
            setMatchReasons(found.matchReasons || []);
          }
        }
      } catch (err) {
        console.error('Failed to load job details:', err);
      } finally {
        setLoading(false);
      }
    }

    if (jobId) {
      loadDetail();
    }
  }, [jobId]);

  const toggleBookmark = async () => {
    const prev = isSaved;
    setIsSaved(!prev);

    try {
      if (prev) {
        await fetch(`/api/saved-jobs?jobId=${jobId}`, { method: 'DELETE' });
      } else {
        await fetch('/api/saved-jobs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jobId }),
        });
      }
    } catch (err) {
      console.error('Failed to toggle bookmark:', err);
      setIsSaved(prev);
    }
  };

  const handleApplyClick = () => {
    if (!hasCv) {
      router.push('/student/cv');
      return;
    }
    setShowConfirmModal(true);
  };

  const handleConfirmApplication = async () => {
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId,
          matchScore: matchScore || 50,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to submit application');
      }

      setApplySuccess(true);
      setAlreadyApplied(true);
      setShowConfirmModal(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Application submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="py-20 text-center text-xs font-bold text-slate-400">Loading opportunity details...</div>;
  }

  if (!job) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <h2 className="text-lg font-bold text-slate-700">Job posting not found</h2>
        <Link href="/student/jobs" className="text-xs font-extrabold text-blue-600 hover:underline">
          Return to jobs directory
        </Link>
      </div>
    );
  }

  const matchColor = matchScore !== null ? getMatchColor(matchScore) : null;

  return (
    <div className="max-w-3xl mx-auto space-y-6 py-2">
      {/* Back button & bookmark */}
      <div className="flex items-center justify-between">
        <Link
          href="/student/jobs"
          className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition inline-flex items-center gap-1 text-xs font-extrabold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Jobs</span>
        </Link>

        <button
          onClick={toggleBookmark}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition ${
            isSaved
              ? 'bg-blue-50 border-blue-200 text-blue-600'
              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-blue-600' : ''}`} />
          <span>{isSaved ? 'Saved' : 'Save Job'}</span>
        </button>
      </div>

      {/* Main Detail Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-black text-2xl shadow-md shrink-0">
              {job.company.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                {job.isRemote && (
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-100">
                    Remote
                  </span>
                )}
                {job.category && (
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold">
                    {job.category}
                  </span>
                )}
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900">{job.title}</h1>
              <p className="text-sm font-extrabold text-slate-600 flex items-center gap-1.5 mt-0.5">
                <Building className="w-4 h-4 text-slate-400" />
                {job.company}
              </p>
            </div>
          </div>

          {matchColor && matchScore !== null && (
            <div className={`p-3 rounded-2xl border text-right ${matchColor.bg} ${matchColor.border}`}>
              <div className={`text-lg font-black ${matchColor.text} flex items-center gap-1 justify-end`}>
                <Zap className="w-4 h-4" />
                {matchScore}%
              </div>
              <div className="text-[10px] font-bold text-slate-500">{matchColor.label}</div>
            </div>
          )}
        </div>

        {/* Key Info Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl text-xs font-medium">
          <div>
            <span className="text-slate-400 block">Location</span>
            <span className="text-slate-900 font-extrabold">{job.location}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Salary</span>
            <span className="text-slate-900 font-extrabold">{job.salary || 'Competitive'}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Job Type</span>
            <span className="text-slate-900 font-extrabold">{job.type || 'Full-time'}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Posted</span>
            <span className="text-slate-900 font-extrabold">{new Date(job.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        {/* AI Reasons Banner if match reasons exist */}
        {matchReasons.length > 0 && (
          <div className="p-3.5 rounded-2xl bg-blue-50/80 border border-blue-100 space-y-1.5">
            <span className="text-xs font-extrabold text-blue-950 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-blue-600" />
              Why you're a fit for this role
            </span>
            <ul className="text-xs text-blue-900 space-y-1 font-medium pl-5 list-disc">
              {matchReasons.map((reason, idx) => (
                <li key={idx}>{reason}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Primary Apply CTA */}
        <div className="pt-2">
          {alreadyApplied || applySuccess ? (
            <div className="w-full py-3.5 px-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-black text-sm flex items-center justify-center gap-2 shadow-xs">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Application Submitted with Job AI CV!</span>
            </div>
          ) : (
            <button
              onClick={handleApplyClick}
              className={`w-full py-4 px-6 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-lg transition-all ${
                !hasCv
                  ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-500/20'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-blue-500/30'
              }`}
            >
              {!hasCv ? (
                <>
                  <FileText className="w-5 h-5" />
                  <span>Build your CV to apply</span>
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" />
                  <span>1-Click Apply with Job AI CV</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Description & Requirements */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">Role Overview</h3>
          <p className="text-sm text-slate-800 leading-relaxed font-medium whitespace-pre-line">
            {job.description}
          </p>
        </div>

        {job.requirements && (
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">Requirements &amp; Qualifications</h3>
            <p className="text-sm text-slate-800 leading-relaxed font-medium whitespace-pre-line">
              {job.requirements}
            </p>
          </div>
        )}

        {(() => {
          let skillsList: string[] = [];
          if (Array.isArray(job.skills)) {
            skillsList = job.skills;
          } else if (typeof job.skills === 'string') {
            try {
              skillsList = JSON.parse(job.skills);
            } catch {
              skillsList = [];
            }
          }

          if (skillsList.length === 0) return null;

          return (
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skillsList.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-extrabold border border-blue-100 flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })()}
      </div>

      {/* Confirmation Modal before submitting Application */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <Zap className="w-4 h-4" />
                </div>
                <h3 className="text-base font-black text-slate-900">Confirm Application</h3>
              </div>
              <button
                onClick={() => setShowConfirmModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                {errorMsg}
              </div>
            )}

            <div className="space-y-3 text-xs">
              <p className="text-slate-600 font-medium">
                You are about to apply for <span className="font-extrabold text-slate-900">{job.title}</span> at{' '}
                <span className="font-extrabold text-slate-900">{job.company}</span>.
              </p>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Attached Document</span>
                <div className="flex items-center gap-2 text-slate-900 font-extrabold text-xs">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span>{cvName || 'Verified Job AI CV'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                disabled={submitting}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmApplication}
                disabled={submitting}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md shadow-blue-500/20 transition disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Confirm & Apply Now'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
