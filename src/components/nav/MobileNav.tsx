'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useJobAIUser } from '@/hooks/use-jobai-user';
import { BookOpen, Bot, Briefcase, LayoutDashboard, Award, Building2 } from 'lucide-react';

const studentNavItems = [
  { href: '/student', label: 'Home', icon: LayoutDashboard, match: ['/student', '/admin'] },
  { href: '/courses', label: 'Courses', icon: BookOpen, match: ['/courses'] },
  { href: '/coach', label: 'Coach', icon: Bot, match: ['/coach'] },
  { href: '/student/jobs', label: 'Jobs', icon: Briefcase, match: ['/student/jobs', '/jobs'] },
  { href: '/certificates', label: 'Certs', icon: Award, match: ['/certificates'] },
];

const employerNavItems = [
  { href: '/employer', label: 'Dashboard', icon: Building2, match: ['/employer'] },
];

export default function MobileNav() {
  const pathname = usePathname();
  const { isEmployer } = useJobAIUser();
  const navItems = isEmployer ? employerNavItems : studentNavItems;

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-t border-gray-200/60 px-1 pb-safe">
      <div className="grid grid-cols-5 gap-0.5 py-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = item.match.some(m => pathname.startsWith(m));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all touch-target ${
                active
                  ? 'text-brand-600'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <div className={`relative ${active ? '' : ''}`}>
                {active && (
                  <div className="absolute -inset-1.5 bg-brand-50 rounded-lg" />
                )}
                <Icon className={`relative w-5 h-5 ${active ? 'text-brand-600' : ''}`} />
              </div>
              <span className={`text-[10px] mt-1 font-medium ${active ? 'font-semibold text-brand-600' : ''}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
