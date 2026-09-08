'use client';

import React from 'react';
import { UserButton } from '@clerk/nextjs';
import { Search, Settings } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import NotificationBell from '@/components/NotificationBell';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 shadow-xs">
      <div className="flex items-center justify-between h-14 px-4 sm:px-6">
        
        {/* Mobile Logo & Icon (Shown on mobile) */}
        <Link href="/student" className="flex items-center gap-2.5 lg:hidden">
          <div className="relative w-8 h-8 rounded-xl overflow-hidden shadow-xs border border-slate-200 shrink-0">
            <Image
              src="/icon.png"
              alt="Job AI Icon"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative h-7 w-28 overflow-hidden shrink-0">
            <Image
              src="/logo-light.png"
              alt="Job AI Technologies"
              fill
              className="object-contain object-left"
            />
          </div>
        </Link>

        {/* Desktop spacer */}
        <div className="hidden lg:block" />

        {/* Search Bar */}
        <div className="hidden sm:flex items-center flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses, lessons, skills..."
              className="w-full h-9 pl-9 pr-4 rounded-xl bg-slate-100/80 border border-slate-200/60 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition outline-none"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          <NotificationBell />

          <Link href="/settings" className="p-2 rounded-xl hover:bg-slate-100 transition text-slate-500 hover:text-slate-900">
            <Settings className="w-4 h-4" />
          </Link>
          
          <div className="h-5 w-px bg-slate-200" />
          
          <div className="flex items-center gap-2">
            <UserButton 
              afterSignOutUrl="/sign-in"
              appearance={{
                elements: {
                  avatarBox: "w-8 h-8 rounded-xl ring-2 ring-blue-500/20",
                  userButtonPopoverCard: "shadow-2xl rounded-2xl border border-gray-200",
                }
              }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
