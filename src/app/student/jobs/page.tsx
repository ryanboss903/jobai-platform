'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
  Clock,
  FileCheck,
} from 'lucide-react';
import { APPLICATION_STATUS_CONFIG as STATUS_CONFIG } from '@/lib/application-status';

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
  source?: string;
  sourceName?: string | null;
  externalUrl?: string | null;
  salaryMin?: number | null;
  salaryMax?: number | null;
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

export default function StudentJobsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'saved' | 'applications'>('all');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'internal' | 'external'>('all');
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
          setAllJobs(matchData.allJobs || []);
          setHasCv(matchData.hasCv !== false);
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
        console.error('Error fetching jobs data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadJobsData();
  }, []);

  const toggleBookmark = async (jobId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();

    const isSaved = savedJobIds.includes(jobId);
    const newSaved = isSaved ? savedJobIds.filter((id) => id !== jobId) : [...savedJobIds, jobId];
    setSavedJobIds(newSaved);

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
      // Rollback optimistic update
      setSavedJobIds(isSaved ? [...savedJobIds, jobId] : savedJobIds.filter((id) => id !== jobId));
    }
  };

  const displayedJobsList = activeTab === 'saved'
    ? allJobs.filter((j) => savedJobIds.includes(j.id))
    : allJobs;

  const filteredJobs = displayedJobsList.filter((job) => {
    const matchesCat = selectedCategory === 'All' || job.category === selectedCategory;
    const matchesRemote = !remoteOnly || job.isRemote;
    const matchesSource =
      sourceFilter === 'all' ||
      (sourceFilter === 'internal' && (!job.source || job.source === 'internal')) ||
      (sourceFilter === 'external' && job.source && job.source !== 'internal');
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (job.skills && Array.isArray(job.skills) && job.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCat && matchesRemote && matchesSearch && matchesSource;
  });

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-6">
      {/* Lively Photographic Hero Section */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_4px_25px_rgba(0,0,0,0.06)]">
        <div className="relative h-48 sm:h-56 w-full overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&auto=format&fit=crop&q=80"
            alt="Verified Opportunities"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-slate-900/30" />
          
          <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end space-y-2 text-white">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md text-emerald-300 border border-emerald-400/30 text-xs font-black w-fit">
              <Target className="w-3.5 h-3.5 text-emerald-400" />
              <span>Job AI Match Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display drop-shadow-sm">
              Verified Jobs &amp; Entry-Level Roles
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium max-w-xl">
              Listings matched directly to your credentials, verified skills, and Job AI CV.
            </p>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="p-4 sm:p-5 bg-white grid grid-cols-1 sm:grid-cols-12 gap-3 border-t border-slate-100">
          <div className="sm:col-span-8 flex items-center bg-slate-50 rounded-2xl px-4 py-2.5 text-slate-900 border border-slate-200/80 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-100 transition-all">
            <Search className="w-4 h-4 text-slate-400 mr-2.5 shrink-0" />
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
              className={`w-full py-3 px-4 rounded-2xl text-xs font-black flex items-center justify-center gap-2 border transition-all active:translate-y-0.5 ${
                remoteOnly
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-tactile-emerald'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-tactile'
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
        <div className="p-6 rounded-3xl bg-white border border-amber-200/80 shadow-[0_4px_20px_rgba(245,158,11,0.05)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-600" />
              <h3 className="text-sm font-black text-slate-900 font-display">Build Your CV to Unlock Match Scores</h3>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Create your Job AI CV to enable 1-click applications and real-time AI synergy matching.
            </p>
          </div>

          <Link
            href="/student/cv"
            className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black shadow-[0_4px_0_#b45309] active:translate-y-0.5 transition-all shrink-0"
          >
            Build Your CV
          </Link>
        </div>
      ) : recommendedJobs.length > 0 && activeTab === 'all' && (
        <div className="p-6 rounded-3xl bg-white border border-emerald-200/80 shadow-[0_4px_25px_rgba(22,163,74,0.06)] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-tactile-emerald font-bold">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-900 font-display">Recommended for You</h3>
                <p className="text-[11px] text-slate-500 font-medium">Matched to your verified certificates and skills profile</p>
              </div>
            </div>
            <span className="text-[10px] font-black bg-emerald-50 text-emerald-800 border border-emerald-200/60 px-3 py-1 rounded-full font-display">
              {recommendedJobs.length} Top Matches
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {recommendedJobs.slice(0, 4).map((job) => (
              <Link
                key={`rec-${job.id}`}
                href={`/student/jobs/${job.id}`}
                className="p-5 rounded-2xl bg-[#F8F9FA] border border-slate-100 hover:border-emerald-300 hover:shadow-md transition-all group space-y-2 block"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-black text-emerald-800 bg-emerald-100 border border-emerald-200 px-2.5 py-0.5 rounded-full inline-block mb-1 font-display">
                      {job.matchScore}% Synergy Match
                    </span>
                    <h4 className="text-sm font-black text-slate-900 group-hover:text-emerald-700 transition truncate font-display">
                      {job.title}
                    </h4>
                    <p className="text-xs font-semibold text-slate-500">{job.company}</p>
                  </div>
                </div>

                {job.matchReasons && job.matchReasons.length > 0 && (
                  <p className="text-[11px] text-slate-600 bg-white p-2 rounded-xl font-medium border border-slate-100 line-clamp-1">
                    💡 {job.matchReasons[0]}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 3 Tabs: All Listings, Saved Jobs, My Applications */}
      <div className="space-y-3.5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all whitespace-nowrap active:translate-y-0.5 ${
              activeTab === 'all'
                ? 'bg-slate-900 text-white shadow-tactile'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            All Listings ({allJobs.length})
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-1.5 whitespace-nowrap active:translate-y-0.5 ${
              activeTab === 'saved'
                ? 'bg-slate-900 text-white shadow-tactile'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>Saved Jobs ({savedJobIds.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('applications')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-black transition-all flex items-center gap-1.5 whitespace-nowrap active:translate-y-0.5 ${
              activeTab === 'applications'
                ? 'bg-slate-900 text-white shadow-tactile'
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
                className={`px-4 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-all duration-150 active:translate-y-0.5 ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-tactile-emerald'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-tactile'
                }`}
              >
                {cat}
              </button>
            ))}
            <span className="text-slate-200 mx-1">|</span>
            <button
              onClick={() => setSourceFilter('all')}
              className={`px-4 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-all duration-150 active:translate-y-0.5 ${
                sourceFilter === 'all'
                  ? 'bg-slate-900 text-white shadow-tactile'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-tactile'
              }`}
            >
              All Sources
            </button>
            <button
              onClick={() => setSourceFilter('internal')}
              className={`px-4 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-all duration-150 active:translate-y-0.5 ${
                sourceFilter === 'internal'
                  ? 'bg-emerald-600 text-white shadow-tactile-emerald'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-tactile'
              }`}
            >
              PATHFWD
            </button>
            <button
              onClick={() => setSourceFilter('external')}
              className={`px-4 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-all duration-150 active:translate-y-0.5 ${
                sourceFilter === 'external'
                  ? 'bg-blue-600 text-white shadow-tactile-emerald'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-tactile'
              }`}
            >
              External
            </button>
          </div>
        )}
      </div>

      {/* Tab Content 3: Applications View when activeTab === 'applications' */}
      {activeTab === 'applications' ? (
        <div className="space-y-3.5">
          {applications.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-100 p-12 sm:p-16 text-center space-y-4 shadow-[0_4px_25px_rgba(0,0,0,0.04)]">
              <div className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                <FileCheck className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-black text-slate-900 font-display">No applications submitted yet</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto font-medium">
                  Browse our verified job directory and apply with 1-click using your Job AI CV.
                </p>
              </div>
              <div className="pt-2">
                <button
                  onClick={() => setActiveTab('all')}
                  className="inline-flex items-center gap-2 text-xs font-black text-white bg-emerald-600 hover:bg-emerald-500 px-6 py-3 rounded-2xl transition-all shadow-tactile-emerald active:translate-y-0.5"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Browse Active Jobs</span>
                </button>
              </div>
            </div>
          ) : (
            applications.map((app) => {
              const statusCfg = STATUS_CONFIG[app.status] || STATUS_CONFIG.applied;
              return (
                <div
                  key={app.id}
                  className="p-6 rounded-3xl border border-slate-100 hover:border-emerald-200 bg-white shadow-[0_3px_15px_rgba(0,0,0,0.03)] hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-2 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10px] font-black px-3 py-0.5 rounded-full border ${statusCfg.bg} ${statusCfg.text} ${statusCfg.border} font-display`}>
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
            })
          )}
        </div>
      ) : (
        /* Tab Content 1 & 2: Main Pure White Tactile Job Cards List */
        <div className="space-y-4">
          {loading ? (
            <div className="py-20 text-center text-xs font-bold text-slate-400 font-display">
              <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              Loading active opportunities...
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-100 p-12 sm:p-16 text-center space-y-3 shadow-[0_4px_25px_rgba(0,0,0,0.04)]">
              <Briefcase className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-base font-black text-slate-900 font-display">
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
              const skillsList = Array.isArray(job.skills) ? job.skills : [];
              const isExternal = job.source && job.source !== 'internal';

              return (
                <div
                  key={job.id}
                  className="group rounded-3xl p-6 sm:p-7 border border-slate-100 bg-white hover:border-emerald-200/80 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 space-y-4 relative"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-4">
                      <div className="w-13 h-13 rounded-2xl bg-slate-50 text-slate-900 border border-slate-200/80 flex items-center justify-center font-black text-xl shrink-0 font-display relative">
                        {job.company.charAt(0).toUpperCase()}
                        {isExternal ? (
                          <span className="absolute -bottom-1.5 -right-1.5 text-[8px] font-black bg-blue-600 text-white px-1.5 py-0.5 rounded-full leading-none whitespace-nowrap shadow-sm">
                            via {job.sourceName || 'External'}
                          </span>
                        ) : (
                          <span className="absolute -bottom-1.5 -right-1.5 text-[8px] font-black bg-emerald-600 text-white px-1.5 py-0.5 rounded-full leading-none whitespace-nowrap shadow-sm">
                            PATHFWD
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          {job.category && (
                            <span className="px-3 py-0.5 rounded-full text-[10px] font-black bg-emerald-50 text-emerald-800 border border-emerald-200/60 font-display">
                              {job.category}
                            </span>
                          )}
                          {job.isRemote && (
                            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                              Remote
                            </span>
                          )}
                        </div>

                        <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-emerald-700 transition font-display">
                          {job.title}
                        </h3>

                        <p className="text-xs font-bold text-slate-500 flex items-center gap-1.5 mt-0.5">
                          <Building className="w-3.5 h-3.5 text-slate-400" />
                          {job.company}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={(e) => toggleBookmark(job.id, e)}
                      className={`p-3 rounded-2xl transition-all border ${
                        isSaved
                          ? 'border-emerald-300 text-emerald-600 bg-emerald-50 shadow-sm'
                          : 'border-slate-200 bg-white text-slate-400 hover:text-slate-600 shadow-tactile'
                      }`}
                      title={isSaved ? 'Remove Bookmark' : 'Save Job'}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-emerald-600' : ''}`} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2.5 flex-wrap text-xs text-slate-600 font-semibold">
                    <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      {job.location}
                    </span>
                    {job.salary && (
                      <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 font-black text-slate-900 font-display">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                        {job.salary}
                      </span>
                    )}
                    {!job.salary && job.salaryMin && job.salaryMax && (
                      <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 font-black text-slate-900 font-display">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                        ${(job.salaryMin / 1000).toFixed(0)}k – ${(job.salaryMax / 1000).toFixed(0)}k
                      </span>
                    )}
                    {job.type && (
                      <span className="px-3 py-1.5 rounded-xl bg-slate-50 text-slate-600 font-bold border border-slate-100 text-[11px]">
                        {job.type}
                      </span>
                    )}
                  </div>

                  {job.matchScore !== undefined && job.matchScore >= 40 && (
                    <div className="p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <Zap className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="text-[11px] text-slate-800 font-bold truncate">
                          {job.matchReasons?.[0] || 'Matches your verified skill set'}
                        </span>
                      </div>
                      <span className="text-[10px] font-black text-emerald-800 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200 shrink-0 font-display">
                        {job.matchScore}% Match
                      </span>
                    </div>
                  )}

                  <div className="pt-3 flex items-center justify-between gap-3 border-t border-slate-100">
                    {skillsList.length > 0 ? (
                      <div className="hidden sm:flex items-center gap-1.5 flex-wrap">
                        {skillsList.slice(0, 3).map((skill) => (
                          <span key={skill} className="px-2.5 py-1 rounded-xl bg-slate-50 text-slate-600 text-[11px] font-bold border border-slate-100">
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : <div />}

                    <Link
                      href={`/student/jobs/${job.id}`}
                      className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow-tactile-emerald flex items-center justify-center gap-2 transition-all active:translate-y-0.5 ml-auto"
                    >
                      <span>{isExternal ? 'View External' : 'View Job & Apply'}</span>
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
