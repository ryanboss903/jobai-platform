'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import {
  Home,
  BookOpen,
  Sparkles,
  Briefcase,
  LayoutGrid,
  Award,
  FileText,
  Mic,
  Settings,
  Building2,
  X,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

const mainNavItems = [
  { href: '/student', label: 'Home', icon: Home, match: ['/student'] },
  { href: '/courses', label: 'Courses', icon: BookOpen, match: ['/courses'] },
  { href: '/coach', label: 'Coach', icon: Sparkles, match: ['/coach'], highlight: true },
  { href: '/student/jobs', label: 'Jobs', icon: Briefcase, match: ['/student/jobs', '/jobs'] },
];

const moreItems = [
  {
    href: '/student/cv',
    label: 'Live CV Builder',
    description: 'Real-time preview & ATS optimizer',
    icon: FileText,
    badge: 'Pro',
    color: 'text-blue-500 bg-blue-50',
    match: ['/student/cv'],
  },
  {
    href: '/student/applications',
    label: 'My Applications',
    description: 'Track your application status',
    icon: Briefcase,
    color: 'text-emerald-500 bg-emerald-50',
    match: ['/student/applications'],
  },
  {
    href: '/coach?mode=interview',
    label: 'Interview Prep',
    description: 'STAR method mock interviews',
    icon: Mic,
    badge: 'AI',
    color: 'text-purple-500 bg-purple-50',
    match: ['/coach?mode=interview'],
  },
  {
    href: '/certificates',
    label: 'Certificates & Credentials',
    description: 'Verified digital badges & certificates',
    icon: Award,
    color: 'text-amber-500 bg-amber-50',
    match: ['/certificates'],
  },
  {
    href: '/coach?mode=resources',
    label: 'Resource Library',
    description: 'CV, Interview & Career guides',
    icon: BookOpen,
    color: 'text-teal-500 bg-teal-50',
    match: ['/coach?mode=resources'],
  },
  {
    href: '/employer',
    label: 'Employer Portal',
    description: 'Post jobs & discover talent',
    icon: Building2,
    color: 'text-emerald-500 bg-emerald-50',
    match: ['/employer'],
  },
  {
    href: '/settings',
    label: 'Account & Settings',
    description: 'Profile, preferences & privacy',
    icon: Settings,
    color: 'text-slate-500 bg-slate-50',
    match: ['/settings'],
  },
];

export default function BottomNav() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  // Close drawer on path change
  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Slide-up "More" Drawer Overlay */}
      {moreOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-fade-in"
            onClick={() => setMoreOpen(false)}
          />
          <div className="relative z-10 bg-white rounded-t-3xl shadow-2xl border-t border-gray-100 p-5 pb-24 space-y-4 max-h-[85vh] overflow-y-auto animate-slide-up">
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/icon.jpg"
                  alt="Job AI"
                  width={32}
                  height={32}
                  className="rounded-lg shadow-xs shrink-0"
                />
                <div className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <span className="text-base font-extrabold text-slate-900 tracking-tight">Job</span>
                    <span className="text-xs font-black px-1.5 py-0.5 rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs">AI</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium">Career Hub &amp; Tools</span>
                </div>
              </div>
              <button
                onClick={() => setMoreOpen(false)}
                className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Actions List */}
            <div className="space-y-2">
              {moreItems.map((item) => {
                const Icon = item.icon;
                const active = item.match.some((m) => pathname.startsWith(m));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMoreOpen(false)}
                    className={`flex items-center justify-between p-3 rounded-2xl transition-all border ${
                      active
                        ? 'bg-blue-50/80 border-blue-200 text-blue-700'
                        : 'bg-gray-50/60 hover:bg-gray-100 border-gray-100 text-gray-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl ${item.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-gray-900">{item.label}</span>
                          {item.badge && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-blue-600 text-white rounded-md">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500">{item.description}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Floating Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-3 left-3 right-3 z-40 max-w-lg mx-auto pointer-events-none">
        <nav className="pointer-events-auto bg-white/90 backdrop-blur-2xl border border-gray-200/80 shadow-[0_10px_35px_rgba(0,0,0,0.15)] rounded-2xl px-2 py-1.5 transition-all">
          <div className="flex items-center justify-around gap-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              const active = item.match.some((m) => pathname.startsWith(m));

              if (item.highlight) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="relative -top-2 flex flex-col items-center justify-center group"
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 transform group-active:scale-95 border-2 ${
                        active
                          ? 'border-blue-500 shadow-blue-500/40 ring-4 ring-blue-100'
                          : 'border-slate-800 shadow-slate-900/30'
                      }`}
                    >
                      <Image src="/icon.jpg" alt="Coach" width={48} height={48} className="w-full h-full object-cover" />
                    </div>
                    <span
                      className={`text-[10px] font-bold mt-1 tracking-tight ${
                        active ? 'text-blue-600' : 'text-gray-600'
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-200 ${
                    active
                      ? 'text-blue-600 font-bold bg-blue-50/70'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <Icon className={`w-5 h-5 transition-transform ${active ? 'scale-110 text-blue-600' : ''}`} />
                  <span className="text-[10px] font-medium mt-0.5">{item.label}</span>
                </Link>
              );
            })}

            {/* More Button */}
            <button
              onClick={() => setMoreOpen(!moreOpen)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-200 ${
                moreOpen
                  ? 'text-blue-600 font-bold bg-blue-50/70'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <LayoutGrid className={`w-5 h-5 transition-transform ${moreOpen ? 'scale-110 text-blue-600' : ''}`} />
              <span className="text-[10px] font-medium mt-0.5">More</span>
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
