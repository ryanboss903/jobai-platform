'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Building2,
  PlusCircle,
  Briefcase,
  Users,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Clock,
  Eye,
  FileCheck,
} from 'lucide-react';

interface JobPosting {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string | null;
  category: string | null;
  status: string;
  createdAt: string;
  _count: {
    applications: number;
  };
}

export default function EmployerDashboard() {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const [stats, setStats] = useState({
    activeCount: 0,
    totalApplications: 0,
    totalPostings: 0,
  });
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    fetch('/api/user/me')
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const role = data?.user?.role;
        if (role === 'EMPLOYER' || role === 'ADMIN') {
          setAuthorized(true);
        } else {
          router.replace('/student');
        }
      })
      .catch(() => router.replace('/student'));
  }, [router]);

  useEffect(() => {
    if (!authorized) return;
    async function fetchEmployerData() {
      try {
        const res = await fetch('/api/jobs?employerId=me&limit=100');
        if (res.ok) {
          const data = await res.json();
          const fetchedJobs: JobPosting[] = data.jobs || [];
          setJobs(fetchedJobs);

          const activeCount = fetchedJobs.filter((j) => j.status === 'active').length;
          const totalApps = fetchedJobs.reduce((acc, j) => acc + (j._count?.applications || 0), 0);

          setStats({
            activeCount,
            totalApplications: totalApps,
            totalPostings: fetchedJobs.length,
          });
        }
      } catch (err) {
        console.error('Failed to load employer dashboard data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchEmployerData();
  }, [authorized]);

  if (!authorized) {
    return <div className="py-16 text-center text-sm font-semibold text-slate-500">Checking your workspace access…</div>;
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto py-2">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white p-6 sm:p-10 rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.15)] relative overflow-hidden space-y-4">
        <div className="relative z-10 flex items-center justify-between">
          <span className="bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold px-3.5 py-1 rounded-full flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5" />
            <span>Employer Portal</span>
          </span>
        </div>

        <div className="relative z-10 space-y-2">
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight font-display">
            Employer Dashboard
          </h1>
          <p className="text-slate-300 text-xs sm:text-base max-w-2xl leading-relaxed font-medium">
            Post entry-level opportunities directly to motivated students completing verified skill certificate paths.
          </p>
        </div>

        <div className="relative z-10 pt-2 flex flex-wrap gap-3">
          <Link
            href="/employer/jobs/new"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-6 py-3.5 rounded-xl shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-[3px] transition flex items-center gap-2 text-sm sm:text-base"
          >
            <PlusCircle className="w-5 h-5" />
            <span>Post a New Job</span>
          </Link>
          <Link
            href="/employer/jobs"
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold px-5 py-3.5 rounded-xl transition flex items-center gap-2 text-sm sm:text-base"
          >
            <Briefcase className="w-5 h-5 text-slate-300" />
            <span>Manage All Postings ({stats.totalPostings})</span>
          </Link>
        </div>

        {/* Soft Background Glow */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Summary Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center font-bold shrink-0">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{loading ? '...' : stats.activeCount}</div>
            <div className="text-xs font-bold text-slate-500">Active Job Postings</div>
          </div>
        </div>

        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center font-bold shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{loading ? '...' : stats.totalApplications}</div>
            <div className="text-xs font-bold text-slate-500">Total Applicants Received</div>
          </div>
        </div>

        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center font-bold shrink-0">
            <FileCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">100%</div>
            <div className="text-xs font-bold text-slate-500">Verified CV Applications</div>
          </div>
        </div>
      </div>

      {/* Main Active Postings Table/List */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-5">
        <div className="flex justify-between items-center flex-wrap gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-black text-slate-900 font-display">Your Active Postings</h2>
            <p className="text-xs font-medium text-slate-500">Manage listings and view candidate application matches.</p>
          </div>

          <Link
            href="/employer/jobs/new"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 text-xs shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-[3px]"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create Listing</span>
          </Link>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs font-bold text-slate-400">Loading your postings...</div>
        ) : jobs.length === 0 ? (
          <div className="py-12 text-center space-y-3 bg-[#f8f9fa] rounded-2xl border border-dashed border-slate-200">
            <Briefcase className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-sm font-extrabold text-slate-700">No active job postings yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
              Create your first job posting to start receiving verified student applications.
            </p>
            <Link
              href="/employer/jobs/new"
              className="inline-flex items-center gap-2 text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 px-4 py-2.5 rounded-xl transition"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Post Your First Job</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-3.5">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="p-4 sm:p-5 rounded-2xl border border-slate-100 hover:border-emerald-200 transition-all bg-white hover:shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                        job.status === 'active'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : job.status === 'closed'
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {job.status.toUpperCase()}
                    </span>
                    {job.category && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                        {job.category}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 hover:text-emerald-600 transition truncate">
                    {job.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {job.location} • {job.type || 'Full-time'} • Posted {new Date(job.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                  <div className="text-left sm:text-right pr-2">
                    <div className="text-xs font-black text-slate-900">{job._count?.applications || 0} applicants</div>
                    <div className="text-[10px] text-slate-400 font-medium">Applications received</div>
                  </div>

                  <Link
                    href={`/employer/jobs/${job.id}/applicants`}
                    className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-extrabold px-3.5 py-2 rounded-xl text-xs border border-emerald-200 flex items-center gap-1.5 transition"
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>View Applicants</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
