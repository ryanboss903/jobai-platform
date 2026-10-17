'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import CVDocumentView from '@/components/CVDocumentView';
import { downloadCvPdf } from '@/lib/cv-pdf';
import {
  FileText,
  User,
  Briefcase,
  GraduationCap,
  Sparkles,
  Download,
  Plus,
  Trash2,
  Check,
  ChevronRight,
  ChevronDown,
  Eye,
  ArrowLeft,
  Wand2,
  Layers,
  Palette,
  CheckCircle2,
  AlertCircle,
  Share2,
  Copy,
  Printer,
  Globe,
  Mail,
  Phone,
  Target,
  Loader2,
  MapPin,
  Linkedin,
  ExternalLink,
  RefreshCw,
  Zap,
  Award,
  ShieldCheck,
} from 'lucide-react';

export type TemplateType = 'modern' | 'executive' | 'minimal' | 'tech';

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  employmentType: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  achievements: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
  grade?: string;
  coursework?: string;
}

export interface ProjectEntry {
  id: string;
  title: string;
  role?: string;
  link?: string;
  description: string;
}

export interface CVData {
  template: TemplateType;
  accentColor: string;
  personal: {
    name: string;
    targetRole: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    website: string;
    bio: string;
  };
  experience: {
    hasExperience: boolean;
    entries: ExperienceEntry[];
  };
  education: {
    entries: EducationEntry[];
  };
  skills: {
    technical: string[];
    soft: string[];
    tools: string[];
    languages: string[];
  };
  projects: ProjectEntry[];
  certifications: string[];
  customReferees: string;
}

const DEFAULT_CV: CVData = {
  template: 'modern',
  accentColor: '#16a34a', // Job AI Emerald
  personal: {
    name: 'Faith Achieng',
    targetRole: 'Customer Experience & Operations Associate',
    email: 'faith.achieng@example.com',
    phone: '+254 712 345 678',
    location: 'Nairobi, Kenya',
    linkedin: 'linkedin.com/in/faith-achieng',
    website: 'faith-portfolio.me',
    bio: 'Diligent and customer-obsessed professional with verified Job AI certifications in Digital Operations and Communication. Adept at handling 50+ client interactions daily, reducing resolution time by 30%, and driving positive brand perception.',
  },
  experience: {
    hasExperience: true,
    entries: [
      {
        id: 'exp-1',
        role: 'Customer Service Representative',
        company: 'Apex Logistics Kenya',
        employmentType: 'Full-time',
        location: 'Nairobi',
        startDate: 'Jan 2024',
        endDate: 'Present',
        current: true,
        achievements:
          '• Resolved over 45 client escalations daily across email and live chat with a 97% satisfaction score.\n• Collaborated with dispatch teams to cut shipment tracking resolution delays by 25%.\n• Maintained meticulous CRM logs and trained 2 incoming interns on workplace ticketing tools.',
      },
      {
        id: 'exp-2',
        role: 'Administrative Assistant Intern',
        company: 'Nairobi Youth Hub',
        employmentType: 'Internship',
        location: 'Nairobi',
        startDate: 'Jun 2023',
        endDate: 'Dec 2023',
        current: false,
        achievements:
          '• Managed executive calendar and coordinated weekly workshops for 80+ participants.\n• Digitized 500+ physical member files using Google Sheets with 100% data integrity.',
      },
    ],
  },
  education: {
    entries: [
      {
        id: 'edu-1',
        institution: 'University of Nairobi',
        degree: "Bachelor's Degree",
        field: 'Business Administration',
        startYear: '2020',
        endYear: '2024',
        grade: 'Second Class Upper Division',
        coursework: 'Strategic Management, Business Communication, Financial Accounting',
      },
    ],
  },
  skills: {
    technical: ['CRM (Zendesk, Salesforce)', 'Data Entry & Spreadsheets', 'Google Workspace'],
    soft: ['Active Listening', 'Conflict Resolution', 'Cross-functional Collaboration', 'Time Management'],
    tools: ['Slack', 'Notion', 'Microsoft Excel', 'Canva'],
    languages: ['English (Fluent)', 'Swahili (Native)'],
  },
  projects: [
    {
      id: 'proj-1',
      title: 'Community Youth Mentorship Portal',
      role: 'Project Lead',
      link: 'github.com/faith/youth-hub',
      description: 'Organized digital literacy webinars reaching 200+ secondary school graduates.',
    },
  ],
  certifications: [
    'Job AI: Verified Career Readiness & Workplace Etiquette (2024)',
    'Job AI: High-Converting CV & Interview Mastery (2024)',
  ],
  customReferees: 'Available upon request',
};

const ACCENT_COLORS = [
  { name: 'Job AI Emerald', hex: '#16a34a' },
  { name: 'Royal Blue', hex: '#2563eb' },
  { name: 'Navy Slate', hex: '#1e293b' },
  { name: 'Purple Violet', hex: '#7c3aed' },
  { name: 'Crimson Rose', hex: '#e11d48' },
  { name: 'Teal Ocean', hex: '#0d9488' },
];

const PRESET_SKILLS = [
  'Customer Support',
  'Zendesk',
  'Salesforce',
  'Microsoft Excel',
  'Google Sheets',
  'Data Entry',
  'Social Media Marketing',
  'Problem Solving',
  'Team Leadership',
  'Written Communication',
  'Public Speaking',
  'IT Troubleshooting',
  'Financial Bookkeeping',
  'Project Coordination',
];

