'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  Users,
  ArrowLeft,
  Briefcase,
  Sparkles,
  Calendar,
  FileText,
  Mail,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { getMatchColor } from '@/lib/job-matcher';

interface Applicant {
  id: string;
  name: string | null;
  email: string;
  avatarUrl: string | null;
}

interface Application {
  id: string;
  jobId: string;
  applicantId: string;
  cvId: string | null;
  matchScore: number | null;
  status: string; // applied, viewed, shortlisted, rejected, hired
  appliedAt: string;
  applicant: Applicant;
  job: {
    id: string;
    title: string;
    company: string;
  };
}

const STATUS_OPTIONS = [
  { value: 'applied', label: 'Applied', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  { value: 'viewed', label: 'Viewed', color: 'bg-amber-50 text-amber-700 border-amber-200' },
  { value: 'shortlisted', label: 'Shortlisted', color: 'bg-purple-50 text-purple-700 border-purple-200' },
  { value: 'rejected', label: 'Rejected', color: 'bg-rose-50 text-rose-700 border-rose-200' },
  { value: 'hired', label: 'Hired 🎉', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
];

export default function JobApplicantsPage() {
  const params = useParams();
  const jobId = params?.id as string;

  const [applications, setApplications] = useState<Application[]>([]);
  const [jobTitle, setJobTitle] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [appRes, jobRes] = await Promise.all([
          fetch(`/api/applications?jobId=${jobId}`),
          fetch(`/api/jobs/${jobId}`),
        ]);

        if (appRes.ok) {
          const appData = await appRes.json();
          setApplications(appData.applications || []);
        }

        if (jobRes.ok) {
          const jobData = await jobRes.json();
          setJobTitle(jobData.job?.title || 'Job');
        }
      } catch (err) {
        console.error('Failed to fetch applicants:', err);
      } finally {
        setLoading(false);
      }
    }

    if (jobId) {
      fetchData();
    }
  }, [jobId]);

  const handleStatusChange = async (applicationId: string, newStatus: string) => {
    setUpdatingId(applicationId);
    try {
      const res = await fetch(`/api/applications/${applicationId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setApplications((prev) =>
          prev.map((app) => (app.id === applicationId ? { ...app, status: newStatus } : app))
        );
      }
    } catch (err) {
      console.error('Failed to update status:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 py-2">
      {/* Top Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/employer/jobs"
          className="p-2 rounded-xl bg-white border border-slate-100 text-slate-500 hover:bg-slate-50 transition shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
            Applicants for {jobTitle || 'Job'}
          </h1>
          <p className="text-xs text-slate-500 font-medium">Review candidates and manage recruitment stage</p>
        </div>
      </div>

      {/* Main List */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] p-5 sm:p-6 space-y-4">
        {loading ? (
          <div className="py-16 text-center text-xs font-bold text-slate-400">Loading candidate applications...</div>
        ) : applications.length === 0 ? (
          <div className="py-16 text-center space-y-3 bg-[#f8f9fa] rounded-2xl border border-dashed border-slate-200">
            <Users className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-extrabold text-slate-700">No applications received yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
              Students will appear here as soon as they apply to this job posting.
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {applications.map((app) => {
              const matchColor = app.matchScore !== null ? getMatchColor(app.matchScore) : null;

              return (
                <div
                  key={app.id}
                  className="p-4 sm:p-5 rounded-2xl border border-slate-100 hover:border-emerald-200 bg-white transition flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center font-black text-base shrink-0">
                      {app.applicant.name ? app.applicant.name.charAt(0).toUpperCase() : 'S'}
                    </div>

                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base font-extrabold text-slate-900">
                          {app.applicant.name || 'Student Candidate'}
                        </h3>
                        {matchColor && app.matchScore !== null && (
                          <span
                            className={`text-[10px] font-black px-2 py-0.5 rounded-md border flex items-center gap-1 ${matchColor.bg} ${matchColor.text} ${matchColor.border}`}
                          >
                            <Sparkles className="w-3 h-3" />
                            {app.matchScore}% Match
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        {app.applicant.email}
                        <span className="text-slate-300">•</span>
                        Applied {new Date(app.appliedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 justify-between md:justify-end">
                    {/* Status Dropdown */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-400 hidden sm:inline">Status:</span>
                      <select
                        value={app.status}
                        onChange={(e) => handleStatusChange(app.id, e.target.value)}
                        disabled={updatingId === app.id}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-extrabold bg-[#f8f9fa] text-slate-800 outline-none focus:ring-2 focus:ring-emerald-100 cursor-pointer"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <Link
                      href={`/employer/applicants/${app.id}`}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center gap-1 shadow-sm transition"
                    >
                      <span>View CV</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
