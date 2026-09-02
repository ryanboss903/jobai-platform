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
    <div className="min-h-screen flex bg-bg-primary text-text-primary">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 lg:pl-[260px]">
        {/* Hide navbar on mobile for coach (full-screen chat experience) */}
        <div className={isCoachPage ? 'hidden lg:block' : ''}>
          <Navbar />
        </div>
        {isCoachPage ? (
          <main className="flex-1 w-full px-0 sm:px-2 lg:px-4 py-0 sm:py-2 lg:py-4 pb-0 lg:pb-4 overflow-hidden">
            {children}
          </main>
        ) : (
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-28 lg:pb-12">
            {children}
          </main>
        )}
        {!isCoachPage && (
          <footer className="bg-white border-t border-gray-200 py-6 text-center text-xs hidden lg:block mt-auto">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-900">Job AI</span>
                <span className="text-gray-400">— Career Platform</span>
              </div>
              <p className="text-gray-400">
                Empowering students with verified free certificates &amp; career coaching.
              </p>
            </div>
          </footer>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
