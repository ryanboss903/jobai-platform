'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  Search,
  MapPin,
  Building,
  DollarSign,
  Bookmark,
  CheckCircle2,
  Filter,
  ArrowRight,
  Zap,
  Globe,
  Star,
  FileText,
  Target,
  Award,
  Clock,
  FileCheck,
} from 'lucide-react';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  isRemote: boolean;
  type: string | null;
  category: string | null;
  salary: string | null;
  skills: string[] | null;
  description: string;
  requirements: string | null;
  status: string;
  createdAt: string;
  matchScore?: number;
  matchReasons?: string[];
  _count?: { applications: number };
}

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

const CATEGORIES = ['All', 'Tech', 'Customer Support', 'Sales', 'Admin', 'Marketing'];

const JOB_CARD_THEMES: Record<
  string,
  {
    bg: string;
    border: string;
    pillBg: string;
    pillText: string;
    badgeBg: string;
    badgeText: string;
    btnBg: string;
    btnHover: string;
  }
> = {
  Tech: {
    bg: 'bg-gradient-to-br from-[#eaf2ff] via-[#f0f6ff] to-[#e1edff]',
    border: 'border-blue-200/80',
    pillBg: 'bg-white/90',
    pillText: 'text-blue-900',
    badgeBg: 'bg-blue-600',
    badgeText: 'text-white',
    btnBg: 'bg-blue-600',
    btnHover: 'hover:bg-blue-700',
  },
  'Customer Support': {
    bg: 'bg-gradient-to-br from-[#e6f4f1] via-[#f0faf8] to-[#def5f0]',
    border: 'border-teal-200/80',
    pillBg: 'bg-white/90',
    pillText: 'text-teal-900',
    badgeBg: 'bg-teal-600',
    badgeText: 'text-white',
    btnBg: 'bg-teal-600',
    btnHover: 'hover:bg-teal-700',
  },
  Marketing: {
    bg: 'bg-gradient-to-br from-[#f4e8f7] via-[#f9f0fb] to-[#ead6f0]',
    border: 'border-purple-200/80',
    pillBg: 'bg-white/90',
    pillText: 'text-purple-900',
    badgeBg: 'bg-purple-600',
    badgeText: 'text-white',
    btnBg: 'bg-purple-600',
    btnHover: 'hover:bg-purple-700',
  },
  Sales: {
    bg: 'bg-gradient-to-br from-[#fff6e6] via-[#fffbf2] to-[#ffebd0]',
    border: 'border-amber-200/80',
    pillBg: 'bg-white/90',
    pillText: 'text-amber-950',
    badgeBg: 'bg-amber-600',
    badgeText: 'text-white',
    btnBg: 'bg-amber-600',
    btnHover: 'hover:bg-amber-700',
  },
  Admin: {
    bg: 'bg-gradient-to-br from-[#f0f4f8] via-[#f7fafc] to-[#e2e8f0]',
    border: 'border-slate-300/80',
    pillBg: 'bg-white/90',
    pillText: 'text-slate-900',
    badgeBg: 'bg-slate-700',
    badgeText: 'text-white',
    btnBg: 'bg-slate-800',
    btnHover: 'hover:bg-slate-900',
  },
};

const DEFAULT_THEME = JOB_CARD_THEMES.Tech;

const STATUS_CONFIG: Record<
  string,
  { label: string; bg: string; text: string; border: string; desc: string }
