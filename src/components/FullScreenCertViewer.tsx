'use client';

import React, { useEffect, useState } from 'react';
import { ArrowLeft, Printer, Download, X } from 'lucide-react';
import CertificateTemplate from '@/components/CertificateTemplate';

interface FullScreenCertProps {
  recipientName: string;
  courseTitle: string;
  issuedDate: string;
  certificateNumber: string;
  averageScore?: number;
  quizScores?: number[];
  finalExamScore?: number | null;
  onClose: () => void;
}

export default function FullScreenCertViewer({
  recipientName,
  courseTitle,
  issuedDate,
  certificateNumber,
  averageScore,
  quizScores,
  finalExamScore,
  onClose,
}: FullScreenCertProps) {
  const [isLandscape, setIsLandscape] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsLandscape(window.innerWidth > window.innerHeight);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Request landscape orientation on mobile
  useEffect(() => {
    const lock = async () => {
      try {
        const screen = window.screen as any;
        if (screen.orientation?.lock) {
          await screen.orientation.lock('landscape');
        }
      } catch {}
    };
    lock();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col">
      {/* Top Bar — hidden on print */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 print:hidden shrink-0">
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-white/80 hover:text-white text-sm font-bold transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <p className="text-white/60 text-xs font-medium hidden sm:block truncate max-w-[50%]">
          {courseTitle} — Certificate
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black px-4 py-2.5 rounded-xl transition"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Print / Save PDF</span>
            <span className="sm:hidden">Print</span>
          </button>
        </div>
      </div>

      {/* Certificate Container — fills remaining space */}
      <div className="flex-1 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-auto bg-slate-950">
        <div className="w-full max-w-[1200px] print:max-w-none print:w-[297mm] print:h-[210mm]">
          <CertificateTemplate
            recipientName={recipientName}
            courseTitle={courseTitle}
            issuedDate={issuedDate}
            certificateNumber={certificateNumber}
            averageScore={averageScore}
            quizScores={quizScores}
            finalExamScore={finalExamScore}
          />
        </div>
      </div>

      {/* Mobile landscape prompt */}
      {typeof window !== 'undefined' && window.innerWidth < 640 && !isLandscape && (
        <div className="fixed bottom-0 left-0 right-0 bg-amber-500 text-white text-center py-2 text-xs font-bold print:hidden">
          Rotate your device to landscape for best view
        </div>
      )}
    </div>
  );
}
