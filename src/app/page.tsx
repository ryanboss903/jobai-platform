'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { GraduationCap, ArrowRight, BookOpen, Bot, Award, Target, Shield, Zap, Briefcase } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Structured Courses',
    desc: '12-24 hour programmes covering career readiness, digital skills, and in-demand technical foundations.',
    theme: 'bg-[#eaf2ff] text-blue-800 border-blue-200/80',
    iconBg: 'bg-blue-600 text-white',
  },
  {
    icon: Bot,
    title: 'AI Career Coach',
    desc: 'Get personalised guidance on CV writing, interview prep, and course selection — any time of day.',
    theme: 'bg-[#e6f4f1] text-teal-800 border-teal-200/80',
    iconBg: 'bg-teal-600 text-white',
  },
  {
    icon: Award,
    title: 'Verified Certificates',
    desc: 'Earn shareable certificates for every course completed. Add them to LinkedIn or your portfolio.',
    theme: 'bg-[#f4e8f7] text-purple-800 border-purple-200/80',
    iconBg: 'bg-purple-600 text-white',
  },
  {
    icon: Briefcase,
    title: 'Direct Job Matcher',
    desc: 'Automated synergy scoring matching student skills and certificates with verified employer roles.',
    theme: 'bg-[#fff6e6] text-amber-900 border-amber-200/80',
    iconBg: 'bg-amber-600 text-white',
  },
];

const steps = [
  { num: '01', title: 'Sign up free', desc: 'Create your account in 30 seconds. Choose student or employer role.' },
  { num: '02', title: 'Learn & certify', desc: 'Complete lessons, pass quizzes, and build your Job AI CV.' },
  { num: '03', title: 'Get matched', desc: '1-click direct application with automated synergy match scores.' },
];

const stats = [
  { value: '12+', label: 'Courses' },
  { value: '50+', label: 'Lessons' },
  { value: '100%', label: 'Free' },
  { value: 'AI', label: 'Match Engine' },
];

export default function HomePage() {
  const { isSignedIn } = useAuth();
  const router = useRouter();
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
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      {/* Header Nav */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black shadow-md shadow-blue-500/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="text-lg font-black text-slate-900 tracking-tight">Job AI</span>
          </div>

          <div className="flex items-center gap-3">
            {isSignedIn ? (
              <Link
                href={dashboardUrl}
                className="h-10 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold transition inline-flex items-center gap-2 shadow-md shadow-blue-500/20"
              >
                <span>Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="h-10 px-4 rounded-xl text-xs font-extrabold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition"
                >
                  Sign in
                </Link>
                <Link
                  href="/sign-up"
                  className="h-10 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold transition inline-flex items-center gap-2 shadow-md shadow-blue-500/20"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Soft Pastel Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#eaf2ff] via-[#f0f6ff] to-[#e1edff] py-16 sm:py-24 border-b border-blue-200/80">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-blue-200 text-blue-900 text-xs font-black shadow-xs">
              <Zap className="w-4 h-4 text-blue-600" />
              <span>AI-Powered Career &amp; Job Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Skills, AI Coaching &amp; Direct Jobs <br />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                All in One Platform
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 max-w-xl mx-auto font-medium leading-relaxed">
              Structured learning, verified digital certificates, interactive AI coaching, and direct employer matching — built for ambitious students and top companies.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
              <Link
                href={isSignedIn ? '/student/jobs' : '/sign-up'}
                className="w-full sm:w-auto h-12 px-8 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition"
              >
                <span>{isSignedIn ? 'Explore Opportunities' : 'Get Started Free'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/courses"
                className="w-full sm:w-auto h-12 px-8 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-extrabold text-xs shadow-xs flex items-center justify-center gap-2 transition"
              >
                <span>View Course Catalogue</span>
              </Link>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-14 max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-3xl bg-white/80 backdrop-blur-md border border-blue-100 shadow-xs">
            {stats.map((s, i) => (
              <div key={i} className="text-center p-2">
                <p className="text-2xl font-black text-slate-900">{s.value}</p>
                <p className="text-xs text-slate-500 font-extrabold mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Soft Pastel Features */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-black text-blue-600 uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Platform Features
            </span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Everything You Need to Succeed</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <div key={i} className={`p-6 rounded-3xl border ${f.theme} space-y-4 hover:shadow-md transition`}>
                <div className={`w-11 h-11 rounded-2xl ${f.iconBg} flex items-center justify-center font-bold shadow-xs`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-black text-base text-slate-900">{f.title}</h3>
                <p className="text-xs font-medium text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-black text-teal-600 uppercase tracking-wider bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
              Simple 3-Step Journey
            </span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">How Job AI Works</h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <div key={i} className="p-6 rounded-3xl bg-white border border-slate-200/80 text-center space-y-3 shadow-2xs">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white font-black text-sm flex items-center justify-center mx-auto shadow-xs">
                  {s.num}
                </div>
                <h3 className="font-extrabold text-base text-slate-900">{s.title}</h3>
                <p className="text-xs font-medium text-slate-500 leading-relaxed max-w-xs mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Soft Pastel CTA Banner */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-center space-y-6 shadow-xl shadow-blue-500/10 relative overflow-hidden">
            <div className="relative z-10 max-w-xl mx-auto space-y-4">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">Ready to Advance Your Career?</h2>
              <p className="text-xs sm:text-sm text-blue-100 font-medium leading-relaxed">
                Create your free account today and start learning, certifying, and connecting with employers.
              </p>
              <Link
                href={isSignedIn ? dashboardUrl : '/sign-up'}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-white text-slate-900 font-black text-xs hover:bg-slate-100 transition shadow-lg shrink-0"
              >
                <span>{isSignedIn ? 'Go to Dashboard' : 'Join Job AI Platform Free'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-200/80 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
              <GraduationCap className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-black text-slate-900">Job AI Platform</span>
            <span className="text-xs text-slate-400">• Job AI Technologies</span>
          </div>
          <p className="text-xs font-semibold text-slate-400">
            &copy; {new Date().getFullYear()} Job AI Technologies &amp; Silicon Village Tech Hub. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