export default function CVBuilderPage() {
  const [cv, setCV] = useState<CVData>(DEFAULT_CV);
  const [activeTab, setActiveTab] = useState<'personal' | 'experience' | 'education' | 'skills' | 'projects' | 'ai'>('personal');
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<any>(null);
  const [addedSkills, setAddedSkills] = useState<Set<string>>(new Set());
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [newSkillInput, setNewSkillInput] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<'technical' | 'soft' | 'tools' | 'languages'>('technical');
  const [customCertInput, setCustomCertInput] = useState('');
  const [inPlatformCerts, setInPlatformCerts] = useState<string[]>([]);

  // Fetch in-platform completed certificates
  useEffect(() => {
    fetch('/api/certificates')
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d.certificates) && d.certificates.length > 0) {
          const titles = d.certificates.map((c: any) => `Job AI: Verified ${c.course?.title || 'Track Certificate'}`);
          setInPlatformCerts(titles);
        }
      })
      .catch(e => console.warn('Could not fetch in-platform certs:', e));
  }, []);

  // Load from local storage with backwards-compatible key check
  useEffect(() => {
    try {
      const saved = localStorage.getItem('jobai_cv') || localStorage.getItem('pathfwd_cv');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.personal && parsed.personal.name) {
          // Normalize legacy structure if needed
          setCV((prev) => ({
            ...prev,
            ...parsed,
            skills: Array.isArray(parsed.skills)
              ? {
                  technical: parsed.skills.slice(0, 4),
                  soft: parsed.skills.slice(4),
                  tools: ['Google Workspace', 'Microsoft Office'],
                  languages: ['English'],
                }
              : parsed.skills || prev.skills,
            experience: {
              hasExperience: parsed.experience?.hasExperience ?? true,
              entries: parsed.experience?.entries || prev.experience.entries,
            },
            education: {
              entries: parsed.education?.entries || [
                {
                  id: 'edu-0',
                  institution: parsed.education?.institution || 'University',
                  degree: parsed.education?.degree || 'Degree',
                  field: parsed.education?.field || 'Field',
                  startYear: parsed.education?.startYear || '2020',
                  endYear: parsed.education?.endYear || '2024',
                },
              ],
            },
          }));
        }
      }
    } catch (e) {
      console.warn('Could not load cached CV:', e);
    }
  }, []);

  const [showSavedToast, setShowSavedToast] = useState(false);

  // Save changes to localStorage
  const updateCV = (updater: (prev: CVData) => CVData) => {
    setSaveStatus('saving');
    setCV((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem('jobai_cv', JSON.stringify(next));
      } catch (e) {
        console.warn('Storage save failed:', e);
      }
      setTimeout(() => {
        setSaveStatus('saved');
        setShowSavedToast(true);
        setTimeout(() => setShowSavedToast(false), 2500);
      }, 300);
      return next;
    });
  };

  // AI Review trigger
  const handleAiReview = async () => {
    setIsAiLoading(true);
    setActiveTab('ai');
    try {
      const res = await fetch('/api/cv/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cvContent: cv }),
      });
      const data = await res.json();
      if (data.feedback) {
        setAiFeedback(data.feedback);
      }
    } catch (err) {
      console.error('AI Review Error:', err);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Apply rewritten bullet
  const handleApplyRewrite = (expIndex: number, newBulletText: string) => {
    updateCV((prev) => {
      const entries = [...prev.experience.entries];
      if (entries[expIndex]) {
        entries[expIndex] = {
          ...entries[expIndex],
          achievements: `${entries[expIndex].achievements}\n• ${newBulletText}`,
        };
      }
      return { ...prev, experience: { ...prev.experience, entries } };
    });
  };

  const handlePrint = () => {
    window.print();
  };

  // Real PDF download (works on mobile — saves to Downloads, IBM SkillsBuild style)
  const [isPdfLoading, setIsPdfLoading] = useState(false);
  const handleDownloadPdf = async () => {
    if (isPdfLoading) return;
    setIsPdfLoading(true);
    try {
      const safeName = (cv.personal.name || 'my-cv').replace(/[^a-z0-9]+/gi, '-').toLowerCase();
      await downloadCvPdf(
        () => <CVDocumentView cv={cv} />,
        `JobAI-CV-${safeName}.pdf`
      );
    } catch (err) {
      console.error('CV PDF download failed:', err);
      handlePrint();
    } finally {
      setIsPdfLoading(false);
    }
  };

  // CV completeness meter
  const completeness = (() => {
    let filled = 0;
    const checks = [
      !!cv.personal.name?.trim(),
      !!cv.personal.email?.trim(),
      !!cv.personal.phone?.trim(),
      !!cv.personal.location?.trim(),
      !!cv.personal.bio?.trim(),
      !!cv.personal.targetRole?.trim(),
      cv.experience.entries.length > 0 && !!cv.experience.entries[0]?.company?.trim(),
      cv.experience.entries.some((e) => e.achievements?.trim()?.length > 20),
      cv.education.entries.length > 0 && !!cv.education.entries[0]?.institution?.trim(),
      (cv.skills.technical?.length || 0) + (cv.skills.soft?.length || 0) + (cv.skills.tools?.length || 0) >= 5,
      cv.projects.length > 0,
      cv.certifications.length > 0,
    ];
    filled = checks.filter(Boolean).length;
    return Math.round((filled / checks.length) * 100);
  })();

  return (
    <div className="space-y-4 pb-20 print:space-y-0 print:pb-0 print:m-0 print:p-0 print:w-full">
      {/* Top Header & Toolbar - Elevated White Styling */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-3xl border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.04)] print:hidden">
        <div className="flex items-center gap-3">
          <Link
            href="/coach"
            className="p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition border border-slate-200/60"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-black text-slate-900 font-display">Job AI Live CV Builder</h1>
              <span className="px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60 font-black text-[10px] font-display">
                Live ATS Sync
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium mt-0.5">
              {saveStatus === 'saving' ? 'Auto-saving changes...' : 'All changes saved in real time'}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Mobile Tab Switcher */}
          <div className="lg:hidden flex bg-slate-100 p-1 rounded-2xl border border-slate-200/60">
            <button
              onClick={() => setMobileView('editor')}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all ${
                mobileView === 'editor' ? 'bg-slate-900 text-white shadow-tactile' : 'text-slate-600'
              }`}
            >
              Edit Form
            </button>
            <button
              onClick={() => setMobileView('preview')}
              className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
                mobileView === 'preview' ? 'bg-emerald-600 text-white shadow-tactile-emerald' : 'text-slate-600'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Live Preview
            </button>
          </div>

          {/* AI Review Button */}
          <button
            onClick={handleAiReview}
            disabled={isAiLoading}
            className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-black px-4 py-2.5 rounded-2xl shadow-tactile transition-all active:translate-y-0.5 disabled:opacity-50"
          >
            <Sparkles className={`w-3.5 h-3.5 text-emerald-400 ${isAiLoading ? 'animate-spin' : ''}`} />
            {isAiLoading ? 'Analyzing...' : 'AI CV Polish'}
          </button>

          {/* Download PDF Button — real PDF file (mobile-friendly) */}
          <button
            onClick={handleDownloadPdf}
            disabled={isPdfLoading}
            className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-70 text-white text-xs font-black px-5 py-2.5 rounded-2xl shadow-tactile-emerald transition-all active:translate-y-0.5"
          >
            {isPdfLoading ? (
              <>
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span>Generating…</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Split Screen Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start print:block print:w-full print:gap-0">
        {/* LEFT COLUMN: Comprehensive Form Editor */}
        <div
          className={`lg:col-span-6 space-y-4 ${
            mobileView === 'preview' ? 'hidden lg:block' : 'block'
          } print:hidden`}
        >
          {/* CV Completeness Meter */}
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] print:hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-black text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-emerald-600" />
                CV Completeness
              </span>
              <span className={`text-xs font-black ${
                completeness >= 80 ? 'text-emerald-700' : completeness >= 50 ? 'text-amber-700' : 'text-slate-500'
              }`}>
                {completeness}%
                {completeness >= 80 ? ' — Recruiter ready' : completeness >= 50 ? ' — Getting there' : ' — Keep filling'}
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  completeness >= 80 ? 'bg-emerald-500' : completeness >= 50 ? 'bg-amber-400' : 'bg-slate-300'
                }`}
                style={{ width: `${completeness}%` }}
              />
            </div>
          </div>

          {/* Section Navigation Tabs in Modern Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto bg-white p-2 rounded-2xl border border-slate-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] scrollbar-none">
            {[
              { id: 'personal', label: 'Personal', icon: User },
              { id: 'experience', label: 'Experience', icon: Briefcase },
              { id: 'education', label: 'Education', icon: GraduationCap },
              { id: 'skills', label: 'Skills', icon: Zap },
              { id: 'projects', label: 'Projects', icon: Layers },
              { id: 'ai', label: 'AI Score & Tips', icon: Sparkles, badge: aiFeedback ? `${aiFeedback.score}%` : null },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all duration-150 active:translate-y-0.5 ${
                    active
                      ? 'bg-emerald-50 text-emerald-950 border border-emerald-200/80 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-emerald-600' : ''}`} />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="ml-1 px-1.5 py-0.2 bg-emerald-600 text-white rounded text-[10px] font-black">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Form Content Cards */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.04)] space-y-5">
            {/* 1. PERSONAL INFORMATION */}
            {activeTab === 'personal' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <div>
                    <h2 className="text-base font-bold text-gray-900">Personal Details</h2>
                    <p className="text-xs text-gray-500">Contact information &amp; career positioning</p>
                  </div>
                  {/* Template selector */}
                  <div className="flex items-center gap-1.5">
                    {ACCENT_COLORS.map((color) => (
                      <button
                        key={color.hex}
                        onClick={() => updateCV((c) => ({ ...c, accentColor: color.hex }))}
                        className={`w-5 h-5 rounded-full border-2 transition ${
                          cv.accentColor === color.hex ? 'border-gray-900 scale-110 shadow-sm' : 'border-white'
                        }`}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Full Name</label>
                    <input
                      type="text"
                      value={cv.personal.name}
                      onChange={(e) =>
                        updateCV((c) => ({ ...c, personal: { ...c.personal, name: e.target.value } }))
                      }
                      placeholder="e.g. John Doe"
                      className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Target Job Title</label>
                    <input
                      type="text"
                      value={cv.personal.targetRole}
                      onChange={(e) =>
                        updateCV((c) => ({
                          ...c,
                          personal: { ...c.personal, targetRole: e.target.value },
                        }))
                      }
                      placeholder="e.g. IT Support Specialist"
                      className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Email Address</label>
                    <input
                      type="email"
                      value={cv.personal.email}
                      onChange={(e) =>
                        updateCV((c) => ({ ...c, personal: { ...c.personal, email: e.target.value } }))
                      }
                      placeholder="e.g. name@domain.com"
                      className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={cv.personal.phone}
                      onChange={(e) =>
                        updateCV((c) => ({ ...c, personal: { ...c.personal, phone: e.target.value } }))
                      }
                      placeholder="e.g. +254 700 000 000"
                      className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">City, Country</label>
                    <input
                      type="text"
                      value={cv.personal.location}
                      onChange={(e) =>
                        updateCV((c) => ({
                          ...c,
                          personal: { ...c.personal, location: e.target.value },
                        }))
                      }
                      placeholder="e.g. Nairobi, Kenya"
                      className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-gray-700 block mb-1">LinkedIn URL (optional)</label>
                    <input
                      type="text"
                      value={cv.personal.linkedin}
                      onChange={(e) =>
                        updateCV((c) => ({
                          ...c,
                          personal: { ...c.personal, linkedin: e.target.value },
                        }))
                      }
                      placeholder="linkedin.com/in/username"
                      className="w-full p-2.5 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-semibold text-gray-700 text-xs">
                      Professional Summary / Bio
                    </label>
                    <span className="text-[11px] text-gray-400">2-4 sentences recommended</span>
                  </div>
                  <textarea
                    rows={3}
                    value={cv.personal.bio}
                    onChange={(e) =>
                      updateCV((c) => ({ ...c, personal: { ...c.personal, bio: e.target.value } }))
                    }
                    placeholder="Briefly state your core background, top skills, and what value you bring to an employer..."
                    className="w-full p-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-xs leading-relaxed"
                  />
                </div>

                {/* Template selection pill */}
                <div>
                  <label className="font-semibold text-gray-700 text-xs block mb-2">CV Layout Template</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'modern', name: 'Modern Clean' },
                      { id: 'executive', name: 'Executive Navy' },
                      { id: 'tech', name: 'Emerald Tech' },
                      { id: 'minimal', name: 'Classic Minimal' },
                    ].map((tpl) => (
                      <button
                        key={tpl.id}
                        onClick={() => updateCV((c) => ({ ...c, template: tpl.id as TemplateType }))}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition ${
                          cv.template === tpl.id
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                        }`}
                      >
                        {tpl.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. WORK EXPERIENCE */}
            {activeTab === 'experience' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <div>
                    <h2 className="text-base font-bold text-gray-900">Work &amp; Volunteer Experience</h2>
                    <p className="text-xs text-gray-500">Add jobs, internships, freelance gigs or volunteering</p>
                  </div>
                  <button
                    onClick={() =>
                      updateCV((c) => ({
                        ...c,
                        experience: {
                          ...c.experience,
                          entries: [
                            ...c.experience.entries,
                            {
                              id: `exp-${Date.now()}`,
                              role: '',
                              company: '',
                              employmentType: 'Full-time',
                              location: '',
                              startDate: '',
                              endDate: '',
                              current: false,
                              achievements: '• ',
                            },
                          ],
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Role
                  </button>
                </div>

                {cv.experience.entries.length === 0 ? (
                  <div className="text-center py-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                    <Briefcase className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-gray-700">No work experience listed yet</p>
                    <p className="text-[11px] text-gray-500 max-w-xs mx-auto mt-0.5">
                      First-time job seeker? Add school leadership, community projects, or freelance tasks.
                    </p>
                  </div>
                ) : (
                  cv.experience.entries.map((entry, idx) => (
                    /* Experience Entry Card in Soft Pastel Blue */
                    <div
                      key={entry.id}
                      className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#eaf2ff] via-[#f0f6ff] to-[#e1edff] border border-blue-200/80 shadow-xs space-y-3.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-black text-blue-900 bg-white/90 px-2.5 py-0.5 rounded-md border border-white/80">
                          Position #{idx + 1}
                        </span>
                        <button
                          onClick={() =>
                            updateCV((c) => ({
                              ...c,
                              experience: {
                                ...c.experience,
                                entries: c.experience.entries.filter((e) => e.id !== entry.id),
                              },
                            }))
                          }
                          className="p-1 rounded-lg text-rose-600 hover:bg-rose-50 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="font-extrabold text-slate-900 block mb-1">Job Title / Role</label>
                          <input
                            type="text"
                            value={entry.role}
                            onChange={(e) =>
                              updateCV((c) => {
                                const entries = [...c.experience.entries];
                                entries[idx].role = e.target.value;
                                return { ...c, experience: { ...c.experience, entries } };
                              })
                            }
                            placeholder="e.g. Sales & Support Assistant"
                            className="w-full p-2.5 rounded-xl border border-slate-200 bg-white/90 focus:bg-white text-slate-900 font-semibold outline-none"
                          />
                        </div>

                        <div>
                          <label className="font-extrabold text-slate-900 block mb-1">Company / Organization</label>
                          <input
                            type="text"
                            value={entry.company}
                            onChange={(e) =>
                              updateCV((c) => {
                                const entries = [...c.experience.entries];
                                entries[idx].company = e.target.value;
                                return { ...c, experience: { ...c.experience, entries } };
                              })
                            }
                            placeholder="e.g. Safaricom / Freelance"
                            className="w-full p-2.5 rounded-xl border border-slate-200 bg-white/90 focus:bg-white text-slate-900 font-semibold outline-none"
                          />
                        </div>

                        <div>
                          <label className="font-extrabold text-slate-900 block mb-1">Start Date</label>
                          <input
                            type="text"
                            value={entry.startDate}
                            onChange={(e) =>
                              updateCV((c) => {
                                const entries = [...c.experience.entries];
                                entries[idx].startDate = e.target.value;
                                return { ...c, experience: { ...c.experience, entries } };
                              })
                            }
                            placeholder="e.g. Jan 2023"
                            className="w-full p-2.5 rounded-xl border border-slate-200 bg-white/90 focus:bg-white text-slate-900 font-semibold outline-none"
                          />
                        </div>

                        <div>
                          <label className="font-extrabold text-slate-900 block mb-1">End Date</label>
                          <input
                            type="text"
                            value={entry.current ? 'Present' : entry.endDate}
                            disabled={entry.current}
                            onChange={(e) =>
                              updateCV((c) => {
                                const entries = [...c.experience.entries];
                                entries[idx].endDate = e.target.value;
                                return { ...c, experience: { ...c.experience, entries } };
                              })
                            }
                            placeholder="e.g. Dec 2023 or Present"
                            className="w-full p-2.5 rounded-xl border border-slate-200 bg-white/90 focus:bg-white text-slate-900 font-semibold outline-none disabled:bg-gray-100"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id={`curr-${entry.id}`}
                          checked={entry.current}
                          onChange={(e) =>
                            updateCV((c) => {
                              const entries = [...c.experience.entries];
                              entries[idx].current = e.target.checked;
                              if (e.target.checked) entries[idx].endDate = 'Present';
                              return { ...c, experience: { ...c.experience, entries } };
                            })
                          }
                          className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor={`curr-${entry.id}`} className="text-xs font-semibold text-gray-700">
                          I currently work here
                        </label>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="font-extrabold text-slate-900 text-xs">
                            Key Achievements &amp; Bullet Points
                          </label>
                          <span className="text-[11px] text-slate-500 font-bold">Action Verb + Metric Result</span>
                        </div>
                        <textarea
                          rows={3}
                          value={entry.achievements}
                          onChange={(e) =>
                            updateCV((c) => {
                              const entries = [...c.experience.entries];
                              entries[idx].achievements = e.target.value;
                              return { ...c, experience: { ...c.experience, entries } };
                            })
                          }
                          placeholder="• Resolved 40+ client inquiries daily with a 98% satisfaction rating&#10;• Automated daily reporting in Excel, saving 3 hours per week"
                          className="w-full p-3 rounded-xl border border-slate-200 bg-white/90 focus:bg-white text-slate-900 font-medium outline-none text-xs leading-relaxed"
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* 3. EDUCATION */}
            {activeTab === 'education' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">Education &amp; Qualifications</h2>
                    <p className="text-xs text-slate-500 font-medium">Degree, diploma, or high school certifications</p>
                  </div>
                  <button
                    onClick={() =>
                      updateCV((c) => ({
                        ...c,
                        education: {
                          entries: [
                            ...c.education.entries,
                            {
                              id: `edu-${Date.now()}`,
                              institution: '',
                              degree: "Bachelor's Degree",
                              field: '',
                              startYear: '2020',
                              endYear: '2024',
                            },
                          ],
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-900 font-extrabold text-xs transition border border-teal-200"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Education
                  </button>
                </div>

                {cv.education.entries.map((edu, idx) => (
                  /* Education Entry Card in Soft Pastel Mint */
                  <div
                    key={edu.id}
                    className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#e6f4f1] via-[#edf7f5] to-[#dcf0eb] border border-teal-200/80 shadow-xs space-y-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-black text-teal-900 bg-white/90 px-2.5 py-0.5 rounded-md border border-white/80">
                        Education #{idx + 1}
                      </span>
                      {cv.education.entries.length > 1 && (
                        <button
                          onClick={() =>
                            updateCV((c) => ({
                              ...c,
                              education: {
                                entries: c.education.entries.filter((e) => e.id !== edu.id),
                              },
                            }))
                          }
                          className="p-1 rounded-lg text-rose-600 hover:bg-rose-50 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="font-extrabold text-slate-900 block mb-1">Institution / School</label>
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) =>
                            updateCV((c) => {
                              const entries = [...c.education.entries];
                              entries[idx].institution = e.target.value;
                              return { ...c, education: { entries } };
                            })
                          }
                          placeholder="e.g. Kenyatta University"
                          className="w-full p-2.5 rounded-xl border border-slate-200 bg-white/90 focus:bg-white text-slate-900 font-semibold outline-none"
                        />
                      </div>

                      <div>
                        <label className="font-extrabold text-slate-900 block mb-1">Degree / Level</label>
                        <input
                          type="text"
                          value={edu.degree}
                          onChange={(e) =>
                            updateCV((c) => {
                              const entries = [...c.education.entries];
                              entries[idx].degree = e.target.value;
                              return { ...c, education: { entries } };
                            })
                          }
                          placeholder="e.g. Diploma / Certificate / Degree"
                          className="w-full p-2.5 rounded-xl border border-slate-200 bg-white/90 focus:bg-white text-slate-900 font-semibold outline-none"
                        />
                      </div>

                      <div>
                        <label className="font-extrabold text-slate-900 block mb-1">Field of Study</label>
                        <input
                          type="text"
                          value={edu.field}
                          onChange={(e) =>
                            updateCV((c) => {
                              const entries = [...c.education.entries];
                              entries[idx].field = e.target.value;
                              return { ...c, education: { entries } };
                            })
                          }
                          placeholder="e.g. Computer Science / Business"
                          className="w-full p-2.5 rounded-xl border border-slate-200 bg-white/90 focus:bg-white text-slate-900 font-semibold outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="font-extrabold text-slate-900 block mb-1">Start Year</label>
                          <input
                            type="text"
                            value={edu.startYear}
                            onChange={(e) =>
                              updateCV((c) => {
                                const entries = [...c.education.entries];
                                entries[idx].startYear = e.target.value;
                                return { ...c, education: { entries } };
                              })
                            }
                            placeholder="2020"
                            className="w-full p-2.5 rounded-xl border border-slate-200 bg-white/90 focus:bg-white text-slate-900 font-semibold outline-none"
                          />
                        </div>
                        <div>
                          <label className="font-extrabold text-slate-900 block mb-1">Graduation</label>
                          <input
                            type="text"
                            value={edu.endYear}
                            onChange={(e) =>
                              updateCV((c) => {
                                const entries = [...c.education.entries];
                                entries[idx].endYear = e.target.value;
                                return { ...c, education: { entries } };
                              })
                            }
                            placeholder="2024"
                            className="w-full p-2.5 rounded-xl border border-slate-200 bg-white/90 focus:bg-white text-slate-900 font-semibold outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 4. SKILLS & KEYWORDS */}
            {activeTab === 'skills' && (
              <div className="space-y-5">
                <div className="pb-3 border-b border-slate-100">
                  <h2 className="text-base font-extrabold text-slate-900">Categorized Skills &amp; ATS Keywords</h2>
                  <p className="text-xs text-slate-500 font-medium">Recruiters and automated filters scan these tags directly</p>
                </div>

                {/* Add new skill bar */}
                <div className="flex gap-2 text-xs">
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value as any)}
                    className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 font-extrabold text-slate-800 outline-none"
                  >
                    <option value="technical">Technical</option>
                    <option value="soft">Soft Skills</option>
                    <option value="tools">Tools &amp; Apps</option>
                    <option value="languages">Languages</option>
                  </select>
                  <input
                    type="text"
                    value={newSkillInput}
                    onChange={(e) => setNewSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newSkillInput.trim()) {
                        e.preventDefault();
                        updateCV((c) => ({
                          ...c,
                          skills: {
                            ...c.skills,
                            [newSkillCategory]: [...c.skills[newSkillCategory], newSkillInput.trim()],
                          },
                        }));
                        setNewSkillInput('');
                      }
                    }}
                    placeholder="Type skill & press Enter or click Add..."
                    className="flex-1 p-2.5 rounded-xl border border-slate-200 focus:border-blue-500 outline-none font-medium"
                  />
                  <button
                    onClick={() => {
                      if (newSkillInput.trim()) {
                        updateCV((c) => ({
                          ...c,
                          skills: {
                            ...c.skills,
                            [newSkillCategory]: [...c.skills[newSkillCategory], newSkillInput.trim()],
                          },
                        }));
                        setNewSkillInput('');
                      }
                    }}
                    className="px-4 py-2.5 rounded-xl bg-blue-600 text-white font-extrabold text-xs hover:bg-blue-500 transition shadow-xs"
                  >
                    Add
                  </button>
                </div>

                {/* Quick Add Presets */}
                <div>
                  <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block mb-2">
                    Popular In-Demand Skills (Click to Add)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_SKILLS.map((skill) => (
                      <button
                        key={skill}
                        onClick={() =>
                          updateCV((c) => ({
                            ...c,
                            skills: {
                              ...c.skills,
                              technical: Array.from(new Set([...c.skills.technical, skill])),
                            },
                          }))
                        }
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-800 text-xs font-bold transition border border-slate-200/60"
                      >
                        + {skill}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Active Skills Cards in Soft Pastel Purple */}
                <div className="space-y-3 pt-2">
                  {(['technical', 'soft', 'tools', 'languages'] as const).map((cat) => (
                    <div key={cat} className="p-4 rounded-2xl bg-gradient-to-br from-[#f4e8f7] via-[#f8eef6] to-[#fae6f5] border border-purple-200/80 shadow-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-purple-900 capitalize">
                          {cat === 'tools' ? 'Tools & Software' : `${cat} Skills`}
                        </span>
                        <span className="text-[10px] font-bold text-purple-700">
                          {cv.skills[cat]?.length || 0} skills
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {cv.skills[cat]?.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 border border-white text-slate-900 text-xs font-extrabold shadow-xs"
                          >
                            {skill}
                            <button
                              onClick={() =>
                                updateCV((c) => ({
                                  ...c,
                                  skills: {
                                    ...c.skills,
                                    [cat]: c.skills[cat].filter((_, i) => i !== sIdx),
                                  },
                                }))
                              }
                              className="text-slate-400 hover:text-rose-600"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. PROJECTS & CERTIFICATIONS */}
            {activeTab === 'projects' && (
              <div className="space-y-5">
                <div className="pb-3 border-b border-slate-100">
                  <h2 className="text-base font-extrabold text-slate-900">Projects &amp; Certifications</h2>
                  <p className="text-xs text-slate-500 font-medium">Showcase your Job AI courses and real-world creations</p>
                </div>

                {/* Certifications & Badges */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="font-extrabold text-slate-900 text-xs block">
                      Certifications &amp; Credentials
                    </label>
                    <span className="text-[10px] text-slate-400 font-semibold">In-Platform &amp; External</span>
                  </div>

                  {/* Pre-populated In-Platform Certificate Suggestions */}
                  {inPlatformCerts.length > 0 && (
                    <div className="p-3 rounded-2xl bg-blue-50/70 border border-blue-200/60 space-y-2">
                      <p className="text-[11px] font-bold text-blue-900 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-blue-600" />
                        In-Platform Earned Certifications (Click to add)
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {inPlatformCerts.map((certTitle, i) => {
                          const alreadyAdded = cv.certifications.includes(certTitle);
                          return (
                            <button
                              key={i}
                              disabled={alreadyAdded}
                              onClick={() => {
                                if (!alreadyAdded) {
                                  updateCV((c) => ({
                                    ...c,
                                    certifications: [...c.certifications, certTitle],
                                  }));
                                }
                              }}
                              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition flex items-center gap-1 ${
                                alreadyAdded
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300 opacity-80 cursor-default'
                                  : 'bg-white hover:bg-blue-600 hover:text-white text-blue-700 border border-blue-200 shadow-xs'
                              }`}
                            >
                              <Plus className="w-3 h-3" />
                              <span>{certTitle}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Current Active Certifications */}
                  <div className="space-y-2">
                    {cv.certifications.map((cert, cIdx) => (
                      <div
                        key={cIdx}
                        className="flex items-center justify-between p-3 rounded-2xl bg-gradient-to-br from-[#fff4e8] via-[#fff8f0] to-[#ffeedc] border border-amber-200/80 text-xs font-extrabold text-amber-950 shadow-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0 pr-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="truncate">{cert}</span>
                        </div>
                        <button
                          onClick={() =>
                            updateCV((c) => ({
                              ...c,
                              certifications: c.certifications.filter((_, i) => i !== cIdx),
                            }))
                          }
                          className="text-slate-400 hover:text-rose-600 p-1 shrink-0"
                          title="Remove certificate"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Add Custom External Certificate Input */}
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      placeholder="e.g. Google Digital Marketing Certificate (2025)"
                      value={customCertInput}
                      onChange={(e) => setCustomCertInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && customCertInput.trim()) {
                          e.preventDefault();
                          updateCV((c) => ({
                            ...c,
                            certifications: [...c.certifications, customCertInput.trim()],
                          }));
                          setCustomCertInput('');
                        }
                      }}
                      className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-blue-500 outline-none"
                    />
                    <button
                      type="button"
                      disabled={!customCertInput.trim()}
                      onClick={() => {
                        if (customCertInput.trim()) {
                          updateCV((c) => ({
                            ...c,
                            certifications: [...c.certifications, customCertInput.trim()],
                          }));
                          setCustomCertInput('');
                        }
                      }}
                      className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-extrabold transition disabled:opacity-40 shadow-xs shrink-0"
                    >
                      Add Custom
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 6. AI SCORE & REWRITES */}
            {activeTab === 'ai' && (
              <div className="space-y-5">
                <div className="pb-3 border-b border-slate-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-extrabold text-slate-900">AI ATS Evaluation &amp; Suggestions</h2>
                      <p className="text-xs text-slate-500 font-medium">Instant feedback powered by recruiter intelligence</p>
                    </div>
                    <button
                      onClick={handleAiReview}
                      disabled={isAiLoading}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 text-purple-700 font-extrabold text-xs hover:bg-purple-100 transition border border-purple-200"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isAiLoading ? 'animate-spin' : ''}`} />
                      Re-scan
                    </button>
                  </div>
                </div>

                {isAiLoading ? (
                  <div className="text-center py-10 space-y-3">
                    <Sparkles className="w-8 h-8 text-purple-600 animate-spin mx-auto" />
                    <p className="text-xs font-bold text-slate-700">Evaluating CV against ATS benchmarks...</p>
                  </div>
                ) : aiFeedback ? (
                  <div className="space-y-4">
                    {/* Score Gauge */}
                    <div className="p-5 rounded-[28px] bg-gradient-to-br from-slate-900 to-indigo-950 text-white flex items-center justify-between shadow-md border border-slate-800">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black uppercase tracking-wider text-purple-300">
                            Estimated ATS Match Score
                          </span>
                          {aiFeedback.source === 'ai' && (
                            <span className="text-[8px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 px-1.5 py-0.5 rounded-full uppercase">
                              Live AI
                            </span>
                          )}
                        </div>
                        <h3 className="text-3xl font-black">{aiFeedback.score} / 100</h3>
                        <p className="text-xs text-slate-300 mt-0.5 font-medium">{aiFeedback.summary}</p>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                        <Zap className="w-6 h-6 text-amber-400" />
                      </div>
                    </div>

                    {/* ATS Checklist */}
                    {aiFeedback.atsChecklist?.length > 0 && (
                      <div className="p-4.5 rounded-2xl bg-white border border-slate-200 space-y-2.5 shadow-xs">
                        <h4 className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                          ATS Recruiter Checklist
                        </h4>
                        {aiFeedback.atsChecklist.map((c: any, i: number) => (
                          <div key={i} className="flex items-start gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-100">
                            {c.passed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            ) : (
                              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                            )}
                            <div className="min-w-0">
                              <p className="text-[11px] font-black text-slate-900">{c.item}</p>
                              <p className="text-[10px] text-slate-500 font-medium">{c.note}</p>
                            </div>
                            <span className={`ml-auto text-[8px] font-black px-2 py-0.5 rounded-full shrink-0 ${
                              c.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                            }`}>
                              {c.passed ? 'PASS' : 'FIX'}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Quick-Add Suggested Skills */}
                    {aiFeedback.suggestedSkills && (
                      (aiFeedback.suggestedSkills.technical?.length || 0) +
                        (aiFeedback.suggestedSkills.soft?.length || 0) +
                        (aiFeedback.suggestedSkills.tools?.length || 0) >
                      0 && (
                        <div className="p-4.5 rounded-2xl bg-gradient-to-br from-[#f5f0ff] to-[#faf5ff] border border-purple-200 space-y-3 shadow-xs">
                          <h4 className="text-xs font-extrabold text-purple-950 flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 text-purple-600" />
                            Recommended Skills — Tap to Add
                          </h4>
                          {(['technical', 'soft', 'tools'] as const).map((cat) => {
                            const skills = aiFeedback.suggestedSkills?.[cat] || [];
                            if (skills.length === 0) return null;
                            const label = cat === 'technical' ? 'Technical' : cat === 'soft' ? 'Soft Skills' : 'Tools & Apps';
                            return (
                              <div key={cat}>
                                <span className="text-[9px] font-black text-purple-400 uppercase tracking-wider block mb-1.5">
                                  {label}
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                  {skills.map((skill: string) => {
                                    const alreadyHas =
                                      cv.skills[cat]?.some(
                                        (s: string) => s.toLowerCase().trim() === skill.toLowerCase().trim()
                                      ) || addedSkills.has(`${cat}:${skill}`);
                                    return (
                                      <button
                                        key={skill}
                                        disabled={alreadyHas}
                                        onClick={() => {
                                          updateCV((c) => ({
                                            ...c,
                                            skills: {
                                              ...c.skills,
                                              [cat]: Array.from(new Set([...(c.skills[cat] || []), skill])),
                                            },
                                          }));
                                          setAddedSkills((prev) => new Set(prev).add(`${cat}:${skill}`));
                                        }}
                                        className={`px-3 py-1.5 rounded-xl text-[11px] font-black transition border ${
                                          alreadyHas
                                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 cursor-default'
                                            : 'bg-white text-purple-800 border-purple-200 hover:bg-purple-600 hover:text-white hover:border-purple-600 active:translate-y-0.5'
                                        }`}
                                      >
                                        {alreadyHas ? '✓ ' : '+ '}
                                        {skill}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )
                    )}

                    {/* Strengths in Soft Pastel Mint */}
                    <div className="p-4.5 rounded-2xl bg-gradient-to-br from-[#e6f4f1] to-[#dcf0eb] border border-teal-200 space-y-2 shadow-xs">
                      <h4 className="text-xs font-extrabold text-teal-950 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        Key Recruiter Strengths
                      </h4>
                      <ul className="text-xs text-teal-900 space-y-1 pl-5 list-disc font-medium">
                        {aiFeedback.strengths?.map((s: string, i: number) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Improvements in Soft Pastel Peach/Amber */}
                    <div className="p-4.5 rounded-2xl bg-gradient-to-br from-[#fff4e8] to-[#ffeedc] border border-amber-200 space-y-2 shadow-xs">
                      <h4 className="text-xs font-extrabold text-amber-950 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-amber-600" />
                        High-Impact Improvements
                      </h4>
                      <ul className="text-xs text-amber-900 space-y-1 pl-5 list-disc font-medium">
                        {aiFeedback.improvements?.map((imp: string, i: number) => (
                          <li key={i}>{imp}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Rewritten Bullet Suggestions */}
                    {aiFeedback.rewrittenBullets?.length > 0 && (
                      <div className="space-y-2 pt-2">
                        <h4 className="text-xs font-black text-slate-900">
                          AI-Optimized Bullet Points (1-Click Apply)
                        </h4>
                        {aiFeedback.rewrittenBullets.map((item: any, i: number) => {
                          const expIdx = typeof item.experienceIndex === 'number' ? item.experienceIndex : 0;
                          const targetCompany = cv.experience.entries[expIdx]?.company || cv.experience.entries[expIdx]?.role || `Experience #${expIdx + 1}`;
                          return (
                            <div
                              key={i}
                              className="p-3.5 rounded-2xl bg-gradient-to-br from-[#eaf2ff] to-[#f0f6ff] border border-blue-200 space-y-2 text-xs"
                            >
                              <p className="text-slate-400 line-through text-[11px] font-medium">{item.original}</p>
                              <p className="font-extrabold text-slate-900 bg-white p-2.5 rounded-xl border border-white/90">
                                ✨ {item.improved}
                              </p>
                              <button
                                onClick={() => handleApplyRewrite(expIdx, item.improved)}
                                className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-[11px] transition shadow-xs active:translate-y-0.5"
                              >
                                + Apply to {targetCompany}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8 bg-gray-50 rounded-2xl border border-dashed border-gray-200 space-y-2">
                    <Sparkles className="w-7 h-7 text-purple-500 mx-auto" />
                    <p className="text-xs font-bold text-gray-800">Scan your CV with AI</p>
                    <p className="text-[11px] text-gray-500 max-w-xs mx-auto">
                      Click below to get instant ATS scoring and action-verb improvements.
                    </p>
                    <button
                      onClick={handleAiReview}
                      className="px-4 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs hover:bg-purple-700 transition shadow-md"
                    >
                      Run AI Scan Now
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Real-Time Interactive Live A4 Document Preview */}
        <div
          className={`lg:col-span-6 sticky top-20 space-y-3 ${
            mobileView === 'editor' ? 'hidden lg:block' : 'block'
          } print:w-full print:static print:block print:p-0 print:m-0 print:space-y-0`}
        >
          {/* Zoom and Document Toolbar */}
          <div className="flex items-center justify-between bg-white px-4 py-2 rounded-2xl border border-gray-200 text-xs text-gray-600 shadow-xs print:hidden">
            <span className="font-bold flex items-center gap-1.5 text-gray-900">
              <Eye className="w-4 h-4 text-blue-600" />
              Live A4 Document
            </span>
            <div className="flex items-center gap-2">
              <span className="text-gray-400 font-mono text-[11px]">A4 • Real-Time</span>
              <button
                onClick={handlePrint}
                className="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 font-bold text-gray-800 transition flex items-center gap-1 text-[11px]"
              >
                <Printer className="w-3 h-3" /> Print
              </button>
            </div>
          </div>

          {/* Printable A4 Canvas Container */}
          <div className="bg-slate-200/80 p-3 sm:p-5 rounded-3xl overflow-x-auto shadow-inner print:p-0 print:bg-white print:overflow-visible print:shadow-none print:rounded-none print:w-full">
            <CVDocumentView cv={cv} />
          </div>
        </div>
      </div>

      {/* Auto-save Toast Notification */}
      {showSavedToast && (
        <div className="fixed bottom-20 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2.5 border border-slate-700 animate-slide-up text-xs font-semibold print:hidden">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>CV Saved &amp; Synced to Job AI</span>
        </div>
      )}
    </div>
  );
}
