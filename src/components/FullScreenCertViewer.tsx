'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { ArrowLeft, Printer, Download } from 'lucide-react';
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  const CERT_W = 1100;
  const CERT_H = CERT_W / 1.414;

  const calcScale = useCallback(() => {
    if (!containerRef.current) return;
    const padX = 32;
    const padY = 32;
    const availW = containerRef.current.clientWidth - padX;
    const availH = containerRef.current.clientHeight - padY;
    setScale(Math.min(availW / CERT_W, availH / CERT_H, 1));
  }, []);

  useEffect(() => {
    calcScale();
    const ro = new ResizeObserver(calcScale);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', calcScale);
    return () => { ro.disconnect(); window.removeEventListener('resize', calcScale); };
  }, [calcScale]);

  const handlePrint = () => window.print();

  const certProps = {
    recipientName,
    courseTitle,
    issuedDate,
    certificateNumber,
    averageScore,
    quizScores,
    finalExamScore,
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex flex-col print:bg-white print:z-auto">
      {/* Top Bar — hidden on print via print:hidden on the viewer div below */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 shrink-0 z-10 print:hidden">
        <button onClick={onClose} className="flex items-center gap-2 text-white/80 hover:text-white text-sm font-bold transition">
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <p className="text-white/60 text-xs font-medium hidden sm:block truncate max-w-[50%]">
          {courseTitle} — Certificate
        </p>
        <div className="flex items-center gap-2">
          <button onClick={handlePrint} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black px-4 py-2.5 rounded-xl transition">
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Print / Save PDF</span>
            <span className="sm:hidden">Print</span>
          </button>
          <button onClick={handlePrint} className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 text-xs font-black px-4 py-2.5 rounded-xl transition shadow-sm">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Download PDF</span>
            <span className="sm:hidden">Download</span>
          </button>
        </div>
      </div>

      {/* Certificate — on screen: scaled to fit. On print: global CSS takes over */}
      <div ref={containerRef} className="flex-1 flex items-center justify-center overflow-hidden bg-slate-950 print:bg-white print:overflow-visible">
        <div
          className="printable-certificate-container"
          style={{
            width: CERT_W,
            height: CERT_H,
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
          }}
        >
          <CertificateTemplate {...certProps} />
        </div>
      </div>
    </div>
  );
}
