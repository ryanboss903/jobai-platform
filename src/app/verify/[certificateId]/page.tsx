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
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl overflow-hidden mx-auto animate-pulse ring-4 ring-blue-100">
            <Image src="/icon.png" alt="Job AI" width={48} height={48} className="w-full h-full object-cover" />
          </div>
          <p className="text-xs font-bold text-slate-500">Verifying credential signature...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl border border-rose-200 p-6 sm:p-8 text-center space-y-4 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
            <XCircle className="w-8 h-8" />
          </div>
          <h1 className="text-xl font-extrabold text-slate-900">Certificate Not Found</h1>
          <p className="text-xs text-slate-500 font-medium">
            We could not verify certificate ID <span className="font-mono text-slate-700 font-bold">{params.certificateId}</span>. It may be invalid or expired.
          </p>
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-600 hover:underline">
            <ArrowLeft className="w-4 h-4" /> Return to Job AI Portal
          </Link>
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
    <div className="min-h-screen bg-gradient-to-b from-[#f4f8ff] via-[#f8fafc] to-white py-8 sm:py-12 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* Verification Status Header */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/80 rounded-3xl p-5 sm:p-6 text-center space-y-2 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md shadow-emerald-600/20">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <span className="text-[10px] font-black tracking-widest text-emerald-800 uppercase px-3 py-1 bg-white/90 rounded-full border border-emerald-200 inline-block">
            AUTHENTICATED CREDENTIAL
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900">Official Certificate Verification</h1>
          <p className="text-xs text-emerald-900 font-semibold">
            Issued by Silicon Village Tech Hub &amp; Job AI Technologies
          </p>
        </div>

        {/* Certificate Card Details */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow-xs border border-slate-200 shrink-0">
                <Image src="/icon.png" alt="Job AI" width={40} height={40} className="w-full h-full object-cover" />
              </div>
              <div className="relative h-7 w-28 shrink-0">
                <Image src="/logo-light.png" alt="Job AI Technologies" fill className="object-contain object-left" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-sm">Silicon Village Tech Hub</h3>
                <p className="text-[11px] text-slate-500 font-medium">Digital Career Certification Authority</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Credential ID</span>
              <span className="text-xs font-mono font-extrabold text-blue-600">{data.certificateNumber}</span>
            </div>
          </div>

          {/* Recipient & Course Details */}
          <div className="space-y-4">
            <div>
              <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Awarded To</p>
              <h2 className="text-2xl font-black text-slate-900 mt-0.5">{data.recipientName}</h2>
            </div>

            <div>
              <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Verified Track / Course</p>
              <h3 className="text-base font-extrabold text-blue-900 mt-0.5 bg-blue-50/80 p-3 rounded-2xl border border-blue-200/60">
                {data.courseTitle}
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/60">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Issued Date</span>
                <span className="text-xs font-black text-slate-900 mt-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-blue-600" />
                  {formattedDate}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/60">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Track Duration</span>
                <span className="text-xs font-black text-slate-900 mt-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-teal-600" />
                  {data.durationHours} Hours
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/60 col-span-2 sm:col-span-1">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Exam Score</span>
                <span className="text-xs font-black text-emerald-700 mt-1 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {data.averageScore}% Score
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Verified digital badge</span>
            <Link href="/" className="font-extrabold text-blue-600 hover:underline flex items-center gap-1">
              Job AI Platform <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
