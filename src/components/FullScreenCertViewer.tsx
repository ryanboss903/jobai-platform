'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { ArrowLeft, Printer, Download, Loader2 } from 'lucide-react';
import CertificateTemplate from '@/components/CertificateTemplate';
import { downloadCertificatePdf } from '@/lib/certificate-pdf';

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
  const [downloading, setDownloading] = useState(false);

  const CERT_W = 1100;
  const CERT_H = CERT_W / 1.414;

  const calcScale = useCallback(() => {
    if (!containerRef.current) return;
    const padX = 24;
    const padY = 24;
    const availW = containerRef.current.clientWidth - padX;
    const availH = containerRef.current.clientHeight - padY;
    // Prioritize width fill on small screens (landscape cert on portrait phone)
    setScale(Math.min(availW / CERT_W, availH / CERT_H, 1));
  }, []);

  useEffect(() => {
    calcScale();
    const ro = new ResizeObserver(calcScale);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', calcScale);
    return () => { ro.disconnect(); window.removeEventListener('resize', calcScale); };
  }, [calcScale]);

  // Escape key closes viewer
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handlePrint = () => window.print();

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const safeName = courseTitle.replace(/[^a-z0-9]+/gi, '-').toLowerCase().substring(0, 40);
      await downloadCertificatePdf(
        <CertificateTemplate
          recipientName={recipientName}
          courseTitle={courseTitle}
          issuedDate={issuedDate}
          certificateNumber={certificateNumber}
          averageScore={averageScore}
          quizScores={quizScores}
          finalExamScore={finalExamScore}
        />,
        `JobAI-Certificate-${safeName}-${certificateNumber}.pdf`
      );
    } catch (err) {
      console.error('PDF download failed:', err);
      // Fallback to print dialog if PDF generation fails
      window.print();
    } finally {
      setDownloading(false);
    }
  };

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
      {/* Top Bar */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-3 bg-slate-900 border-b border-slate-800 shrink-0 z-10 print:hidden">
        <button onClick={onClose} className="flex items-center gap-2 text-white/80 hover:text-white text-sm font-bold transition min-h-[44px] px-2">
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden xs:inline sm:inline">Back</span>
        </button>
        <p className="text-white/60 text-xs font-medium hidden md:block truncate max-w-[40%]">
          {courseTitle} — Certificate
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="hidden sm:flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-black px-4 py-2.5 rounded-xl transition border border-white/20"
          >
            <Printer className="w-4 h-4" />
            <span>Print</span>
          </button>
          <button
            onClick={handleDownload}
            disabled={downloading}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-70 text-white text-xs font-black px-4 sm:px-5 py-2.5 rounded-xl transition min-h-[44px]"
          >
            {downloading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating…</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Certificate — scaled to fit viewport */}
      <div ref={containerRef} className="flex-1 flex items-center justify-center overflow-auto bg-slate-950 print:bg-white print:overflow-visible p-3">
        <div
          className="printable-certificate-container"
          style={{
            width: CERT_W,
            height: CERT_H,
            transform: `scale(${scale})`,
            transformOrigin: 'center center',
            flexShrink: 0,
          }}
        >
          <CertificateTemplate {...certProps} />
        </div>
      </div>

      {/* Mobile hint */}
      <div className="sm:hidden px-4 py-2 bg-slate-900 border-t border-slate-800 text-center print:hidden">
        <p className="text-[10px] text-white/40 font-medium">
          Tap <span className="text-emerald-400 font-bold">Download PDF</span> to save your certificate
        </p>
      </div>
    </div>
  );
}
