'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useJobAIUser } from '@/hooks/use-jobai-user';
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

const studentMainNavItems = [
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

const employerMainNavItems = [
  {
    href: '/employer',
    label: 'Employer Dashboard',
    icon: Building2,
    match: ['/employer'],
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
  const { role } = useJobAIUser();
  const [moreOpen, setMoreOpen] = useState(false);
  const mainNavItems = role === 'EMPLOYER' ? employerMainNavItems : studentMainNavItems;

  const isActive = (item: typeof studentMainNavItems[0]) =>
    item.match.some(m => pathname.startsWith(m));

  const isMoreActive = moreNavItems.some(item => 
    item.match.some(m => pathname.startsWith(m))
  );

  return (
    <aside className="hidden lg:flex flex-col w-[260px] min-h-screen bg-white border-r border-slate-100 fixed left-0 top-0 z-30 shadow-[1px_0_12px_rgba(0,0,0,0.02)] print:hidden">
      
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-100">
        <Link href="/student" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-xl overflow-hidden shadow-xs shrink-0 border border-slate-200">
            <Image
              src="/icon.png"
              alt="Job AI"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative h-8 w-32 shrink-0">
            <Image
              src="/logo-light.png"
              alt="Job AI Technologies"
              fill
              className="object-contain object-left dark:hidden"
            />
            <Image
              src="/logo-dark.png"
              alt="Job AI Technologies"
              fill
              className="hidden object-contain object-left dark:block"
            />
          </div>
        </Link>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 font-display">
          Main Menu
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
              <Icon className={`w-[18px] h-[18px] shrink-0 ${active ? 'text-emerald-600' : 'text-slate-400 group-hover:text-slate-700'}`} />
              <span className="flex-1">{item.label}</span>
              {active && (
                <ChevronRight className="w-3.5 h-3.5 text-emerald-600" />
              )}
            </Link>
          );
        })}

        {role === 'STUDENT' && <div className="pt-3">
          <p className="px-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 font-display">
            Career Tools
          </p>
          <button
            onClick={() => setMoreOpen(!moreOpen)}
            className={`sidebar-link w-full ${isMoreActive ? 'sidebar-link-active' : ''}`}
          >
            <MoreHorizontal className="w-[18px] h-[18px] shrink-0 text-slate-400" />
            <span className="flex-1 text-left">More Tools</span>
            {moreOpen ? (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            )}
          </button>
          {moreOpen && (
            <div className="ml-2 mt-1 space-y-0.5 border-l-2 border-slate-100 pl-3">
              {moreNavItems.map((item) => {
                const Icon = item.icon;
                const active = item.match.some(m => pathname.startsWith(m));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                      active 
                        ? 'bg-emerald-50 text-emerald-800 font-bold' 
                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-emerald-600' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>}
      </nav>

      {/* Bottom Section */}
      <div className="px-4 py-4 border-t border-slate-100">
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
          <p className="text-xs font-display font-bold text-slate-900">
            Need guidance?
          </p>
          <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
            Ask our AI Career Coach for customized learning & job roadmaps.
          </p>
          <Link
            href="/coach"
            className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-emerald-600 hover:text-emerald-700 transition pt-1"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Open AI Coach →</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
