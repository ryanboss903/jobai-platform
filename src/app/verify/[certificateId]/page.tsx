'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, Award, CheckCircle2, XCircle, ArrowLeft, ExternalLink, Calendar, BookOpen, Clock } from 'lucide-react';

interface VerifiedCert {
  id: string;
  certificateNumber: string;
  issuedAt: string;
  averageScore: number;
  recipientName: string;
  courseTitle: string;
  provider: string;
  category: string;
  durationHours: number;
}

export default function CertificateVerificationPage({
  params,
}: {
  params: { certificateId: string };
}) {
  const [data, setData] = useState<VerifiedCert | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`/api/verify/${params.certificateId}`)
      .then((r) => r.json())
      .then((res) => {
        if (res.valid && res.certificate) {
          setData(res.certificate);
        } else {
          setError(true);
        }
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [params.certificateId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <div className="w-14 h-14 rounded-3xl overflow-hidden mx-auto animate-pulse ring-4 ring-emerald-100 shadow-md">
            <Image src="/icon.png" alt="Job AI" width={56} height={56} className="w-full h-full object-cover" />
          </div>
          <p className="text-xs font-black text-slate-500 font-display">Verifying credential signature with Job AI Authority...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-100 p-8 text-center space-y-4 shadow-[0_4px_25px_rgba(0,0,0,0.06)]">
          <div className="w-16 h-16 rounded-3xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
            <XCircle className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-black text-slate-900 font-display">Certificate Not Found</h1>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            We could not verify certificate ID <span className="font-mono text-slate-800 font-bold">{params.certificateId}</span>. It may be invalid or expired.
          </p>
          <div className="pt-2">
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-xs font-black text-white bg-emerald-600 hover:bg-emerald-500 px-6 py-3 rounded-2xl shadow-tactile-emerald transition-all active:translate-y-0.5"
            >
              <ArrowLeft className="w-4 h-4" /> Return to Job AI Portal
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(data.issuedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-[#F8F9FA] py-8 sm:py-14 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* Verification Status Header */}
        <div className="bg-white border border-emerald-200/80 rounded-3xl p-6 sm:p-8 text-center space-y-3 shadow-[0_4px_25px_rgba(22,163,74,0.08)]">
          <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-tactile-emerald">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <span className="text-[10px] font-black tracking-widest text-emerald-800 uppercase px-3 py-1 bg-emerald-50 rounded-full border border-emerald-200 inline-block font-display">
              AUTHENTICATED CREDENTIAL
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">Official Certificate Verification</h1>
          <p className="text-xs text-slate-600 font-medium">
            Accredited by Silicon Village Tech Hub &amp; Job AI Technologies
          </p>
        </div>

        {/* Certificate Card Details */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.04)] space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl overflow-hidden shadow-xs border border-slate-100 shrink-0">
                <Image src="/icon.png" alt="Job AI" width={44} height={44} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-sm font-display">Silicon Village Tech Hub</h3>
                <p className="text-[11px] text-slate-500 font-medium">Digital Career Certification Authority</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Credential ID</span>
              <span className="text-xs font-mono font-black text-emerald-800">{data.certificateNumber}</span>
            </div>
          </div>

          {/* Recipient & Course Details */}
          <div className="space-y-4">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-display">Awarded To</p>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5 font-display">{data.recipientName}</h2>
            </div>

            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-display">Verified Track / Course</p>
              <h3 className="text-base font-black text-slate-900 mt-0.5 bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100 font-display">
                {data.courseTitle}
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Issued Date</span>
                <span className="text-xs font-black text-slate-900 mt-1 flex items-center gap-1.5 font-display">
                  <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                  {formattedDate}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Track Duration</span>
                <span className="text-xs font-black text-slate-900 mt-1 flex items-center gap-1.5 font-display">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  {data.durationHours} Hours
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 col-span-2 sm:col-span-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Exam Score</span>
                <span className="text-xs font-black text-emerald-700 mt-1 flex items-center gap-1.5 font-display">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {data.averageScore}% Score
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Verified Digital Credential</span>
            <Link 
              href="/" 
              className="font-black text-emerald-700 hover:text-emerald-800 flex items-center gap-1 font-display"
            >
              Job AI Platform <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
