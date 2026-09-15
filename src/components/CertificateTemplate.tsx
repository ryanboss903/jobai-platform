'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import QRCode from 'qrcode';

interface CertificateTemplateProps {
  recipientName: string;
  courseTitle: string;
  issuedDate: string;
  certificateNumber: string;
  averageScore?: number;
  quizScores?: number[];
  finalExamScore?: number | null;
}

function formatOrdinalDate(dateStr: string) {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const day = d.getDate();
    const month = d.toLocaleDateString('en-US', { month: 'long' });
    const year = d.getFullYear();
    const suffix = (n: number) => {
      if (n > 3 && n < 21) return 'th';
      switch (n % 10) {
        case 1: return 'st';
        case 2: return 'nd';
        case 3: return 'rd';
        default: return 'th';
      }
    };
    return `${month} ${day}${suffix(day)}, ${year}`;
  } catch {
    return dateStr;
  }
}

export default function CertificateTemplate({
  recipientName,
  courseTitle,
  issuedDate,
  certificateNumber,
  averageScore,
  quizScores,
  finalExamScore,
}: CertificateTemplateProps) {
  const formattedDate = formatOrdinalDate(issuedDate);
  const [qrCode, setQrCode] = useState<string>('');
  const verificationOrigin = typeof window === 'undefined' ? 'https://jobaitechnologies.com' : window.location.origin;
  const verificationUrl = `${verificationOrigin}/verify/${encodeURIComponent(certificateNumber)}`;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(verificationUrl, {
      errorCorrectionLevel: 'H',
      margin: 1,
      width: 320,
      color: { dark: '#111827', light: '#ffffff' },
    }).then((url) => {
      if (active) setQrCode(url);
    }).catch(() => setQrCode(''));
    return () => { active = false; };
  }, [verificationUrl]);

  const displayName = recipientName?.trim() || 'Learner';
  const hasScores = averageScore !== undefined && averageScore !== null;
  const quizCount = quizScores?.length || 0;

  return (
    <div
      id="printable-certificate"
      className="printable-certificate-container relative mx-auto w-full min-w-[900px] max-w-[1200px] overflow-hidden bg-[#faf9f5] text-slate-900 font-sans select-none shadow-2xl"
      style={{
        aspectRatio: '1.414 / 1',
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      } as React.CSSProperties}
    >
      {/* Background Frame Layer */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="/cert-blank-frame.png"
          alt="Certificate Frame"
          fill
          priority
          className="object-fill"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex h-full flex-col justify-between px-[5%] py-[3%]">
        
        {/* 1. Header Logo Row — HUGE logos */}
        <div className="flex items-center justify-center gap-6 sm:gap-10 pt-1">
          {/* Left: Silicon Village Tech Hub Logo */}
          <div className="relative h-20 sm:h-28 md:h-32 lg:h-36 w-auto shrink-0" style={{ aspectRatio: '910/680' }}>
            <Image
              src="/silicon-village-logo.png"
              alt="Silicon Village Tech Hub"
              fill
              priority
              className="object-contain object-center"
            />
          </div>

          {/* Vertical Divider */}
          <div className="h-16 sm:h-20 md:h-24 w-[2px] bg-slate-300 shrink-0" />

          {/* Right: JOB AI Technologies Logo */}
          <div className="relative h-20 sm:h-28 md:h-32 lg:h-36 w-auto shrink-0" style={{ aspectRatio: '960/500' }}>
            <Image
              src="/logo-light.png"
              alt="Job AI Technologies"
              fill
              priority
              className="object-contain object-center"
            />
          </div>
        </div>

        {/* 2. Main Certificate Title Section */}
        <div className="text-center space-y-1 my-auto">
          <h1 className="text-[clamp(1.8rem,5.5vw,4.5rem)] font-serif font-normal tracking-[0.22em] text-[#111827] uppercase leading-tight">
            CERTIFICATE
          </h1>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg font-serif font-bold tracking-[0.28em] text-[#111827] uppercase mt-1">
            OF COMPLETION
          </p>
          <p className="text-xs sm:text-sm md:text-base font-serif italic text-slate-700 pt-1 sm:pt-2">
            proudly presented to
          </p>

          {/* Recipient Name */}
          <div className="py-2 sm:py-3">
            <h2 className="text-[clamp(2rem,6vw,5rem)] font-serif font-bold text-[#c59324] tracking-wide drop-shadow-xs leading-tight">
              {displayName}
            </h2>
          </div>

          {/* Award Statement */}
          <div className="max-w-2xl mx-auto space-y-2">
            <div className="flex items-center justify-center gap-2 max-w-xs sm:max-w-md mx-auto my-1 sm:my-2">
              <div className="h-[1.5px] bg-[#c59324] flex-1" />
              <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#c59324] shrink-0" />
              <div className="h-[1.5px] bg-[#c59324] flex-1" />
            </div>

            <p className="text-[10px] sm:text-xs md:text-sm lg:text-base text-slate-700 leading-relaxed font-sans font-medium px-2">
              For successfully completing the course{' '}
              <strong className="text-slate-900 font-bold">
                {courseTitle || 'this course'}
              </strong>{' '}
              and satisfying all requirements for a brighter professional future.
            </p>
          </div>

          {/* Scores Row */}
          {hasScores && (
            <div className="mt-2 sm:mt-3 flex items-center justify-center gap-2 sm:gap-4 flex-wrap">
              {quizCount > 0 && (
                <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/60">
                  <span className="text-[8px] sm:text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Quizzes</span>
                  <span className="text-[10px] sm:text-xs font-black text-emerald-900">{quizCount} passed</span>
                </div>
              )}
              {finalExamScore !== undefined && finalExamScore !== null && (
                <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60">
                  <span className="text-[8px] sm:text-[10px] font-bold text-blue-700 uppercase tracking-wider">Final Exam</span>
                  <span className="text-[10px] sm:text-xs font-black text-blue-900">{finalExamScore}%</span>
                </div>
              )}
              <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-amber-50 border border-amber-200/60">
                <span className="text-[8px] sm:text-[10px] font-bold text-amber-700 uppercase tracking-wider">Overall</span>
                <span className="text-[10px] sm:text-xs font-black text-amber-900">{averageScore}%</span>
              </div>
            </div>
          )}
        </div>

        {/* 3. Footer Row */}
        <div className="grid grid-cols-4 items-end gap-3 sm:gap-4 px-[2%] pb-1">
          
          {/* (1) Issued On */}
          <div className="text-left flex flex-col justify-end">
            <p className="text-[9px] sm:text-[11px] md:text-xs font-bold text-[#15803d] uppercase tracking-wider leading-none">
              ISSUED ON
            </p>
            <p className="text-[9px] sm:text-[11px] md:text-xs font-medium text-slate-800 mt-1 leading-snug">
              {formattedDate}
            </p>
            <div className="flex items-center gap-1 mt-1">
              <div className="w-1 h-1 rounded-full bg-[#c59324]" />
              <div className="h-[1px] bg-[#c59324] w-16 sm:w-24 md:w-32" />
              <div className="w-1 h-1 rounded-full bg-[#c59324]" />
            </div>
          </div>

          {/* (2) Gold Circular Seal Badge */}
          <div className="flex justify-center items-center">
            <div className="relative aspect-square w-16 sm:w-20 md:w-24 lg:w-28 shrink-0">
              <Image
                src="/cert-seal.png"
                alt="Official Seal"
                fill
                priority
                className="object-contain drop-shadow-sm"
              />
            </div>
          </div>

          {/* (3) QR Code Verification */}
          <div className="flex justify-center items-center">
            <div className="bg-white p-1 border border-[#c59324]/60 shadow-xs">
              <div className="relative aspect-square w-14 sm:w-18 md:w-20 lg:w-24">
                {qrCode ? (
                  <Image src={qrCode} alt={`Scan to verify certificate ${certificateNumber}`} fill unoptimized priority className="object-contain" />
                ) : (
                  <div className="h-full w-full bg-white" aria-label="Generating credential QR code" />
                )}
              </div>
            </div>
          </div>

          {/* (4) Signature & Job AI Technologies */}
          <div className="text-right flex flex-col items-end justify-end">
            <div className="relative h-8 sm:h-10 md:h-12 lg:h-14 w-24 sm:w-32 md:w-40 lg:w-48">
              <Image
                src="/cert-signature.png"
                alt="Authorized Signature"
                fill
                priority
                className="object-contain object-bottom sm:object-right"
              />
            </div>
            <div className="flex items-center gap-1 my-1">
              <div className="w-1 h-1 rounded-full bg-[#c59324]" />
              <div className="h-[1px] bg-[#c59324] w-20 sm:w-28 md:w-36" />
              <div className="w-1 h-1 rounded-full bg-[#c59324]" />
            </div>
            <p className="text-[7px] sm:text-[9px] md:text-[11px] font-bold text-slate-900 uppercase tracking-wider leading-none">
              JOB AI TECHNOLOGIES
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
