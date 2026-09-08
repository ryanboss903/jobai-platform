'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  PlusCircle,
  Users,
  MapPin,
  Clock,
  Ban,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

interface JobPosting {
  id: string;
  title: string;
  company: string;
  location: string;
  isRemote: boolean;
  type: string | null;
  category: string | null;
  salary: string | null;
  status: string;
  createdAt: string;
  _count: {
    applications: number;
  };
}

export default function EmployerJobsPage() {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/jobs?employerId=me&limit=100');
      if (res.ok) {
        const data = await res.json();
        setJobs(data.jobs || []);
      }
    } catch (err) {
      console.error('Failed to load employer jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleToggleStatus = async (jobId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'closed' : 'active';
    setUpdatingId(jobId);
    try {
      const res = await fetch(`/api/jobs/${jobId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setJobs((prev) =>
          prev.map((j) => (j.id === jobId ? { ...j, status: newStatus } : j))
        );
      }
    } catch (err) {
      console.error('Failed to update job status:', err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 py-2">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/employer"
            className="p-2 rounded-xl bg-white border border-slate-100 text-slate-500 hover:bg-slate-50 transition shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-display">Manage Job Postings</h1>
            <p className="text-xs text-slate-500 font-medium">View, edit, or close your published listings</p>
          </div>
        </div>

        <Link
          href="/employer/jobs/new"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-5 py-2.5 rounded-xl transition flex items-center justify-center gap-2 text-xs shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-[3px]"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Post a New Job</span>
        </Link>
      </div>

      {/* Main List */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] p-5 sm:p-6 space-y-4">
        {loading ? (
          <div className="py-16 text-center text-xs font-bold text-slate-400">Loading postings...</div>
        ) : jobs.length === 0 ? (
          <div className="py-16 text-center space-y-3 bg-[#f8f9fa] rounded-2xl border border-dashed border-slate-200">
            <Briefcase className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-extrabold text-slate-700">No job postings created yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
              Start by creating your first entry-level job opportunity for certified students.
            </p>
            <Link
              href="/employer/jobs/new"
              className="inline-flex items-center gap-2 text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 rounded-xl transition shadow-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create Your First Listing</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-3.5">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="p-5 rounded-2xl border border-slate-100 hover:border-emerald-200 bg-white transition flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                        job.status === 'active'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : job.status === 'closed'
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      {job.status === 'active' ? '● ACTIVE' : job.status === 'closed' ? '✕ CLOSED' : 'DRAFT'}
                    </span>
                    {job.isRemote && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                        Remote
                      </span>
                    )}
                    {job.category && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                        {job.category}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900">{job.title}</h3>

                  <div className="flex items-center gap-3 text-xs text-slate-500 font-medium flex-wrap">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {job.location}
                    </span>
                    {job.salary && <span>• {job.salary}</span>}
                    <span>• Created {new Date(job.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 flex-wrap">
                  <Link
                    href={`/employer/jobs/${job.id}/applicants`}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-extrabold border border-emerald-200 transition"
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>Applicants ({job._count?.applications || 0})</span>
                  </Link>

                  <button
                    onClick={() => handleToggleStatus(job.id, job.status)}
                    disabled={updatingId === job.id}
                    className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition ${
                      job.status === 'active'
                        ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200'
                        : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {updatingId === job.id
                      ? 'Updating...'
                      : job.status === 'active'
                      ? 'Close Posting'
                      : 'Reopen Posting'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
