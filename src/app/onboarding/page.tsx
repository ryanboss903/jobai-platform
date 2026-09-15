'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import {
  UserCheck,
  Building2,
  ArrowRight,
  Target,
  Check,
  Plus,
  X,
  Sparkles,
  Briefcase,
  GraduationCap,
  Heart,
  Globe,
} from 'lucide-react';

const SKILL_SUGGESTIONS: Record<string, string[]> = {
  Tech: ['IT Support', 'Networking', 'SQL', 'Excel', 'Windows/Linux', 'Python', 'Web Basics', 'Data Analysis'],
  'Customer Support': ['Zendesk', 'Customer Service', 'Email Etiquette', 'Conflict Resolution', 'Live Chat', 'Communication'],
  Sales: ['B2B Sales', 'Lead Qualification', 'CRM Management', 'Presentation', 'Negotiation'],
  Admin: ['Google Sheets', 'Calendar Management', 'Data Entry', 'Slack', 'Office Operations'],
  Marketing: ['Social Media', 'Content Creation', 'Canva', 'Meta Ads', 'Copywriting', 'SEO'],
};

export default function OnboardingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useUser();
  const initialRole = searchParams.get('role') === 'employer' ? 'EMPLOYER' : 'STUDENT';

  const [step, setStep] = useState(1);
  const [role, setRole] = useState<'STUDENT' | 'EMPLOYER'>(initialRole);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Name fields (pre-fill from Clerk if available)
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');

  // Comprehensive Student Profile State
  const [targetRole, setTargetRole] = useState('Junior IT Support Specialist');
  const [category, setCategory] = useState('Tech');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    'IT Support',
    'Customer Service',
    'Communication',
  ]);
  const [customSkillInput, setCustomSkillInput] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('Entry-Level (0-2 years)');
  const [educationLevel, setEducationLevel] = useState("Bachelor's / Certificate");
  const [locationPreference, setLocationPreference] = useState('Hybrid / Remote');

  // Employer Profile State
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('Technology & Services');
  const [hiringGoal, setHiringGoal] = useState('Entry-Level & Internships');

  const addCustomSkill = () => {
    const trimmed = customSkillInput.trim();
    if (trimmed && !selectedSkills.includes(trimmed)) {
      setSelectedSkills([...selectedSkills, trimmed]);
      setCustomSkillInput('');
    }
  };

  const removeSkill = (skill: string) => {
    setSelectedSkills(selectedSkills.filter((s) => s !== skill));
  };

  const toggleSkillSuggestion = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      removeSkill(skill);
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Save name to Clerk if provided and different
    if (user && (firstName.trim() || lastName.trim())) {
      try {
        await user.update({
          firstName: firstName.trim() || undefined,
          lastName: lastName.trim() || undefined,
        });
      } catch (err) {
        console.warn('Clerk name save notice:', err);
      }
    }

    const onboardingPayload =
      role === 'STUDENT'
        ? {
            role,
            targetRole,
            category,
            skills: selectedSkills,
            experienceLevel,
            educationLevel,
            locationPreference,
            onboarded: true,
          }
        : {
            role,
            companyName,
            industry,
            hiringGoal,
            onboarded: true,
          };

    try {
      await fetch('/api/user/role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role,
          targetRole: role === 'STUDENT' ? targetRole : companyName,
          skills: selectedSkills,
          bio: role === 'STUDENT' ? `Targeting ${targetRole} in ${category}` : `${companyName} (${industry})`,
          onboardingData: onboardingPayload,
        }),
      });
    } catch (err) {
      console.warn('API role save notice:', err);
    } finally {
      setIsSubmitting(false);
      // Clean role-aware routing
      if (role === 'EMPLOYER') {
        router.push('/employer');
      } else {
        router.push('/student');
      }
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black border border-emerald-200">
          <Target className="w-3.5 h-3.5 text-emerald-600" />
          <span>Step {step} of 2 — Personalized Career Setup</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display">
          Welcome to Job AI Platform!
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 font-medium max-w-md mx-auto">
          Tailor your career coach &amp; AI job matching profile in under 60 seconds.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
        <div
          className="bg-emerald-500 h-full transition-all duration-500 ease-out"
          style={{ width: step === 1 ? '50%' : '100%' }}
        />
      </div>

      {/* Step 1: Role Selection */}
      {step === 1 && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-6">
          <h2 className="text-lg font-black text-slate-900 text-center font-display">
            How will you be using Job AI?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Student Role */}
            <button
              type="button"
              onClick={() => setRole('STUDENT')}
              className={`p-6 rounded-2xl border-2 text-left flex flex-col justify-between space-y-4 transition ${
                role === 'STUDENT'
                  ? 'border-emerald-500 bg-gradient-to-br from-emerald-50 via-green-50 to-emerald-100/60 shadow-sm'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold shadow-[0_3px_0_#15803d]">
                  <UserCheck className="w-6 h-6" />
                </div>
                {role === 'STUDENT' && (
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                    <Check className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Student / Job Seeker</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">
                  Earn verified certificates, build your CV, get AI coaching, and apply to matched jobs.
                </p>
              </div>
            </button>

            {/* Employer Role */}
            <button
              type="button"
              onClick={() => setRole('EMPLOYER')}
              className={`p-6 rounded-2xl border-2 text-left flex flex-col justify-between space-y-4 transition ${
                role === 'EMPLOYER'
                  ? 'border-emerald-500 bg-gradient-to-br from-emerald-50 via-green-50 to-emerald-100/60 shadow-sm'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold shadow-[0_3px_0_#15803d]">
                  <Building2 className="w-6 h-6" />
                </div>
                {role === 'EMPLOYER' && (
                  <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                    <Check className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Employer / Recruiter</h3>
                <p className="text-xs text-slate-600 mt-1 font-medium leading-relaxed">
                  Post opportunities and receive AI-matched applications from certified candidates.
                </p>
              </div>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base py-3.5 rounded-2xl shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-[3px] transition flex items-center justify-center gap-2"
          >
            <span>Continue</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Step 2: Thorough Profile Setup */}
      {step === 2 && (
        <form onSubmit={handleComplete} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-6">
          <div className="space-y-1">
            <h2 className="text-lg font-black text-slate-900 font-display">
              {role === 'STUDENT' ? 'Tell us about your career goals & skills' : 'Tell us about your organization'}
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              This data directly powers your AI Job Matcher and personalized recommendations.
            </p>
          </div>

          {role === 'STUDENT' ? (
            <div className="space-y-5">
              {/* Name Fields */}
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200/60 space-y-3">
                <p className="text-xs font-black text-emerald-800 font-display">Your name (appears on certificates)</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold text-slate-700">First Name</label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-xs font-medium focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold text-slate-700">Last Name</label>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-xs font-medium focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Target Role */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-900">Target Role / Desired Job Title</label>
                <input
                  type="text"
                  required
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. Customer Support Associate, Junior IT Support Specialist"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none"
                />
              </div>

              {/* Category */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-900">Primary Industry Field</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white outline-none focus:ring-2 focus:ring-emerald-100 focus:border-emerald-500"
                >
                  <option value="Tech">Tech &amp; IT Support</option>
                  <option value="Customer Support">Customer Support &amp; CX</option>
                  <option value="Sales">Sales &amp; Business Development</option>
                  <option value="Admin">Admin &amp; Operations</option>
                  <option value="Marketing">Digital Marketing &amp; Content</option>
                </select>
              </div>

              {/* Skills selection with suggestion chips + custom field */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold text-slate-900">
                  Select Your Current &amp; Target Skills (Powers AI Matcher)
                </label>

                {/* Suggestions */}
                <div className="flex flex-wrap gap-1.5 p-3 rounded-2xl bg-[#f8f9fa] border border-slate-100">
                  {(SKILL_SUGGESTIONS[category] || []).map((skill) => {
                    const isSelected = selectedSkills.includes(skill);
                    return (
                      <button
                        type="button"
                        key={skill}
                        onClick={() => toggleSkillSuggestion(skill)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition border ${
                          isSelected
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300'
                        }`}
                      >
                        {skill} {isSelected ? '✓' : '+'}
                      </button>
                    );
                  })}
                </div>

                {/* Custom skill add input */}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={customSkillInput}
                    onChange={(e) => setCustomSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomSkill();
                      }
                    }}
                    placeholder="Add custom skill (e.g. Zendesk, Canva, SQL)..."
                    className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  />
                  <button
                    type="button"
                    onClick={addCustomSkill}
                    className="px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-700 font-extrabold text-xs border border-emerald-200 hover:bg-emerald-100 transition"
                  >
                    Add Skill
                  </button>
                </div>

                {/* Active Selected Skills Chips */}
                {selectedSkills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedSkills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-extrabold"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => removeSkill(skill)}
                          className="text-emerald-400 hover:text-emerald-700"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Experience Level & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-900">Experience Level</label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  >
                    <option>Entry-Level (0-2 years)</option>
                    <option>Internship / Student</option>
                    <option>Mid-Level (2+ years)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-900">Work Location Preference</label>
                  <select
                    value={locationPreference}
                    onChange={(e) => setLocationPreference(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  >
                    <option>Hybrid / Remote</option>
                    <option>Remote Only</option>
                    <option>On-site Only</option>
                  </select>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Name Fields for Employer */}
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200/60 space-y-3">
                <p className="text-xs font-black text-emerald-800 font-display">Your name (appears on certificates)</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold text-slate-700">First Name</label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-xs font-medium focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold text-slate-700">Last Name</label>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-200 bg-white text-xs font-medium focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-900">Company Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Flutterwave Global, Safaricom"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-900">Industry Category</label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                >
                  <option>Technology &amp; Software</option>
                  <option>Digital Marketing &amp; Media</option>
                  <option>Financial Services &amp; E-Commerce</option>
                  <option>Customer Support &amp; Operations</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-900">Primary Hiring Focus</label>
                <select
                  value={hiringGoal}
                  onChange={(e) => setHiringGoal(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                >
                  <option>Entry-Level &amp; Internships</option>
                  <option>Certified Skill Graduates</option>
                  <option>Full-Time Roles</option>
                </select>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold py-3.5 rounded-2xl text-xs transition"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-2/3 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm py-3.5 rounded-2xl shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-[3px] transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>{isSubmitting ? 'Saving Profile...' : 'Complete Setup & Enter Platform'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
