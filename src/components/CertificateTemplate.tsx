'use client';

import React from 'react';
import Image from 'next/image';

interface CertificateTemplateProps {
  recipientName: string;
  courseTitle: string;
  issuedDate: string;
  certificateNumber: string;
  averageScore?: number;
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
  averageScore = 95
}: CertificateTemplateProps) {
  const formattedDate = formatOrdinalDate(issuedDate);

  return (
    <div 
      id="printable-certificate"
      className="printable-certificate-container relative w-full aspect-[1024/708] max-w-5xl mx-auto bg-[#faf9f5] rounded-xl overflow-hidden shadow-2xl text-slate-900 font-sans select-none flex flex-col justify-between p-7 sm:p-10 md:p-12 print:p-6 print:m-0 print:shadow-none print:w-full print:aspect-[1024/708]"
      style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' } as React.CSSProperties}
    >
      {/* Background Frame Layer with Vintage Concave Double Gold Border */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="/cert-blank-frame.png"
          alt="Certificate Frame"
          fill
          priority
          className="object-fill"
        />
      </div>

      {/* Content Container (Layered above frame) */}
      <div className="relative z-10 flex flex-col justify-between h-full px-2 sm:px-6 md:px-8 py-2">
        
        {/* 1. Header Logo Row (Silicon Village Tech Hub | Divider | JOB AI Technologies) */}
        <div className="flex items-center justify-center gap-4 sm:gap-8 pt-1 sm:pt-2">
          {/* Left: Silicon Village Tech Hub Logo */}
          <div className="relative h-12 sm:h-16 md:h-18 w-36 sm:w-48 md:w-56 shrink-0">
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

          {/* Right: JOB AI Technologies Official Brand Logo */}
          <div className="relative h-12 sm:h-16 md:h-18 w-36 sm:w-48 md:w-56 shrink-0">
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
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[44px] font-serif font-normal tracking-[0.22em] text-[#111827] uppercase leading-tight">
            CERTIFICATE
          </h1>
          <p className="text-[11px] sm:text-sm md:text-base font-serif font-bold tracking-[0.28em] text-[#111827] uppercase mt-0.5 sm:mt-1">
            OF COMPLETION
          </p>
          <p className="text-xs sm:text-sm md:text-base font-serif italic text-slate-700 pt-1 sm:pt-2">
            proudly presented to
          </p>

          {/* Recipient Name in Bold Gold Typography */}
          <div className="py-1 sm:py-2">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold text-[#c59324] tracking-wide drop-shadow-xs">
              {recipientName || 'Lucy Mungai'}
            </h2>
          </div>

          {/* Award Statement with Gold Line Divider */}
          <div className="max-w-xl sm:max-w-2xl mx-auto space-y-2">
            <div className="flex items-center justify-center gap-2 max-w-[320px] sm:max-w-md mx-auto my-1 sm:my-2">
              <div className="h-[1.5px] bg-[#c59324] flex-1" />
              <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#c59324] shrink-0" />
              <div className="h-[1.5px] bg-[#c59324] flex-1" />
            </div>

            <p className="text-[11px] sm:text-xs md:text-sm text-slate-700 leading-relaxed font-sans font-medium px-2">
              For successfully completing the course{' '}
              <strong className="text-slate-900 font-bold">
                {courseTitle || 'Job Market Readiness Essentials'}
              </strong>{' '}
              and satisfying all requirements for a brighter professional future.
            </p>
          </div>
        </div>

        {/* 3. Footer Row (Issued Date | Seal Badge | QR Code | Signature) */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 items-end pb-2 sm:pb-4 px-2 sm:px-4">
          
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
            <div className="relative w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 shrink-0">
              <Image
                src="/cert-seal.png"
                alt="Completing Job Market Readiness Essentials Badge"
                fill
                priority
                className="object-contain drop-shadow-sm"
              />
            </div>
          </div>

          {/* (3) QR Code Verification with Job AI Logo */}
          <div className="flex justify-center items-center">
            <div className="p-0.5 sm:p-1 bg-white rounded-md sm:rounded-lg border border-[#c59324]/50 shadow-xs">
              <div className="relative w-12 h-12 sm:w-18 sm:h-18 md:w-20 md:h-20">
                <Image
                  src="/cert-qr.png"
                  alt="Credential QR Code"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* (4) Signature & Job AI Technologies */}
          <div className="text-right flex flex-col items-end justify-end">
            <div className="relative h-8 sm:h-12 md:h-14 w-28 sm:w-40 md:w-48">
              <Image
                src="/cert-signature.png"
                alt="Dr Ahsanii J."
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

