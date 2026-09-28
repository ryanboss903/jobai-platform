'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/nav/Navbar';
import Sidebar from '@/components/nav/Sidebar';
import BottomNav from '@/components/nav/BottomNav';

const PUBLIC_PATHS = ['/', '/sign-in', '/sign-up'];

export default function ShellDetector({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPublicPage = PUBLIC_PATHS.some(p => pathname === p) || pathname.startsWith('/verify');
  const isCoachPage = pathname.startsWith('/coach');

  if (isPublicPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex bg-bg-primary text-text-primary print:min-h-0 print:block print:bg-white">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 lg:pl-[260px] print:pl-0 print:block print:w-full">
        {/* Hide navbar on mobile for coach (full-screen chat experience) */}
        <div className={isCoachPage ? 'hidden lg:block' : ''}>
          <Navbar />
        </div>
        {isCoachPage ? (
          <main className="flex-1 w-full px-0 sm:px-2 lg:px-4 py-0 sm:py-2 lg:py-4 pb-0 lg:pb-4 overflow-hidden print:p-0 print:m-0 print:max-w-none print:w-full">
            {children}
          </main>
        ) : (
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-28 lg:pb-12 print:p-0 print:m-0 print:max-w-none print:w-full">
            {children}
          </main>
        )}
        {!isCoachPage && (
          <footer className="bg-slate-950 border-t border-slate-800 py-6 text-center text-xs hidden lg:block mt-auto print:hidden">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">Job AI</span>
                <span className="text-slate-500">— Career Platform</span>
              </div>
              <p className="text-slate-400">
                Empowering students with verified free certificates &amp; career coaching.
              </p>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" style={{ animationDelay: '0.3s' }} />
                <div className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" style={{ animationDelay: '0.6s' }} />
              </div>
            </div>
          </footer>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
