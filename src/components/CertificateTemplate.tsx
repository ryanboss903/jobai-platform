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

  const displayName = recipientName && recipientName.trim() !== '' ? recipientName : 'Learner';
  const hasScores = averageScore !== undefined && averageScore !== null;
  const quizCount = quizScores?.length || 0;

  return (
    <div
      id="printable-certificate"
      className="printable-certificate-container relative mx-auto aspect-[1.414/1] w-full max-w-[1120px] overflow-hidden bg-[#faf9f5] text-slate-900 font-sans select-none shadow-2xl print:m-0 print:h-[210mm] print:w-[297mm] print:max-w-none print:aspect-auto print:shadow-none"
      style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' } as React.CSSProperties}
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
      <div className="relative z-10 flex h-full flex-col justify-between px-[4%] sm:px-[5.5%] py-[2.5%] sm:py-[3.2%]">
        
        {/* 1. Header Logo Row */}
        <div className="flex items-center justify-center gap-[4%] sm:gap-[6%] pt-[0.5%]">
          {/* Left: Silicon Village Tech Hub Logo */}
          <div className="relative h-[14%] w-[28%] sm:h-[16%] sm:w-[30%] shrink-0">
            <Image
              src="/silicon-village-logo.png"
              alt="Silicon Village Tech Hub"
              fill
              priority
              className="object-contain object-center"
            />
          </div>

          {/* Vertical Divider */}
          <div className="h-10 sm:h-14 md:h-16 w-[1.5px] bg-slate-300 shrink-0" />

          {/* Right: JOB AI Technologies Logo */}
          <div className="relative h-[14%] w-[28%] sm:h-[16%] sm:w-[30%] shrink-0">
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
        <div className="text-center space-y-0.5 sm:space-y-1 my-auto">
          <h1 className="text-[clamp(1.6rem,5.2vw,4.2rem)] font-serif font-normal tracking-[0.22em] text-[#111827] uppercase leading-tight">
            CERTIFICATE
          </h1>
          <p className="text-[11px] sm:text-sm md:text-base font-serif font-bold tracking-[0.28em] text-[#111827] uppercase mt-0.5 sm:mt-1">
            OF COMPLETION
          </p>
          <p className="text-xs sm:text-sm md:text-base font-serif italic text-slate-700 pt-1 sm:pt-2">
            proudly presented to
          </p>

          {/* Recipient Name */}
          <div className="py-1 sm:py-2">
            <h2 className="text-[clamp(1.8rem,5.8vw,4.8rem)] font-serif font-bold text-[#c59324] tracking-wide drop-shadow-xs">
              {displayName}
            </h2>
          </div>

          {/* Award Statement */}
          <div className="max-w-xl sm:max-w-2xl mx-auto space-y-2">
            <div className="flex items-center justify-center gap-2 max-w-[320px] sm:max-w-md mx-auto my-1 sm:my-2">
              <div className="h-[1.5px] bg-[#c59324] flex-1" />
              <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#c59324] shrink-0" />
              <div className="h-[1.5px] bg-[#c59324] flex-1" />
            </div>

            <p className="text-[11px] sm:text-xs md:text-sm text-slate-700 leading-relaxed font-sans font-medium px-2">
              For successfully completing the course{' '}
              <strong className="text-slate-900 font-bold">
                {courseTitle || 'this course'}
              </strong>{' '}
              and satisfying all requirements for a brighter professional future.
            </p>
          </div>

          {/* Scores Row */}
          {hasScores && (
            <div className="mt-2 sm:mt-3 flex items-center justify-center gap-3 sm:gap-5 flex-wrap">
              {quizCount > 0 && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/60">
                  <span className="text-[9px] sm:text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Quizzes</span>
                  <span className="text-[11px] sm:text-xs font-black text-emerald-900">{quizCount} passed</span>
                </div>
              )}
              {finalExamScore !== undefined && finalExamScore !== null && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60">
                  <span className="text-[9px] sm:text-[10px] font-bold text-blue-700 uppercase tracking-wider">Final Exam</span>
                  <span className="text-[11px] sm:text-xs font-black text-blue-900">{finalExamScore}%</span>
                </div>
              )}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/60">
                <span className="text-[9px] sm:text-[10px] font-bold text-amber-700 uppercase tracking-wider">Overall</span>
                <span className="text-[11px] sm:text-xs font-black text-amber-900">{averageScore}%</span>
              </div>
            </div>
          )}
        </div>

        {/* 3. Footer Row */}
        <div className="grid grid-cols-4 items-end gap-[3%] px-[2%] pb-[1%]">
          
          {/* (1) Issued On */}
          <div className="text-left flex flex-col justify-end">
            <p className="text-[10px] sm:text-xs md:text-sm font-bold text-[#15803d] uppercase tracking-wider leading-none">
              ISSUED ON
            </p>
            <p className="text-[10px] sm:text-xs md:text-sm font-medium text-slate-800 mt-1 sm:mt-1.5 leading-snug">
              {formattedDate}
            </p>
            <div className="flex items-center gap-1 mt-1.5 sm:mt-2">
              <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#c59324]" />
              <div className="h-[1px] sm:h-[1.5px] bg-[#c59324] w-20 sm:w-28 md:w-36" />
              <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#c59324]" />
            </div>
          </div>

          {/* (2) Gold Circular Seal Badge */}
          <div className="flex justify-center items-center">
            <div className="relative aspect-square w-[clamp(4.8rem,11vw,8rem)] shrink-0">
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
            <div className="bg-white p-[0.45%] border border-[#c59324]/60 shadow-xs">
              <div className="relative aspect-square w-[clamp(4rem,9vw,7rem)]">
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
            <div className="relative h-8 sm:h-12 md:h-14 w-28 sm:w-40 md:w-48">
              <Image
                src="/cert-signature.png"
                alt="Authorized Signature"
                fill
                priority
                className="object-contain object-bottom sm:object-right"
              />
            </div>
            <div className="flex items-center gap-1 my-1">
              <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#c59324]" />
              <div className="h-[1px] sm:h-[1.5px] bg-[#c59324] w-24 sm:w-36 md:w-44" />
              <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#c59324]" />
            </div>
            <p className="text-[8px] sm:text-[10px] md:text-xs font-bold text-slate-900 uppercase tracking-wider leading-none">
              JOB AI TECHNOLOGIES
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
