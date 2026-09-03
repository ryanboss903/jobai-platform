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
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    desc: 'Application submitted to employer',
  },
  viewed: {
    label: 'Viewed',
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    desc: 'Employer has reviewed your application',
  },
  shortlisted: {
    label: 'Shortlisted 🎉',
    bg: 'bg-purple-50',
    text: 'text-purple-700',
    border: 'border-purple-200',
    desc: 'You are selected for interview / next round',
  },
  rejected: {
    label: 'Not Selected',
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    border: 'border-rose-200',
    desc: 'Employer has closed this application',
  },
  hired: {
    label: 'Hired! 🚀',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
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
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">My Applications</h1>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Track the status of your submitted job applications in real-time.
          </p>
        </div>

        <Link
          href="/student/jobs"
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md shadow-blue-500/20 transition flex items-center gap-1.5"
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Browse More Jobs</span>
        </Link>
      </div>

      {/* Main Applications List */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-4">
        {loading ? (
          <div className="py-16 text-center text-xs font-bold text-slate-400">Loading your applications...</div>
        ) : applications.length === 0 ? (
          /* Honest Empty State */
          <div className="py-16 text-center space-y-4 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto shadow-xs">
              <FileCheck className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-slate-800">No applications submitted yet</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
                Browse our verified job directory and apply with 1-click using your PATHFWD CV.
              </p>
            </div>
            <Link
              href="/student/jobs"
              className="inline-flex items-center gap-2 text-xs font-extrabold text-white bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-xl transition shadow-md shadow-blue-500/20"
            >
              <Briefcase className="w-4 h-4" />
              <span>Browse Active Jobs</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-3.5">
            {applications.map((app) => {
              const statusCfg = STATUS_CONFIG[app.status] || STATUS_CONFIG.applied;

              return (
                <div
                  key={app.id}
                  className="p-5 rounded-2xl border border-slate-200/80 hover:border-blue-200 bg-white transition flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-2 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${statusCfg.bg} ${statusCfg.text} ${statusCfg.border}`}
                      >
                        {statusCfg.label}
                      </span>
                      {app.job.isRemote && (
                        <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md">
                          Remote
                        </span>
                      )}
                    </div>

                    <Link
                      href={`/student/jobs/${app.job.id}`}
                      className="text-base font-extrabold text-slate-900 hover:text-blue-600 transition block truncate"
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
                      <div className="text-[11px] font-bold text-slate-600">{statusCfg.desc}</div>
                    </div>

                    <Link
                      href={`/student/jobs/${app.job.id}`}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs flex items-center gap-1 transition"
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
