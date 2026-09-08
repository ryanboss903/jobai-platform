'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FileCheck,
  Building,
  MapPin,
  Clock,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  AlertCircle,
  Eye,
  Award,
} from 'lucide-react';

interface ApplicationItem {
  id: string;
  jobId: string;
  applicantId: string;
  cvId: string | null;
  matchScore: number | null;
  status: string;
  appliedAt: string;
  job: {
    id: string;
    title: string;
    company: string;
    location: string;
    isRemote: boolean;
    category: string | null;
    status: string;
  };
}

const STATUS_CONFIG: Record<
  string,
  { label: string; bg: string; text: string; border: string; desc: string }
> = {
  applied: {
    label: 'Applied',
    bg: 'bg-emerald-50',
    text: 'text-emerald-800',
    border: 'border-emerald-200',
    desc: 'Application submitted to employer',
  },
  viewed: {
    label: 'Viewed',
    bg: 'bg-amber-50',
    text: 'text-amber-800',
    border: 'border-amber-200',
    desc: 'Employer has reviewed your application',
  },
  shortlisted: {
    label: 'Shortlisted 🎉',
    bg: 'bg-purple-50',
    text: 'text-purple-800',
    border: 'border-purple-200',
    desc: 'Selected for interview / next round',
  },
  rejected: {
    label: 'Not Selected',
    bg: 'bg-rose-50',
    text: 'text-rose-800',
    border: 'border-rose-200',
    desc: 'Employer has closed this application',
  },
  hired: {
    label: 'Hired! 🚀',
    bg: 'bg-emerald-50',
    text: 'text-emerald-800',
    border: 'border-emerald-200',
    desc: 'Congratulations! Job offer extended',
  },
};

export default function StudentApplicationsPage() {
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchApplications() {
      try {
        const res = await fetch('/api/applications');
        if (res.ok) {
          const data = await res.json();
          setApplications(data.applications || []);
        }
      } catch (err) {
        console.error('Failed to load applications:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchApplications();
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-2">
      {/* Top Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.04)] flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-display">My Applications</h1>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Track the status of your submitted job applications in real-time.
          </p>
        </div>

        <Link
          href="/student/jobs"
          className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow-tactile-emerald transition-all flex items-center gap-1.5 active:translate-y-0.5"
        >
          <Briefcase className="w-4 h-4" />
          <span>Browse More Jobs</span>
        </Link>
      </div>

      {/* Main Applications List */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.04)] p-6 space-y-4">
        {loading ? (
          <div className="py-20 text-center text-xs font-bold text-slate-400 font-display">
            <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            Loading your applications...
          </div>
        ) : applications.length === 0 ? (
          <div className="py-16 text-center space-y-4 bg-slate-50/60 rounded-3xl border border-dashed border-slate-200 p-8">
            <div className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
              <FileCheck className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-slate-900 font-display">No applications submitted yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
                Browse our verified job directory and apply with 1-click using your Job AI CV.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/student/jobs"
                className="inline-flex items-center gap-2 text-xs font-black text-white bg-emerald-600 hover:bg-emerald-500 px-6 py-3.5 rounded-2xl transition-all shadow-tactile-emerald active:translate-y-0.5"
              >
                <Briefcase className="w-4 h-4" />
                <span>Browse Active Jobs</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-3.5">
            {applications.map((app) => {
              const statusCfg = STATUS_CONFIG[app.status] || STATUS_CONFIG.applied;

              return (
                <div
                  key={app.id}
                  className="p-6 rounded-3xl border border-slate-100 hover:border-emerald-200 bg-white shadow-[0_3px_15px_rgba(0,0,0,0.03)] hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-2 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-[10px] font-black px-3 py-0.5 rounded-full border ${statusCfg.bg} ${statusCfg.text} ${statusCfg.border} font-display`}
                      >
                        {statusCfg.label}
                      </span>
                      {app.job.isRemote && (
                        <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full">
                          Remote
                        </span>
                      )}
                    </div>

                    <Link
                      href={`/student/jobs/${app.job.id}`}
                      className="text-base font-black text-slate-900 hover:text-emerald-700 transition block truncate font-display"
                    >
                      {app.job.title}
                    </Link>

                    <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-slate-400" />
                      {app.job.company}
                      <span className="text-slate-300">•</span>
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {app.job.location}
                      <span className="text-slate-300">•</span>
                      Applied {new Date(app.appliedAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 justify-between md:justify-end">
                    <div className="text-left md:text-right">
                      <div className="text-[11px] font-bold text-slate-500">{statusCfg.desc}</div>
                    </div>

                    <Link
                      href={`/student/jobs/${app.job.id}`}
                      className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-slate-900 font-black text-xs flex items-center gap-1 transition-all shadow-tactile active:translate-y-0.5"
                    >
                      <span>View Job</span>
                      <ArrowRight className="w-3.5 h-3.5" />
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
