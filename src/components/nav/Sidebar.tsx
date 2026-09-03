'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { 
  BookOpen, 
  Bot, 
  Briefcase, 
  LayoutDashboard,
  Award,
  FileText,
  ChevronRight,
  ChevronDown,
  Settings,
  Mic,
  MoreHorizontal,
  Building2,
} from 'lucide-react';

const mainNavItems = [
  {
    href: '/student',
    label: 'Home',
    icon: LayoutDashboard,
    match: ['/student', '/admin'],
  },
  {
    href: '/courses',
    label: 'Courses',
    icon: BookOpen,
    match: ['/courses'],
  },
  {
    href: '/coach',
    label: 'Coach',
    icon: Bot,
    match: ['/coach'],
  },
  {
    href: '/student/jobs',
    label: 'Jobs',
    icon: Briefcase,
    match: ['/student/jobs', '/jobs'],
  },
];

const moreNavItems = [
  {
    href: '/student/cv',
    label: 'CV Builder',
    icon: FileText,
    match: ['/student/cv'],
  },
  {
    href: '/student/applications',
    label: 'My Applications',
    icon: Briefcase,
    match: ['/student/applications'],
  },
  {
    href: '/coach?mode=interview',
    label: 'Interview Prep',
    icon: Mic,
    match: [],
  },
  {
    href: '/certificates',
    label: 'Certificates',
    icon: Award,
    match: ['/certificates'],
  },
  {
    href: '/employer',
    label: 'Employer Portal',
    icon: Building2,
    match: ['/employer'],
  },
  {
    href: '/settings',
    label: 'Settings',
    icon: Settings,
    match: ['/settings'],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);

  const isActive = (item: typeof mainNavItems[0]) =>
    item.match.some(m => pathname.startsWith(m));

  const isMoreActive = moreNavItems.some(item => 
    item.match.some(m => pathname.startsWith(m))
  );

  return (
    <aside className="hidden lg:flex flex-col w-[260px] min-h-screen bg-sidebar-bg border-r border-slate-800 fixed left-0 top-0 z-30">
      
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-800/60">
        <Link href="/student" className="flex items-center gap-3 group">
          <Image
            src="/icon.jpg"
            alt="Job AI"
            width={34}
            height={34}
            className="rounded-xl shadow-md shadow-blue-500/20 shrink-0"
          />
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="text-base font-extrabold text-white tracking-tight">Job</span>
              <span className="text-xs font-black px-1.5 py-0.5 rounded-md bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-xs">AI</span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium tracking-wide">
              Career Platform
            </span>
          </div>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="px-3 text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-2">
          Main
        </p>
        {mainNavItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-link ${active ? 'sidebar-link-active' : ''}`}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span className="flex-1">{item.label}</span>
              {active && (
                <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              )}
            </Link>
          );
        })}

        {/* More (collapsible) */}
        <div className="pt-2">
          <p className="px-3 text-[10px] font-semibold text-slate-600 uppercase tracking-wider mb-2">
            More
          </p>
          <button
            onClick={() => setMoreOpen(!moreOpen)}
            className={`sidebar-link w-full ${isMoreActive ? 'sidebar-link-active' : ''}`}
          >
            <MoreHorizontal className="w-[18px] h-[18px] shrink-0" />
            <span className="flex-1 text-left">More</span>
            {moreOpen ? (
              <ChevronDown className="w-3.5 h-3.5 opacity-50" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            )}
          </button>
          {moreOpen && (
            <div className="ml-2 mt-1 space-y-0.5 border-l border-slate-700 pl-3">
              {moreNavItems.map((item) => {
                const Icon = item.icon;
                const active = item.match.some(m => pathname.startsWith(m));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                      active 
                        ? 'bg-blue-600/10 text-blue-400 font-semibold' 
                        : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="px-4 py-4 border-t border-slate-800/60">
        <div className="p-3 rounded-xl bg-slate-800/50 space-y-2">
          <p className="text-xs font-semibold text-slate-300">
            Need help getting started?
          </p>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Try the AI Career Coach for personalized course recommendations.
          </p>
          <Link
            href="/coach"
            className="flex items-center gap-2 text-xs font-semibold text-blue-400 hover:text-blue-300 transition mt-1"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Chat with AI Coach</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
