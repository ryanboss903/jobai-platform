'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  Search,
  MapPin,
  Building,
  DollarSign,
  Clock,
  Sparkles,
  CheckCircle2,
  Filter,
  Bookmark,
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface Job {
  id: string;
  title: string;
  company: string;
  logoColor: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Contract' | 'Remote';
  category: 'Tech' | 'Customer Support' | 'Sales' | 'Admin' | 'Marketing';
  salary: string;
  posted: string;
  matchScore: number;
  matchReason: string;
  skills: string[];
  description: string;
  featured?: boolean;
}

const JOBS_DATA: Job[] = [
  {
    id: 'job-1',
    title: 'Junior IT Support Specialist',
    company: 'Safaricom Telecommunications',
    logoColor: 'bg-emerald-600',
    location: 'Nairobi, Kenya (Hybrid)',
    type: 'Full-time',
    category: 'Tech',
    salary: 'KES 65,000 - 85,000 / mo',
    posted: '2 hours ago',
    matchScore: 94,
    matchReason: 'Direct match for your IT Support & Troubleshooting certificates',
    skills: ['Hardware Support', 'Networking', 'Customer Service', 'Windows/Linux'],
    description: 'Provide first-line technical support, troubleshoot network issues, configure hardware, and support internal enterprise software.',
    featured: true,
  },
  {
    id: 'job-2',
    title: 'Customer Experience Associate',
    company: 'Flutterwave Global',
    logoColor: 'bg-amber-500',
    location: 'Remote (Kenya / Nigeria)',
    type: 'Full-time',
    category: 'Customer Support',
    salary: 'KES 75,000 - 95,000 / mo',
    posted: '1 day ago',
    matchScore: 89,
    matchReason: 'Matches your Communication & Zendesk skill badges',
    skills: ['Customer Support', 'Zendesk', 'Email Etiquette', 'Conflict Resolution'],
    description: 'Manage incoming merchant inquiries via live chat and email. Resolve payment disputes and maintain high satisfaction metrics.',
    featured: true,
  },
  {
    id: 'job-3',
    title: 'Digital Marketing & Content Specialist',
    company: 'Kasha E-Commerce',
    logoColor: 'bg-purple-600',
    location: 'Nairobi, Kenya (On-site)',
    type: 'Full-time',
    category: 'Marketing',
    salary: 'KES 60,000 - 80,000 / mo',
    posted: '3 days ago',
    matchScore: 85,
    matchReason: 'Matches your Digital Marketing course completion',
    skills: ['Social Media', 'Content Creation', 'Canva', 'Meta Ads', 'Copywriting'],
    description: 'Create engaging social media campaigns, write blog copy, monitor community channels, and track conversion analytics.',
  },
  {
    id: 'job-4',
    title: 'Junior Business Development Executive',
    company: 'M-KOPA Solar',
    logoColor: 'bg-blue-600',
    location: 'Mombasa / Kisumu, Kenya',
    type: 'Full-time',
    category: 'Sales',
    salary: 'KES 50,000 + Commissions',
    posted: '4 days ago',
    matchScore: 82,
    matchReason: 'Matches Sales Fundamentals & Negotiation skills',
    skills: ['B2B Sales', 'Lead Qualification', 'CRM Management', 'Presentation'],
    description: 'Identify prospective business clients, pitch clean energy products, conduct product demonstrations, and hit monthly sales quotas.',
  },
  {
    id: 'job-5',
    title: 'Operations & Admin Assistant',
    company: 'Andela Talent Network',
    logoColor: 'bg-cyan-700',
    location: 'Remote (Pan-Africa)',
    type: 'Internship',
    category: 'Admin',
    salary: 'KES 45,000 - 55,000 / mo',
    posted: '5 days ago',
    matchScore: 78,
    matchReason: 'Matches Office Productivity & Google Workspace skills',
    skills: ['Google Sheets', 'Calendar Management', 'Data Entry', 'Slack'],
    description: 'Coordinate cross-functional team schedules, assist with contractor onboarding documentation, and organize virtual workshops.',
  },
  {
    id: 'job-6',
    title: 'Junior Data Analyst Intern',
    company: 'Twiga Foods',
    logoColor: 'bg-orange-600',
    location: 'Nairobi, Kenya',
    type: 'Internship',
    category: 'Tech',
    salary: 'KES 40,000 - 50,000 / mo',
    posted: 'Just now',
    matchScore: 91,
    matchReason: 'High synergy with Data Analytics & Excel course badge',
    skills: ['Excel Advanced', 'SQL', 'Data Visualization', 'Reporting'],
    description: 'Clean retail operational datasets, build weekly supply chain dashboards, and support category managers with demand forecasting.',
    featured: true,
  },
];

const CATEGORIES = ['All', 'Tech', 'Customer Support', 'Sales', 'Admin', 'Marketing'];