> = {
  applied: { label: 'Applied', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', desc: 'Submitted to employer' },
  viewed: { label: 'Viewed', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', desc: 'Reviewed by recruiter' },
  shortlisted: { label: 'Shortlisted 🎉', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200', desc: 'Selected for next stage' },
  rejected: { label: 'Not Selected', bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200', desc: 'Position closed' },
  hired: { label: 'Hired! 🚀', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', desc: 'Congratulations!' },
};

export default function StudentJobsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'saved' | 'applications'>('all');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [recommendedJobs, setRecommendedJobs] = useState<Job[]>([]);
  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [applications, setApplications] = useState<ApplicationItem[]>([]);
  const [hasCv, setHasCv] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadJobsData() {
      try {
        const [matchRes, savedRes, appsRes] = await Promise.all([
          fetch('/api/jobs/match'),
          fetch('/api/saved-jobs'),
          fetch('/api/applications'),
        ]);

        if (matchRes.ok) {
          const matchData = await matchRes.json();
          setRecommendedJobs(matchData.recommended || []);
          setAllJobs([...(matchData.recommended || []), ...(matchData.others || [])]);
          setHasCv(matchData.hasCv ?? true);
        }

        if (savedRes.ok) {
          const savedData = await savedRes.json();
          setSavedJobIds(savedData.savedJobIds || []);
        }

        if (appsRes.ok) {
          const appsData = await appsRes.json();
          setApplications(appsData.applications || []);
        }
      } catch (err) {
        console.error('Failed to load jobs:', err);
      } finally {
        setLoading(false);
      }
    }

    loadJobsData();
  }, []);

  const toggleBookmark = async (jobId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const isSaved = savedJobIds.includes(jobId);
    setSavedJobIds((prev) => (isSaved ? prev.filter((id) => id !== jobId) : [...prev, jobId]));

    try {
      if (isSaved) {
        await fetch(`/api/saved-jobs?jobId=${jobId}`, { method: 'DELETE' });
      } else {
        await fetch('/api/saved-jobs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jobId }),
        });
      }
    } catch (err) {
      console.error('Failed to update saved job:', err);
    }
  };

  const displayedJobsList = activeTab === 'saved'
    ? allJobs.filter((j) => savedJobIds.includes(j.id))
    : allJobs;

  const filteredJobs = displayedJobsList.filter((job) => {
    const matchesCat = selectedCategory === 'All' || job.category === selectedCategory;
    const matchesRemote = !remoteOnly || job.isRemote;
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.skills && Array.isArray(job.skills) && job.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCat && matchesRemote && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-6">
      {/* Soft Pastel Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#eaf2ff] via-[#f0f6ff] to-[#e1edff] p-6 sm:p-8 border border-blue-200/80 shadow-xs">
        <div className="relative z-10 max-w-xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-extrabold shadow-2xs">
            <Target className="w-3.5 h-3.5" />
            <span>Job AI Match Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Verified Jobs &amp; Entry-Level Roles
          </h1>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
            Listings matched directly to your certificates, skills, and Job AI CV.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-12 gap-3 bg-white/80 backdrop-blur-md p-2.5 rounded-2xl border border-blue-100/80 shadow-xs">
          <div className="sm:col-span-8 flex items-center bg-white rounded-xl px-3.5 py-2 text-slate-900 border border-slate-200/80">
            <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, company, or skill tag..."
              className="w-full text-xs sm:text-sm outline-none bg-transparent placeholder-slate-400 font-medium"
            />
          </div>

          <div className="sm:col-span-4 flex items-center justify-end">
            <button
              onClick={() => setRemoteOnly(!remoteOnly)}
              className={`w-full py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 border transition ${
                remoteOnly
                  ? 'bg-blue-600 border-blue-600 text-white shadow-2xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{remoteOnly ? 'Remote Only ✓' : 'Filter Remote'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Recommended Banner */}
      {!hasCv ? (
        <div className="p-5 rounded-3xl bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border border-amber-200/80 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-amber-700" />
              <h3 className="text-sm font-black text-amber-950">Build Your CV to Unlock Match Scores</h3>
            </div>
            <p className="text-xs text-amber-800 font-medium">
              Build your Job AI CV to see 1-click apply and percentage match scores.
            </p>
          </div>

          <Link
            href="/student/cv"
            className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold shadow-xs transition shrink-0"
          >
            Build Your CV
          </Link>
        </div>
      ) : recommendedJobs.length > 0 && activeTab === 'all' && (
        <div className="p-5 rounded-3xl bg-gradient-to-r from-[#e6f4f1] via-[#f0faf8] to-[#def5f0] border border-teal-200/80 shadow-xs space-y-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-2xs font-bold">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-black text-teal-950">Recommended by Job AI</h3>
                <p className="text-[11px] text-teal-800 font-medium">Matched to your verified skills profile</p>
              </div>
            </div>
            <span className="text-[10px] font-black bg-teal-600 text-white px-2.5 py-0.5 rounded-full">
              {recommendedJobs.length} Top Matches
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {recommendedJobs.slice(0, 4).map((job) => (
              <Link
                key={`rec-${job.id}`}
                href={`/student/jobs/${job.id}`}
                className="p-4 rounded-2xl bg-white/95 border border-teal-200/80 hover:border-teal-400 hover:shadow-md transition-all group space-y-2 block"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-black text-emerald-800 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded-md inline-block mb-1">
                      {job.matchScore}% Synergy Match
                    </span>
                    <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-teal-700 transition truncate">
                      {job.title}
                    </h4>
                    <p className="text-xs font-semibold text-slate-500">{job.company}</p>
                  </div>
                </div>

                {job.matchReasons && job.matchReasons.length > 0 && (
                  <p className="text-[11px] text-teal-900 bg-teal-50 p-2 rounded-xl font-medium border border-teal-100 line-clamp-1">
                    💡 {job.matchReasons[0]}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 3 Tabs: All Listings, Saved Jobs, My Applications */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 border-b border-slate-200/80 pb-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition whitespace-nowrap ${
              activeTab === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            All Listings ({allJobs.length})
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'saved'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Saved Jobs ({savedJobIds.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'applications'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>My Applications ({applications.length})</span>
          </button>
        </div>

        {/* Category Pills (Visible when in All or Saved tab) */}
        {activeTab !== 'applications' && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tab Content 3: Applications View when activeTab === 'applications' */}
      {activeTab === 'applications' ? (
        <div className="space-y-3.5">
          {applications.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mx-auto shadow-xs">
                <FileCheck className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-black text-slate-800">No applications submitted yet</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto font-medium">
                  Browse our verified job directory and apply with 1-click using your Job AI CV.
                </p>
              </div>
              <button
                onClick={() => setActiveTab('all')}
                className="inline-flex items-center gap-2 text-xs font-extrabold text-white bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-xl transition shadow-md shadow-blue-500/20"
              >
                <Briefcase className="w-4 h-4" />
                <span>Browse Active Jobs</span>
              </button>
            </div>
          ) : (
            applications.map((app) => {
              const statusCfg = STATUS_CONFIG[app.status] || STATUS_CONFIG.applied;
              return (
                <div
                  key={app.id}
                  className="p-5 rounded-2xl border border-slate-200/80 hover:border-blue-200 bg-white transition flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-2 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border ${statusCfg.bg} ${statusCfg.text} ${statusCfg.border}`}>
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
            })
          )}
        </div>
      ) : (
        /* Tab Content 1 & 2: Main Soft Pastel Job Cards List */
        <div className="space-y-4">
          {loading ? (
            <div className="py-16 text-center text-xs font-bold text-slate-400">Loading active opportunities...</div>
          ) : filteredJobs.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center space-y-3">
              <Briefcase className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-extrabold text-slate-800">
                {activeTab === 'saved' ? 'No saved jobs yet' : 'No jobs found'}
              </h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto font-medium">
                {activeTab === 'saved'
                  ? 'Tap the bookmark icon on any job card to save it for later.'
                  : 'Try clearing your search query or changing category filters.'}
              </p>
            </div>
          ) : (
            filteredJobs.map((job) => {
              const isSaved = savedJobIds.includes(job.id);
              const theme = JOB_CARD_THEMES[job.category || 'Tech'] || DEFAULT_THEME;
              const skillsList = Array.isArray(job.skills) ? job.skills : [];

              return (
                <div
                  key={job.id}
                  className={`group rounded-3xl p-6 border ${theme.bg} ${theme.border} hover:shadow-md transition-all space-y-4 relative`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/90 shadow-2xs text-slate-900 border border-slate-200/80 flex items-center justify-center font-black text-xl shrink-0">
                        {job.company.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          {job.category && (
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${theme.badgeBg} ${theme.badgeText}`}>
                              {job.category}
                            </span>
                          )}
                          {job.isRemote && (
                            <span className="px-2 py-0.5 rounded-full bg-white/80 text-slate-800 text-[10px] font-extrabold border border-slate-200/80">
                              Remote
                            </span>
                          )}
                        </div>

                        <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-blue-600 transition">
                          {job.title}
                        </h3>

                        <p className="text-xs font-extrabold text-slate-600 flex items-center gap-1 mt-0.5">
                          <Building className="w-3.5 h-3.5 text-slate-400" />
                          {job.company}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={(e) => toggleBookmark(job.id, e)}
                      className={`p-2.5 rounded-xl transition border bg-white ${
                        isSaved
                          ? 'border-blue-300 text-blue-600 shadow-2xs'
                          : 'border-slate-200 text-slate-400 hover:text-slate-600'
                      }`}
                      title={isSaved ? 'Remove Bookmark' : 'Save Job'}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-blue-600' : ''}`} />
                    </button>
                  </div>

                  <div className="flex items-center gap-3 flex-wrap text-xs text-slate-600 font-semibold">
                    <span className="flex items-center gap-1 bg-white/80 px-2.5 py-1 rounded-xl border border-slate-200/60">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {job.location}
                    </span>
                    {job.salary && (
                      <span className="flex items-center gap-1 bg-white/80 px-2.5 py-1 rounded-xl border border-slate-200/60">
                        <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                        {job.salary}
                      </span>
                    )}
                    {job.type && (
                      <span className="px-2.5 py-1 rounded-xl bg-white/80 text-slate-700 font-bold border border-slate-200/60 text-[11px]">
                        {job.type}
                      </span>
                    )}
                  </div>

                  {job.matchScore !== undefined && job.matchScore >= 40 && (
                    <div className="p-3 rounded-2xl bg-white/80 border border-blue-100 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <Zap className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span className="text-[11px] text-slate-800 font-semibold truncate">
                          {job.matchReasons?.[0] || 'Matches your profile skills'}
                        </span>
                      </div>
                      <span className="text-[10px] font-black text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200 shrink-0">
                        {job.matchScore}% Synergy Match
                      </span>
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-200/60">
                    {skillsList.length > 0 ? (
                      <div className="hidden sm:flex items-center gap-1.5 flex-wrap">
                        {skillsList.slice(0, 3).map((skill) => (
                          <span key={skill} className="px-2.5 py-0.5 rounded-md bg-white/70 text-slate-700 text-[11px] font-medium border border-slate-200/60">
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : <div />}

                    <Link
                      href={`/student/jobs/${job.id}`}
                      className={`w-full sm:w-auto px-5 py-2.5 rounded-xl ${theme.btnBg} ${theme.btnHover} text-white font-extrabold text-xs shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5 transition ml-auto`}
                    >
                      <span>View Job &amp; Apply</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
