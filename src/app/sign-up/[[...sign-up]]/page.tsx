'use client';

import React from 'react';
import { SignUp } from "@clerk/nextjs";
import { GraduationCap, BookOpen, Bot, Award } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex">
      {/* Left - Branding */}
      <div className="hidden lg:flex lg:w-[45%] bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-900 relative overflow-hidden flex-col justify-between px-14 py-14">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute top-1/3 -left-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-60 h-60 bg-teal-500/8 rounded-full blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-sm border border-white/5">
              <GraduationCap className="w-5 h-5 text-emerald-400" />
            </div>
            <span className="text-sm font-semibold text-white/90 tracking-wide">Job AI</span>
          </div>
        </div>

        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <h1 className="text-[2.75rem] leading-[1.1] font-bold text-white tracking-tight">
              Build skills that
              <br />
              <span className="text-emerald-400">open doors</span>
            </h1>
            <p className="text-[15px] text-emerald-200/60 max-w-sm leading-relaxed">
              Join thousands of learners building real career skills — completely free, no catch.
            </p>
          </div>

          <div className="space-y-3.5">
            {[
              { icon: BookOpen, text: "Structured, expert-led courses", sub: "12-24 hour programs with quizzes" },
              { icon: Bot, text: "Personalised AI coaching", sub: "Get guidance on CVs, interviews, and next steps" },
              { icon: Award, text: "Earn verified certificates", sub: "Share on LinkedIn or include in applications" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-white/[0.06] flex items-center justify-center shrink-0 mt-0.5 border border-white/[0.04]">
                  <item.icon className="w-4 h-4 text-emerald-400/80" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white/90">{item.text}</p>
                  <p className="text-xs text-emerald-200/40 mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-xs text-emerald-200/25">
            &copy; {new Date().getFullYear()} Job AI. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right - Sign Up Form */}
      <div className="flex-1 flex items-center justify-center px-6 sm:px-10 bg-white">
        <div className="w-full max-w-[380px] space-y-8">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center shadow-sm">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-[15px] font-bold text-gray-900 tracking-tight">Job AI</span>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-[1.35rem] font-bold text-gray-900 tracking-tight">Create your account</h2>
            <p className="text-[13px] text-gray-500 leading-relaxed">
              Start learning and get job-ready in minutes.
            </p>
          </div>

          <SignUp
            routing="path"
            path="/sign-up"
            signInUrl="/sign-in"
            afterSignUpUrl="/onboarding"
          />

          <p className="text-center text-[11px] text-gray-400 leading-relaxed">
            By continuing you agree to Job AI&apos;s{" "}
            <span className="text-gray-500 underline underline-offset-2 cursor-pointer hover:text-gray-700 transition">Terms</span>{" "}
            and{" "}
            <span className="text-gray-500 underline underline-offset-2 cursor-pointer hover:text-gray-700 transition">Privacy Policy</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