export default function JobsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(JOBS_DATA[0]);

  const toggleSave = (jobId: string) => {
    setSavedJobs((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  const handleApply = (jobId: string) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs((prev) => [...prev, jobId]);
    }
  };

  const filteredJobs = JOBS_DATA.filter((job) => {
    const matchesCat = selectedCategory === 'All' || job.category === selectedCategory;
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            AI-Powered Career Opportunities
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Explore Verified Jobs &amp; Internships
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Every listing matches your Job AI verified certificates and skills. Apply with 1-click using your Job AI CV.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-12 gap-3 bg-white/10 backdrop-blur-md p-2.5 rounded-2xl border border-white/15">
          <div className="sm:col-span-8 flex items-center bg-white rounded-xl px-3 py-2 text-gray-900">
            <Search className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by role, company, or required skill..."
              className="w-full text-sm outline-none bg-transparent placeholder-gray-400"
            />
          </div>
          <div className="sm:col-span-4 flex items-center justify-end gap-2">
            <Link
              href="/student/cv"
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-md transition"
            >
              <Zap className="w-4 h-4" />
              Build / Update CV
            </Link>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Jobs Layout: 2 Columns on Desktop, List on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Jobs List */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="flex items-center justify-between text-xs text-gray-500 px-1 font-medium">
            <span>Showing {filteredJobs.length} verified listings</span>
            <span>Sorted by AI Match Score</span>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center space-y-3">
              <Briefcase className="w-10 h-10 text-gray-400 mx-auto" />
              <h3 className="text-base font-bold text-gray-900">No matching jobs found</h3>
              <p className="text-xs text-gray-500">Try adjusting your filters or search terms</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredJobs.map((job) => {
              const isSelected = selectedJob?.id === job.id;
              const isSaved = savedJobs.includes(job.id);
              const isApplied = appliedJobs.includes(job.id);

              return (
                <div
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className={`group relative bg-white rounded-2xl p-5 border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-blue-500 ring-2 ring-blue-100 shadow-md'
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-11 h-11 rounded-xl ${job.logoColor} text-white flex items-center justify-center font-black text-base shadow-sm shrink-0`}
                      >
                        {job.company.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition">
                            {job.title}
                          </h3>
                          {job.featured && (
                            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-200/60">
                              Featured
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-600 font-medium flex items-center gap-1.5 mt-0.5">
                          <Building className="w-3.5 h-3.5 text-gray-400" />
                          {job.company}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSave(job.id);
                      }}
                      className={`p-2 rounded-xl transition ${
                        isSaved
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Badges & Meta */}
                  <div className="flex items-center gap-3 flex-wrap mt-3.5 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5 text-gray-400" />
                      {job.salary}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 font-medium text-[11px]">
                      {job.type}
                    </span>
                  </div>

                  {/* AI Match Banner */}
                  <div className="mt-3.5 p-2.5 rounded-xl bg-gradient-to-r from-blue-50/80 to-indigo-50/80 border border-blue-100/80 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
                      <span className="text-[11px] text-blue-900 font-medium truncate">
                        {job.matchReason}
                      </span>
                    </div>
                    <span className="text-xs font-black text-blue-700 bg-white px-2 py-0.5 rounded-lg shadow-xs border border-blue-200 shrink-0">
                      {job.matchScore}% Match
                    </span>
                  </div>

                  {/* Skills tags */}
                  <div className="flex items-center gap-1.5 flex-wrap mt-3">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md bg-slate-50 text-slate-600 text-[11px] font-medium border border-slate-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Selected Job Detail Panel (Sticky on Desktop) */}
        {selectedJob && (
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-gray-200 shadow-sm sticky top-20 space-y-5">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl ${selectedJob.logoColor} text-white flex items-center justify-center font-black text-lg shadow-md`}
                >
                  {selectedJob.company.charAt(0)}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">{selectedJob.title}</h2>
                  <p className="text-xs text-gray-600 font-semibold">{selectedJob.company}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-block px-2.5 py-1 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                  {selectedJob.matchScore}% Synergy
                </span>
              </div>
            </div>

            {/* Key details */}
            <div className="grid grid-cols-2 gap-3 text-xs bg-gray-50 p-3.5 rounded-2xl">
              <div>
                <span className="text-gray-400 block font-medium">Location</span>
                <span className="text-gray-900 font-bold">{selectedJob.location}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-medium">Compensation</span>
                <span className="text-gray-900 font-bold">{selectedJob.salary}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-medium">Contract</span>
                <span className="text-gray-900 font-bold">{selectedJob.type}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-medium">Posted</span>
                <span className="text-gray-900 font-bold">{selectedJob.posted}</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Role Overview
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {selectedJob.description}
              </p>
            </div>

            {/* Skills Required */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Required Competencies
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedJob.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-100 flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3 h-3 text-blue-500" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-2">
              <button
                onClick={() => handleApply(selectedJob.id)}
                className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition ${
                  appliedJobs.includes(selectedJob.id)
                    ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-blue-500/30'
                }`}
              >
                {appliedJobs.includes(selectedJob.id) ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Application Submitted with Job AI CV!
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    1-Click Apply with Job AI CV
                  </>
                )}
              </button>

              <Link
                href={`/coach?mode=interview&field=${
                  selectedJob.category === 'Tech'
                    ? 'it'
                    : selectedJob.category === 'Customer Support'
                    ? 'retail'
                    : selectedJob.category.toLowerCase()
                }`}
                className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs text-gray-700 hover:text-blue-600 hover:bg-gray-50 border border-gray-200 flex items-center justify-center gap-2 transition"
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                Practice Interview for this Role with AI Coach
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
