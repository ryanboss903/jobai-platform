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

  return (
    <div
      id="printable-certificate"
      className="printable-certificate-container relative mx-auto aspect-[1.414/1] w-[min(100%,1120px)] min-w-[760px] overflow-hidden bg-[#faf9f5] text-slate-900 font-sans select-none shadow-2xl print:m-0 print:h-[210mm] print:w-[297mm] print:min-w-0 print:aspect-auto print:shadow-none"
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
      <div className="relative z-10 flex h-full flex-col justify-between px-[5.5%] py-[3.2%]">
        
        {/* 1. Header Logo Row (Silicon Village Tech Hub | Divider | JOB AI Technologies) */}
        <div className="flex items-center justify-center gap-[3.5%] pt-[1%]">
          {/* Left: Silicon Village Tech Hub Logo */}
          <div className="relative h-[9.5%] w-[22%] shrink-0">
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
          <div className="relative h-[9.5%] w-[22%] shrink-0">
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

          {/* Recipient Name in Bold Gold Typography */}
          <div className="py-1 sm:py-2">
            <h2 className="text-[clamp(1.8rem,5.8vw,4.8rem)] font-serif font-bold text-[#c59324] tracking-wide drop-shadow-xs">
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
                alt="Completing Job Market Readiness Essentials Badge"
                fill
                priority
                className="object-contain drop-shadow-sm"
              />
            </div>
          </div>

          {/* (3) QR Code Verification with Job AI Logo */}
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

