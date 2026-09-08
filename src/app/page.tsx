'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@clerk/nextjs';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Award,
  Briefcase,
  Check,
  Clock,
  Building,
  GraduationCap,
  Calendar,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';

export default function HomePage() {
  const { isSignedIn } = useAuth();
  const [dashboardUrl, setDashboardUrl] = React.useState('/student');

  React.useEffect(() => {
    if (isSignedIn) {
      fetch('/api/user/me')
        .then((res) => res.json())
        .then((data) => {
          if (data.user?.role === 'EMPLOYER') {
            setDashboardUrl('/employer');
          } else {
            setDashboardUrl('/student');
          }
        })
        .catch(() => {});
    }
  }, [isSignedIn]);

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-[#fafbfc]/85 backdrop-blur-md border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8 rounded-xl overflow-hidden shadow-xs border border-slate-200 shrink-0">
              <Image
                src="/icon.png"
                alt="Job AI Icon"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="relative h-7 w-28 overflow-hidden shrink-0">
              <Image
                src="/logo-light.png"
                alt="Job AI Technologies"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-bold text-slate-600">
            <Link href="/courses" className="hover:text-slate-900 transition">
              Courses
            </Link>
            <Link href="/coach" className="hover:text-slate-900 transition">
              Career Coach
            </Link>
            <Link href="/jobs" className="hover:text-slate-900 transition">
              Job Board
            </Link>
            <Link href="/certificates" className="hover:text-slate-900 transition">
              Certificates
            </Link>
          </nav>

          {/* Auth CTA */}
          <div className="flex items-center gap-3">
            {isSignedIn ? (
              <Link
                href={dashboardUrl}
                className="h-10 px-5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black transition shadow-md shadow-blue-500/20 inline-flex items-center gap-2"
              >
                <span>Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="hidden sm:inline-flex text-xs font-bold text-slate-600 hover:text-slate-900 transition px-3 py-2"
                >
                  Sign in
                </Link>
                <Link
                  href="/sign-up"
                  className="h-10 px-5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-black transition shadow-md shadow-blue-500/20 inline-flex items-center gap-1.5"
                >
                  <span>Get started</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 md:pt-16 md:pb-32">
        {/* Subtle dot matrix background */}
        <div
          className="absolute inset-0 opacity-[0.45] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#cbd5e1 1.1px, transparent 1.1px)`,
            backgroundSize: '24px 24px',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 relative">
          {/* FLOATING CARD 1: Top Left Sticky Note with 3D checkmark tile */}
          <div className="hidden lg:block absolute left-4 xl:left-8 top-4 z-10 animate-fade-in">
            <div className="relative">
              {/* Yellow Post-it Note */}
              <div className="w-56 p-4 rounded-2xl bg-[#fef9c3] border border-amber-200/80 shadow-lg shadow-amber-500/5 rotate-[-4deg] relative text-slate-800 space-y-1.5 transition-transform hover:rotate-0 duration-300">
                <div className="w-3 h-3 rounded-full bg-rose-500 mx-auto shadow-xs" />
                <p className="font-handwriting text-xs font-semibold leading-snug pt-1 text-amber-950">
                  Build your verified CV to unlock 1-click job apply with employer matching.
                </p>
              </div>

              {/* 3D Checkmark Square Badge */}
              <div className="absolute -bottom-6 -left-4 w-14 h-14 rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-300/40 flex items-center justify-center rotate-6 transition-transform hover:rotate-0 duration-300">
                <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs">
                  <Check className="w-5 h-5 stroke-[3]" />
                </div>
              </div>
            </div>
          </div>

          {/* FLOATING CARD 2: Top Right Reminders / Interview Prep */}
          <div className="hidden lg:block absolute right-4 xl:right-8 top-2 z-10">
            <div className="relative">
              {/* Folder tab card */}
              <div className="w-64 p-4 rounded-3xl bg-white border border-slate-200/80 shadow-xl shadow-slate-300/30 rotate-[3deg] space-y-3 transition-transform hover:rotate-0 duration-300">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-slate-800">Coach Sessions</span>
                  <span className="text-[10px] font-bold text-slate-400">Scheduled</span>
                </div>

                <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                  <p className="text-xs font-black text-slate-900">Mock Interview</p>
                  <p className="text-[11px] text-slate-500 font-medium">Job AI Career Coach</p>
                  <div className="flex items-center gap-1.5 pt-1 text-[10px] font-bold text-teal-700">
                    <Clock className="w-3 h-3" />
                    <span>Today • 14:00 - 14:30</span>
                  </div>
                </div>
              </div>

              {/* 3D Stopwatch Badge */}
              <div className="absolute -top-4 -left-5 w-13 h-13 rounded-2xl bg-white border border-slate-100 shadow-lg shadow-slate-300/40 flex items-center justify-center -rotate-12 transition-transform hover:rotate-0 duration-300">
                <div className="w-7 h-7 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-700">
                  <Clock className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

          {/* FLOATING CARD 3: Bottom Left Today's Courses / Progress */}
          <div className="hidden lg:block absolute left-4 xl:left-8 bottom-[-40px] z-10">
            <div className="w-72 p-4 rounded-3xl bg-white border border-slate-200/80 shadow-xl shadow-slate-300/30 rotate-[-2deg] space-y-3 transition-transform hover:rotate-0 duration-300">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900">Active Courses</span>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">2 Enrolled</span>
              </div>

              {/* Progress item 1 */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-slate-800">Frontend Foundations</span>
                  <span className="text-blue-600 font-extrabold">80%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full w-[80%]" />
                </div>
              </div>

              {/* Progress item 2 */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-slate-800">Digital Sales &amp; CRM</span>
                  <span className="text-emerald-600 font-extrabold">100% ✓</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full w-[100%]" />
                </div>
              </div>
            </div>
          </div>

          {/* FLOATING CARD 4: Bottom Right 100+ Hiring Partners */}
          <div className="hidden lg:block absolute right-4 xl:right-8 bottom-[-40px] z-10">
            <div className="w-64 p-4 rounded-3xl bg-white border border-slate-200/80 shadow-xl shadow-slate-300/30 rotate-[2deg] space-y-3 transition-transform hover:rotate-0 duration-300">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900">Verified Opportunities</span>
                <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-md">Silicon Village</span>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                {['TechHub', 'CloudHQ', 'FinPulse'].map((brand, i) => (
                  <div
                    key={i}
                    className="p-2 rounded-xl bg-slate-50 border border-slate-100 flex flex-col items-center justify-center text-center shadow-2xs"
                  >
                    <Building className="w-4 h-4 text-slate-600 mb-1" />
                    <span className="text-[9px] font-extrabold text-slate-700">{brand}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CENTER HERO CONTENT */}
          <div className="max-w-2xl mx-auto text-center space-y-6 pt-4 sm:pt-8">
            {/* Center Embossed App Icon */}
            <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-3xl overflow-hidden bg-white shadow-2xl shadow-slate-300/50 border border-slate-200/80 p-1.5 mx-auto transition-transform hover:scale-105 duration-300">
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-xs">
                <Image
                  src="/icon.png"
                  alt="Job AI Platform"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-[1.08]">
                Learn, certify, and match
              </h1>
              <h2 className="text-4xl sm:text-6xl font-black text-slate-400 tracking-tight leading-[1.08]">
                all in one place
              </h2>
            </div>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-600 font-medium max-w-md mx-auto leading-relaxed">
              Structured courses, verified credentials, and direct employer matching built for ambitious talent.
            </p>

            {/* Single Solid Blue Primary CTA Button */}
            <div className="pt-2">
              <Link
                href={isSignedIn ? dashboardUrl : '/sign-up'}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-sm shadow-xl shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>{isSignedIn ? 'Go to dashboard' : 'Get started free'}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Course & Matching Pillars (Below Hero) */}
      <section className="py-24 border-t border-slate-200/70 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-black text-blue-600 uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
              Platform Overview
            </span>
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">Everything in a Unified Ecosystem</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="p-8 rounded-3xl bg-[#f8fafd] border border-blue-100 space-y-4 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
                <BookOpen className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-black text-slate-900">Industry Courses</h4>
              <p className="text-xs font-medium text-slate-600 leading-relaxed">
                12-24 hour practical curriculum with modular quizzes and final examinations in English and Kiswahili.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-8 rounded-3xl bg-[#f5fbf9] border border-teal-100 space-y-4 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-bold shadow-md shadow-teal-500/20">
                <Bot className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-black text-slate-900">AI Career Coach</h4>
              <p className="text-xs font-medium text-slate-600 leading-relaxed">
                24/7 mock interviews, interactive CV reviews, and strategic guidance trained on verified user career trajectories.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-8 rounded-3xl bg-[#faf5ff] border border-purple-100 space-y-4 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-bold shadow-md shadow-purple-500/20">
                <Briefcase className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-black text-slate-900">Direct Employer Match</h4>
              <p className="text-xs font-medium text-slate-600 leading-relaxed">
                Synergy scoring algorithm that evaluates candidate skills, certificates, and CV credentials for 1-click apply.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Modern Footer */}
      <footer className="py-12 border-t border-slate-200/80 bg-[#fafbfc]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500">
          <div className="flex items-center gap-2.5">
            <div className="relative w-7 h-7 rounded-lg overflow-hidden border border-slate-200 shrink-0">
              <Image
                src="/icon.png"
                alt="Job AI"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative h-6 w-24 overflow-hidden shrink-0">
              <Image
                src="/logo-light.png"
                alt="Job AI Technologies"
                fill
                className="object-contain object-left"
              />
            </div>
            <span>• Silicon Village Tech Hub</span>
          </div>
          <p>&copy; {new Date().getFullYear()} Job AI Technologies. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
