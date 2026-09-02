'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  UserCheck, 
  Building2, 
  ArrowRight, 
  Target, 
  Check 
} from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get('role') === 'employer' ? 'EMPLOYER' : 'STUDENT';

  const [step, setStep] = useState(1);
  const [role, setRole] = useState<'STUDENT' | 'EMPLOYER'>(initialRole);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Student questions state
  const [targetField, setTargetField] = useState('Digital Marketing & Tech');
  const [experienceLevel, setExperienceLevel] = useState('Beginner (No prior experience)');
  const [learningGoal, setLearningGoal] = useState('Get my first entry-level job');

  // Employer questions state
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('Technology & Services');

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Post role & answers to backend API -> updates Prisma DB & Clerk metadata
      await fetch('/api/user/role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role,
          targetRole: targetField,
          experienceLevel,
          learningGoal,
          companyName,
          industry
        })
      });
    } catch (err) {
      console.warn("API role save notice:", err);
    } finally {
      setIsSubmitting(false);
      // Clean branching redirect with zero dead-ends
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
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold">
           <Target className="w-3.5 h-3.5 text-blue-600" />
          <span>Step {step} of 2 — Quick Profile Setup</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Welcome to Job AI!
        </h1>
        <p className="text-base text-slate-600">
          Let's tailor your career platform experience in under 60 seconds.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
        <div 
          className="bg-blue-600 h-full transition-all duration-300" 
          style={{ width: step === 1 ? '50%' : '100%' }}
        />
      </div>

      {/* Step 1: Role Selection */}
      {step === 1 && (
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-slate-900 text-center">
            How will you be using Job AI?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Student Role */}
            <button
              type="button"
              onClick={() => setRole('STUDENT')}
              className={`p-6 rounded-2xl border-2 text-left flex flex-col justify-between space-y-4 transition touch-target ${
                role === 'STUDENT'
                  ? 'border-blue-600 bg-blue-50/50 shadow-xs'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                  <UserCheck className="w-6 h-6" />
                </div>
                {role === 'STUDENT' && (
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center">
                    <Check className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Student / Job Seeker</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Learn skills with free courses, get AI career coaching, and apply for jobs.
                </p>
              </div>
            </button>

            {/* Employer Role */}
            <button
              type="button"
              onClick={() => setRole('EMPLOYER')}
              className={`p-6 rounded-2xl border-2 text-left flex flex-col justify-between space-y-4 transition touch-target ${
                role === 'EMPLOYER'
                  ? 'border-indigo-600 bg-indigo-50/50 shadow-xs'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <Building2 className="w-6 h-6" />
                </div>
                {role === 'EMPLOYER' && (
                  <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                    <Check className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Employer / Recruiter</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Post job openings directly and match with skilled, verified candidates.
                </p>
              </div>
            </button>

          </div>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg py-4 rounded-2xl shadow-md transition flex items-center justify-center gap-2 touch-target"
          >
            <span>Continue</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Step 2: 2-3 Short Profile Questions */}
      {step === 2 && (
        <form onSubmit={handleComplete} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900">
              {role === 'STUDENT' ? 'Tell us about your career goals' : 'Tell us about your organization'}
            </h2>
            <p className="text-sm text-slate-500">
              This helps your AI coach recommend the best starting courses and matches.
            </p>
          </div>

          {role === 'STUDENT' ? (
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="block text-base font-semibold text-slate-900">
                  1. What career field interests you most?
                </label>
                <select
                  value={targetField}
                  onChange={(e) => setTargetField(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-slate-300 text-base bg-white focus:ring-2 focus:ring-blue-600 touch-target"
                >
                  <option>Digital Marketing & Social Media</option>
                  <option>Artificial Intelligence & Prompting</option>
                  <option>Data Analytics & Spreadsheets</option>
                  <option>Cybersecurity & IT Support</option>
                  <option>Web Development & Coding</option>
                  <option>Workforce & Soft Skills</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-base font-semibold text-slate-900">
                  2. What is your current tech experience level?
                </label>
                <select
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-slate-300 text-base bg-white focus:ring-2 focus:ring-blue-600 touch-target"
                >
                  <option>Beginner (I want plain language, easy instructions)</option>
                  <option>Intermediate (I know computer basics well)</option>
                  <option>Advanced (I am ready for technical projects)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-base font-semibold text-slate-900">
                  3. What is your primary goal right now?
                </label>
                <select
                  value={learningGoal}
                  onChange={(e) => setLearningGoal(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-slate-300 text-base bg-white focus:ring-2 focus:ring-blue-600 touch-target"
                >
                  <option>Earn my first free certificate</option>
                  <option>Build an ATS-friendly CV</option>
                  <option>Prepare for job interviews</option>
                  <option>Find an entry-level job or internship</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="block text-base font-semibold text-slate-900">
                  Company / Organization Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Acme Tech Innovations"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-slate-300 text-base bg-white focus:ring-2 focus:ring-indigo-600 touch-target"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-base font-semibold text-slate-900">
                  Industry Category
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-slate-300 text-base bg-white focus:ring-2 focus:ring-indigo-600 touch-target"
                >
                  <option>Technology & Software</option>
                  <option>Digital Marketing & Media</option>
                  <option>Business & Professional Services</option>
                  <option>Non-Profit / Education</option>
                  <option>Customer Support & Sales</option>
                </select>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-4 rounded-2xl transition touch-target"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-2/3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg py-4 rounded-2xl shadow-md transition flex items-center justify-center gap-2 touch-target disabled:opacity-50"
            >
              <span>{isSubmitting ? 'Saving Profile...' : 'Go to My Dashboard'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </form>
      )}

    </div>
  );
}
