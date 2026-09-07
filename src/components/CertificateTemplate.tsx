'use client';

import React from 'react';
import { Award, QrCode } from 'lucide-react';

interface CertificateTemplateProps {
  recipientName: string;
  courseTitle: string;
  issuedDate: string;
  certificateNumber: string;
  averageScore?: number;
}

export default function CertificateTemplate({
  recipientName,
  courseTitle,
  issuedDate,
  certificateNumber,
  averageScore = 95
}: CertificateTemplateProps) {
  return (
    <div 
      id="printable-certificate"
      className="printable-certificate-container w-full bg-[#fdfbf7] p-4 sm:p-8 rounded-3xl border-4 border-[#c59b27] shadow-xl text-slate-900 font-sans relative overflow-hidden select-none print:m-0 print:border-4 print:shadow-none print:w-full"
      style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' } as React.CSSProperties}
    >
      
      {/* Inner Double Gold Frame */}
      <div 
        className="border-2 border-[#d4af37]/60 p-6 sm:p-10 rounded-2xl relative bg-[#faf8f5]/80 backdrop-blur-xs space-y-6"
        style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' } as React.CSSProperties}
      >
        
        {/* Ornate Gold Corner Flourishes */}
        <div className="absolute top-2 left-2 text-[#c59b27] opacity-80 text-xl font-serif">╔</div>
        <div className="absolute top-2 right-2 text-[#c59b27] opacity-80 text-xl font-serif">╗</div>
        <div className="absolute bottom-2 left-2 text-[#c59b27] opacity-80 text-xl font-serif">╚</div>
        <div className="absolute bottom-2 right-2 text-[#c59b27] opacity-80 text-xl font-serif">╝</div>

        {/* Header Logo Row (Silicon Village Tech Hub | JOB AI Technologies) */}
        <div className="flex items-center justify-between border-b border-[#d4af37]/30 pb-5">
          {/* Left: Silicon Village Tech Hub Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-[#d4af37] flex items-center justify-center font-extrabold text-sm border border-[#d4af37]/40 shadow-xs">
              SV
            </div>
            <div>
              <p className="text-xs font-black tracking-widest text-slate-900 uppercase leading-none">SILICON VILLAGE</p>
              <p className="text-[9px] font-bold text-[#b8860b] tracking-wider mt-0.5 uppercase">TECH HUB</p>
            </div>
          </div>

          {/* Center Divider */}
          <div className="h-8 w-[1.5px] bg-[#d4af37]/40 hidden sm:block" />

          {/* Right: JOB AI Technologies Official Brand Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-emerald-500 text-white flex items-center justify-center font-extrabold text-xs shadow-xs">
              J
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-black tracking-tight text-slate-900">JOB</span>
                <span className="text-xs font-bold px-1.5 py-0.2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-md">
                  AI
                </span>
              </div>
              <p className="text-[8px] font-bold text-slate-500 tracking-widest uppercase mt-0.5">TECHNOLOGIES • POWERED BY AI</p>
            </div>
          </div>
        </div>

        {/* Main Certificate Title */}
        <div className="text-center space-y-1.5 pt-2">
          <h1 className="text-2xl sm:text-4xl font-black font-serif tracking-[0.2em] text-slate-900 uppercase">
            CERTIFICATE
          </h1>
          <p className="text-xs sm:text-sm font-bold tracking-[0.35em] text-[#b8860b] uppercase">
            OF COMPLETION
          </p>
          <p className="text-xs sm:text-sm font-serif italic text-slate-600 pt-2">
            proudly presented to
          </p>
        </div>

        {/* Recipient Name in Bold Gold Typography */}
        <div className="text-center py-2">
          <h2 className="text-3xl sm:text-5xl font-extrabold font-serif text-[#b8860b] tracking-wide drop-shadow-xs">
            {recipientName || 'Lucy Mungai'}
          </h2>
        </div>

        {/* Award Statement with Gold Line Divider */}
        <div className="max-w-xl mx-auto text-center space-y-3">
          <div className="flex items-center justify-center gap-3">
            <div className="h-[1px] bg-[#d4af37]/50 flex-1 max-w-[100px]" />
            <div className="w-2 h-2 rounded-full bg-[#b8860b]" />
            <div className="h-[1px] bg-[#d4af37]/50 flex-1 max-w-[100px]" />
          </div>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
            For successfully completing the course{' '}
            <strong className="text-slate-900 font-extrabold">{courseTitle || 'Job Market Readiness Essentials'}</strong>{' '}
            and satisfying all requirements for a brighter professional future.
          </p>
        </div>

        {/* Footer Info Row (Issued Date | Gold Seal Badge | QR Code | Signature) */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center pt-6 border-t border-[#d4af37]/30 text-center sm:text-left">
          
          {/* 1. Issued Date */}
          <div className="space-y-0.5">
            <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">ISSUED ON</p>
            <p className="text-xs font-bold text-slate-800">{issuedDate}</p>
            <p className="text-[9px] text-slate-400 font-mono">ID: {certificateNumber}</p>
          </div>

          {/* 2. Gold Circular Seal Badge */}
          <div className="flex justify-center">
            <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-[#b8860b] via-[#d4af37] to-[#e6ca65] p-1 shadow-md flex items-center justify-center text-slate-900">
              <div className="w-full h-full rounded-full border border-slate-900/30 bg-white/95 flex flex-col items-center justify-center p-1 text-center">
                <Award className="w-5 h-5 text-[#b8860b]" />
                <span className="text-[7px] font-black text-slate-800 leading-none mt-0.5">VERIFIED</span>
                <span className="text-[6px] font-bold text-emerald-700 leading-none">PASS {averageScore}%</span>
              </div>
            </div>
          </div>

          {/* 3. QR Code Verification */}
          <div className="flex justify-center">
            <div className="p-1.5 bg-white rounded-xl border border-slate-300 shadow-xs flex items-center justify-center">
              <QrCode className="w-12 h-12 text-slate-800" />
            </div>
          </div>

          {/* 4. Signature & Issuer Title */}
          <div className="text-center sm:text-right space-y-1">
            <div className="font-serif italic text-base font-bold text-blue-950 font-signature leading-none">
              Dr. Ahsanii J.
            </div>
            <div className="h-[1px] bg-[#d4af37]/60 w-32 ml-auto" />
            <p className="text-[10px] font-extrabold text-slate-800 uppercase tracking-wider">JOB AI TECHNOLOGIES</p>
          </div>

        </div>

      </div>

    </div>
  );
}
