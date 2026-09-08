'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SignUp } from '@clerk/nextjs';
import { ArrowLeft, Shield } from 'lucide-react';

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] text-slate-900 flex flex-col justify-between p-4 sm:p-8 relative selection:bg-emerald-100 selection:text-emerald-900">
      {/* Subtle dot matrix background */}
      <div
        className="absolute inset-0 opacity-[0.45] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#cbd5e1 1.1px, transparent 1.1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      {/* Top Bar with Back Button */}
      <div className="max-w-md w-full mx-auto flex items-center justify-between relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200/80 shadow-sm hover:border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-slate-500" />
          <span>Back to Home</span>
        </Link>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-extrabold shadow-sm">
          <Shield className="w-3 h-3 text-emerald-600" />
          <span>100% Free Platform</span>
        </div>
      </div>

      {/* Main Centered Floating Auth Card */}
      <div className="max-w-md w-full mx-auto my-auto py-6 relative z-10">
        <div className="bg-white/95 backdrop-blur-md rounded-3xl border border-slate-100 shadow-[0_8px_40px_rgba(0,0,0,0.06)] p-6 sm:p-8 space-y-6">
          {/* Logo & Header */}
          <div className="text-center space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5 justify-center">
              <div className="relative w-10 h-10 rounded-2xl overflow-hidden shadow-sm border border-slate-200 shrink-0">
                <Image
                  src="/icon.png"
                  alt="Job AI Icon"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="relative h-8 w-32 overflow-hidden shrink-0">
                <Image
                  src="/logo-light.png"
                  alt="Job AI Technologies"
                  fill
                  className="object-contain object-left"
                  priority
                />
              </div>
            </Link>

            <div className="space-y-1">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                Create Your Job AI Account
              </h1>
              <p className="text-xs font-semibold text-slate-500">
                Start learning free and unlock 1-click job matching.
              </p>
            </div>
          </div>

          {/* Clerk SignUp Component with Custom Styling */}
          <div className="flex justify-center">
            <SignUp
              path="/sign-up"
              routing="path"
              signInUrl="/sign-in"
              appearance={{
                variables: {
                  colorPrimary: '#16a34a',
                  colorText: '#0f172a',
                  colorTextSecondary: '#64748b',
                  borderRadius: '0.75rem',
                  fontFamily: 'inherit',
                },
                elements: {
                  rootBox: 'w-full flex justify-center',
                  card: 'w-full shadow-none p-0 border-none bg-transparent',
                  headerTitle: 'hidden',
                  headerSubtitle: 'hidden',
                  socialButtonsBlockButton:
                    'bg-slate-50 border border-slate-200 hover:bg-slate-100 hover:border-slate-300 text-slate-700 font-extrabold text-xs rounded-xl py-2.5 transition shadow-sm',
                  formButtonPrimary:
                    'bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl py-3 shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-[3px] transition',
                  formFieldInput:
                    'bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition font-medium',
                  footerActionLink: 'text-emerald-600 hover:text-emerald-700 font-extrabold text-xs',
                  dividerLine: 'bg-slate-200',
                  dividerText: 'text-slate-400 text-[11px] font-bold uppercase',
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-md w-full mx-auto text-center py-2 relative z-10">
        <p className="text-[11px] font-semibold text-slate-400">
          &copy; {new Date().getFullYear()} Job AI Technologies • Silicon Village Tech Hub
        </p>
      </div>
    </div>
  );
}
