'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  Mail,
  User,
  Briefcase,
  Zap,
  Calendar,
  ExternalLink,
  CheckCircle2,
  FileText,
  Building2,
} from 'lucide-react';
import CVDocumentView from '@/components/CVDocumentView';
import { CVData } from '@/app/student/cv/page';
import { getMatchColor } from '@/lib/job-matcher';

interface ApplicationDetail {
  id: string;
  jobId: string;
  applicantId: string;
  cvId: string | null;
  matchScore: number | null;
  status: string;
  appliedAt: string;
  applicant: {
    id: string;
    name: string | null;
    email: string;
    avatarUrl: string | null;
    bio: string | null;
    targetRole: string | null;
    cv: {
      jsonContent: unknown;
      templateChoice: string;
    } | null;
  };
  job: {
    id: string;
    title: string;
    company: string;
    location: string;
  };
}

const STATUS_OPTIONS = [
  { value: 'applied', label: 'Applied' },
  { value: 'viewed', label: 'Viewed' },
  { value: 'shortlisted', label: 'Shortlisted' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'hired', label: 'Hired 🎉' },
];

export default function ApplicantDetailPage() {
  const params = useParams();
  const applicationId = params?.id as string;

  const [application, setApplication] = useState<ApplicationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    async function fetchDetail() {
      try {
        const res = await fetch(`/api/applications/${applicationId}`);
        if (res.ok) {
          const data = await res.json();
          setApplication(data.application || null);
        }
      } catch (err) {
        console.error('Failed to fetch applicant detail:', err);
      } finally {
        setLoading(false);
      }
    }

    if (applicationId) {
      fetchDetail();
    }
  }, [applicationId]);

  const handleStatusChange = async (newStatus: string) => {
    if (!application) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/applications/${applicationId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setApplication({ ...application, status: newStatus });
      }
    } catch (err) {
      console.error('Failed to update application status:', err);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return <div className="py-20 text-center text-xs font-bold text-slate-400">Loading applicant details...</div>;
  }

  if (!application) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <h2 className="text-lg font-bold text-slate-700">Applicant record not found</h2>
        <Link href="/employer/jobs" className="text-xs font-extrabold text-emerald-600 hover:underline">
          Return to postings
        </Link>
      </div>
    );
  }

  const cvData = application.applicant.cv?.jsonContent as CVData | null;
  const matchColor = application.matchScore !== null ? getMatchColor(application.matchScore) : null;

  return (
    <div className="max-w-5xl mx-auto space-y-6 py-2">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 sm:p-6 rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        <div className="flex items-center gap-3">
          <Link
            href={`/employer/jobs/${application.job.id}/applicants`}
            className="p-2.5 rounded-xl bg-[#f8f9fa] border border-slate-100 text-slate-500 hover:bg-slate-100 transition shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg sm:text-xl font-black text-slate-900 font-display">
                {application.applicant.name || 'Student Candidate'}
              </h1>
              {matchColor && application.matchScore !== null && (
                <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-md border flex items-center gap-1 ${matchColor.bg} ${matchColor.text} ${matchColor.border}`}>
                  <Zap className="w-3 h-3" />
                  {application.matchScore}% Match
                </span>
              )}
            </div>
            <p className="text-xs font-medium text-slate-500 mt-0.5">
              Applied for <span className="font-bold text-slate-700">{application.job.title}</span> on {new Date(application.appliedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="flex items-center gap-3 flex-wrap border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400">Stage:</span>
            <select
              value={application.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              disabled={updating}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-extrabold bg-emerald-50 text-emerald-900 outline-none cursor-pointer focus:ring-2 focus:ring-emerald-200"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <a
            href={`mailto:${application.applicant.email}?subject=Regarding your application for ${encodeURIComponent(application.job.title)} at ${encodeURIComponent(application.job.company)}`}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-[3px] transition"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact Candidate</span>
          </a>
        </div>
      </div>

      {/* Main Content Layout: Candidate Overview & CV */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Quick Info */}
        <div className="lg:col-span-4 bg-white p-5 rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-2">
            Candidate Profile
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-400 block font-medium">Full Name</span>
              <span className="text-slate-900 font-extrabold text-sm">{application.applicant.name || 'N/A'}</span>
            </div>

            <div>
              <span className="text-slate-400 block font-medium">Email Address</span>
              <span className="text-emerald-600 font-bold">{application.applicant.email}</span>
            </div>

            {application.applicant.targetRole && (
              <div>
                <span className="text-slate-400 block font-medium">Target Role</span>
                <span className="text-slate-900 font-bold">{application.applicant.targetRole}</span>
              </div>
            )}

            {application.applicant.bio && (
              <div>
                <span className="text-slate-400 block font-medium mb-1">Bio Summary</span>
                <p className="text-slate-700 leading-relaxed font-medium bg-[#f8f9fa] p-3 rounded-xl border border-slate-100">
                  {application.applicant.bio}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Embedded PATHFWD CV */}
        <div className="lg:col-span-8 space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-emerald-600" />
              <span>Job AI Verified CV</span>
            </h2>
            <span className="text-[11px] font-semibold text-slate-400">PDF Snapshot View</span>
          </div>

          {cvData ? (
            <div className="overflow-x-auto bg-[#f8f9fa] p-4 sm:p-6 rounded-3xl border border-slate-100">
              <CVDocumentView cv={cvData} />
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border border-slate-100 text-center space-y-2 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
              <FileText className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-600">No CV document attached</p>
              <p className="text-xs text-slate-400">This applicant submitted without a stored CV document.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
