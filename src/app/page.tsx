'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { GraduationCap, ArrowRight, BookOpen, Bot, Award, CheckCircle2, Users, Clock, ChevronRight, Target, Shield, Zap } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Structured Courses',
    desc: '12-24 hour programmes covering career readiness, digital skills, and in-demand technical foundations.',
    color: 'text-blue-600 bg-blue-50',
  },
  {
    icon: Bot,
    title: 'AI Career Coach',
    desc: 'Get personalised guidance on CV writing, interview prep, and course selection — any time of day.',
    color: 'text-emerald-600 bg-emerald-50',
  },
  {
    icon: Award,
    title: 'Verified Certificates',
    desc: 'Earn shareable certificates for every course completed. Add them to LinkedIn or your portfolio.',
    color: 'text-purple-600 bg-purple-50',
  },
  {
    icon: Shield,
    title: 'Bilingual Learning',
    desc: 'All courses, quizzes, and AI coaching available in English and Kiswahili.',
    color: 'text-amber-600 bg-amber-50',
  },
];

const steps = [
  { num: '01', title: 'Sign up free', desc: 'Create your account in 30 seconds. No credit card required.' },
  { num: '02', title: 'Choose a course', desc: 'Browse our curated catalogue of career-relevant courses.' },
  { num: '03', title: 'Learn & certify', desc: 'Complete lessons, pass quizzes, and earn your certificate.' },
];

const stats = [
  { value: '12+', label: 'Courses' },
  { value: '50+', label: 'Lessons' },
  { value: '100%', label: 'Free' },
  { value: '2', label: 'Languages' },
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
    <div className="min-h-screen">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-sm">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <span className="text-[15px] font-bold text-gray-900 tracking-tight">Job AI</span>
          </div>
          <div className="flex items-center gap-3">
            {isSignedIn ? (
              <Link
                href={dashboardUrl}
                className="h-9 px-5 rounded-lg bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition inline-flex items-center gap-2"
              >
                Dashboard
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ) : (
              <>
                <Link href="/sign-in" className="h-9 px-4 rounded-lg text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition">
                  Sign in
                </Link>
                <Link href="/sign-up" className="h-9 px-5 rounded-lg bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition inline-flex items-center gap-2">
                  Get started
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/60 via-white to-white" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-100/40 rounded-full blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold">
              <Target className="w-3.5 h-3.5" />
              Free career platform for students
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight leading-[1.1]">
              Skills, coaching &amp; certificates
              <br />
              <span className="text-blue-600">to start your career</span>
            </h1>
            <p className="text-lg text-gray-500 max-w-lg mx-auto leading-relaxed">
              Structured courses, AI-powered career coaching, and verified certificates — all in one place, entirely free.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href={isSignedIn ? '/courses' : '/sign-up'}
                className="h-12 px-7 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition inline-flex items-center gap-2 shadow-sm shadow-blue-600/20"
              >
                {isSignedIn ? 'Browse courses' : 'Start learning free'}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/courses"
                className="h-12 px-7 rounded-xl bg-white border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50 hover:border-gray-300 transition inline-flex items-center gap-2"
              >
                View course catalogue
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 flex items-center justify-center gap-8 sm:gap-12">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-400 font-medium mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-3">What you get</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">Everything you need to get job-ready</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <div key={i} className="p-5 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition group">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${f.color} mb-4`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1.5">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-3">How it works</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">Three steps to get started</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={i} className="text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center mx-auto shadow-sm">
                  <span className="text-sm font-bold text-gray-900">{s.num}</span>
                </div>
                <h3 className="font-semibold text-gray-900">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-gray-900 rounded-3xl px-8 py-14 sm:px-14 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="relative z-10 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Ready to start?</h2>
              <p className="text-gray-400 max-w-md mx-auto">
                Create your free account and start learning today. No credit card, no commitments.
              </p>
              <Link
                href={isSignedIn ? '/courses' : '/sign-up'}
                className="inline-flex items-center gap-2 h-12 px-7 rounded-xl bg-white text-gray-900 text-sm font-semibold hover:bg-gray-100 transition"
              >
                {isSignedIn ? 'Go to dashboard' : 'Create free account'}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-semibold text-gray-900">Job AI</span>
            <span className="text-sm text-gray-400">&mdash; Career Platform</span>
          </div>
          <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} Job AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
