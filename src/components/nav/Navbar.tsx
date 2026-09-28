'use client';

import React from 'react';
import { UserButton } from '@clerk/nextjs';
import { Search, Settings } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import NotificationBell from '@/components/NotificationBell';
import ThemeToggle from '@/components/ThemeToggle';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/90 backdrop-blur-xl shadow-[0_1px_12px_rgba(0,0,0,0.02)] transition-colors dark:border-slate-800 dark:bg-slate-950/90 print:hidden">
      <div className="flex items-center justify-between h-14 px-3 sm:px-6">
        
        {/* Mobile Logo */}
        <Link href="/student" className="flex items-center gap-2 shrink-0 lg:hidden">
          <div className="relative w-8 h-8 rounded-xl overflow-hidden shadow-xs border border-slate-200 shrink-0">
            <Image
              src="/icon.png"
              alt="Job AI Icon"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative h-6 w-24 overflow-hidden shrink-0 hidden sm:block">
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

        {/* Desktop Logo */}
        <Link href="/student" className="hidden lg:flex items-center gap-2.5 shrink-0">
          <div className="relative w-8 h-8 rounded-xl overflow-hidden shadow-xs border border-slate-200">
            <Image src="/icon.png" alt="Job AI" fill className="object-cover" />
          </div>
          <div className="relative h-7 w-28 overflow-hidden">
            <Image src="/logo-light.png" alt="Job AI" fill className="object-contain object-left dark:hidden" />
            <Image src="/logo-dark.png" alt="Job AI" fill className="hidden object-contain object-left dark:block" />
          </div>
        </Link>

        {/* Search Bar - desktop only */}
        <div className="hidden sm:flex items-center flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses, skills, certifications..."
              className="w-full h-9 pl-9 pr-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition outline-none font-medium"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center shrink-0">
          {/* Desktop: full set of icons */}
          <div className="hidden sm:flex items-center gap-2">
            <NotificationBell />
            <ThemeToggle />
            <Link href="/settings" className="p-2 rounded-xl hover:bg-slate-100 transition text-slate-500 hover:text-slate-900">
              <Settings className="w-4 h-4" />
            </Link>
            <div className="h-5 w-px bg-slate-200 mx-1" />
            <UserButton 
              afterSignOutUrl="/sign-in"
              appearance={{
                elements: {
                  avatarBox: "w-8 h-8 rounded-xl ring-2 ring-emerald-500/30",
                  userButtonPopoverCard: "shadow-2xl rounded-2xl border border-slate-100",
                }
              }}
            />
          </div>

          {/* Mobile: bell, theme toggle, and avatar */}
          <div className="flex sm:hidden items-center gap-1">
            <NotificationBell />
            <ThemeToggle />
            <UserButton 
              afterSignOutUrl="/sign-in"
              appearance={{
                elements: {
                  avatarBox: "w-8 h-8 rounded-xl ring-2 ring-emerald-500/30",
                  userButtonPopoverCard: "shadow-2xl rounded-2xl border border-slate-100",
                }
              }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
