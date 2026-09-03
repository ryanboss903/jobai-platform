'use client';

import React from 'react';
import { SignUp } from '@clerk/nextjs';
import { GraduationCap, BookOpen, Bot, Award, Target, Zap, Shield, Sparkles } from 'lucide-react';

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#e6f4f1] via-[#f0faf8] to-[#def5f0] flex flex-col justify-between p-4 sm:p-8">
      {/* Top Navbar */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between py-2">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-md shadow-teal-500/20 font-black text-lg">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="text-xl font-black text-slate-900 tracking-tight">Job AI</span>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-black border border-teal-200">
          <Shield className="w-3.5 h-3.5 text-teal-600" />
          <span>Silicon Village Tech Hub</span>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-5xl w-full mx-auto my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Branding Card */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-teal-200/80 text-teal-900 text-xs font-black shadow-xs">
            <Zap className="w-3.5 h-3.5 text-teal-600" />
            <span>100% Free • Verified Career Platform</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Create Your Free Account on <br />
              <span className="bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 bg-clip-text text-transparent">
                Job AI Platform
              </span>
            </h1>
            <p className="text-sm sm:text-base font-medium text-slate-600 leading-relaxed max-w-md">
              Build in-demand skills, earn shareable certificates, get AI career coaching, and connect directly with verified employers.
            </p>
          </div>

          {/* Soft Pastel Feature Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {[
              { icon: BookOpen, title: 'Expert-Led Courses', desc: 'Practical 12-24 hour modules' },
              { icon: Bot, title: 'AI Career Coach', desc: 'CV review & interview prep' },
              { icon: Award, title: 'Shareable Credentials', desc: 'Verified digital certificates' },
              { icon: Target, title: 'Employer Matching', desc: 'Direct 1-click job application' },
            ].map((feat, i) => (
              <div
                key={i}
                className="p-3.5 rounded-2xl bg-white/80 border border-teal-100/80 shadow-2xs flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center shrink-0 font-bold">
                  <feat.icon className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900">{feat.title}</h4>
                  <p className="text-[11px] font-medium text-slate-500">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Soft Pastel Auth Card */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-md p-6 sm:p-8 rounded-3xl bg-white/90 backdrop-blur-md border border-teal-200/80 shadow-xl shadow-teal-500/5 space-y-6">
            <div className="space-y-1.5 text-center">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Create Account</h2>
              <p className="text-xs font-semibold text-slate-500">
                Join in seconds to unlock full platform access
              </p>
            </div>

            <div className="flex justify-center">
              <SignUp
                routing="path"
                path="/sign-up"
                signInUrl="/sign-in"
                fallbackRedirectUrl="/onboarding"
                appearance={{
                  elements: {
                    rootBox: 'w-full flex justify-center',
                    card: 'w-full shadow-none p-0 border-none bg-transparent',
                    socialButtonsBlockButton:
                      'bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-700 font-extrabold text-xs rounded-xl py-2.5 transition',
                    formButtonPrimary:
                      'bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl py-3 shadow-md shadow-teal-500/20 transition',
                    formFieldInput:
                      'bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition font-medium',
                    footerActionLink: 'text-teal-600 hover:text-teal-700 font-extrabold text-xs',
                  },
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl w-full mx-auto text-center py-4 border-t border-teal-100/60">
        <p className="text-xs font-semibold text-slate-400">
          &copy; {new Date().getFullYear()} Job AI Technologies &amp; Silicon Village Tech Hub. All rights reserved.
        </p>
      </div>
    </div>
  );
}
