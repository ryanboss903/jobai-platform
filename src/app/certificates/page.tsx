'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Award, Printer, BookOpen, ShieldCheck, Eye, X } from 'lucide-react';
import CertificateTemplate from '@/components/CertificateTemplate';

interface Certificate {
  id: string;
  certificateNumber: string;
  issuedAt: string;
  averageScore?: number;
  course: {
    title: string;
    category: string;
    provider: string;
    durationHours: number;
  };
  user: {
    name: string;
    email: string;
  };
}

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  useEffect(() => {
    async function loadCertificates() {
      try {
        const res = await fetch('/api/certificates');
        if (res.ok) {
          const data = await res.json();
          setCertificates(data.certificates || []);
        }
      } catch (err) {
        console.error('Error fetching certificates:', err);
      } finally {
        setLoading(false);
      }
    }
    loadCertificates();
  }, []);

  const handlePrint = (cert?: Certificate) => {
    if (cert) {
      setSelectedCert(cert);
      setTimeout(() => {
        window.print();
      }, 100);
    } else {
      window.print();
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 py-4">
      
      {/* Printable Certificate Template (Only visible when printing) */}
      {selectedCert && (
        <div className="hidden print:block printable-certificate-container w-full">
          <CertificateTemplate
            recipientName={selectedCert.user?.name || 'Learner'}
            courseTitle={selectedCert.course.title}
            issuedDate={new Date(selectedCert.issuedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            certificateNumber={selectedCert.certificateNumber}
            averageScore={selectedCert.averageScore || 95}
          />
        </div>
      )}

      {/* Screen Display Header */}
      <div className="bg-gradient-to-br from-[#fff4e8] via-[#fff8f0] to-[#ffefd6] p-6 sm:p-8 rounded-2xl border border-amber-200/60 shadow-xs space-y-3 print:hidden">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
          <Award className="w-3.5 h-3.5 text-emerald-600" />
          <span>Official Silicon Village &amp; Job AI Credentials</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Your Verified Certificates &amp; Badges
        </h1>

        <p className="text-slate-600 text-xs sm:text-sm max-w-2xl leading-relaxed font-medium">
          All your completed in-platform courses earn verified certificates that can be displayed as badges or printed/downloaded as PDF documents for your resume portfolio.
        </p>
      </div>

      {/* Certificate List */}
      {loading ? (
        <div className="py-12 text-center text-gray-500 print:hidden text-xs font-bold">Loading certificates...</div>
      ) : certificates.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-gray-200 text-center space-y-4 print:hidden">
          <Award className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="text-base font-bold text-gray-900">No Certificates Earned Yet</h3>
          <p className="text-xs text-gray-500 max-w-md mx-auto">
            Complete all lessons in any course to unlock your first verified certificate!
          </p>
          <Link href="/courses" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xs transition">
            <BookOpen className="w-4 h-4" />
            <span>Browse Available Courses</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 print:hidden">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="bg-white p-5 sm:p-6 rounded-2xl border-2 border-emerald-200/80 shadow-xs space-y-5 relative overflow-hidden"
            >
              {/* Badge Icon Top Right */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shadow-xs">
                <Award className="w-5 h-5" />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1 w-fit">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified Credentials
                </span>
                <h2 className="text-base font-extrabold text-gray-900 pr-10 leading-snug">
                  {cert.course.title}
                </h2>
                <p className="text-xs text-gray-500">
                  Issued by: <strong className="text-gray-700">Silicon Village Tech Hub &amp; Job AI Technologies</strong>
                </p>
              </div>

              {/* Cert Details */}
              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100 space-y-1 text-xs text-gray-600">
                <p className="flex justify-between">
                  <span className="font-semibold text-gray-700">Certificate ID:</span>
                  <span className="font-mono text-blue-700 font-bold">{cert.certificateNumber}</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-semibold text-gray-700">Issued On:</span>
                  <span>{new Date(cert.issuedAt).toLocaleDateString()}</span>
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedCert(cert)}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Eye className="w-4 h-4" />
                  <span>Preview Certificate</span>
                </button>

                <button
                  onClick={() => {
                    setSelectedCert(cert);
                    setTimeout(handlePrint, 150);
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Screen Preview Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 print:hidden">
          <div 
            className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm animate-fade-in"
            onClick={() => setSelectedCert(null)}
          />
          <div className="relative z-10 bg-white rounded-3xl shadow-2xl border border-gray-200 w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden animate-slide-up">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-slate-50">
              <h3 className="text-sm font-bold text-gray-900">
                Official Certificate Preview — {selectedCert.course.title}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePrint()}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition flex items-center gap-1"
                >
                  <Printer className="w-3.5 h-3.5" /> Print / Save PDF
                </button>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="p-1 rounded-lg hover:bg-gray-200 text-gray-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-100">
              <CertificateTemplate
                recipientName={selectedCert.user?.name || 'Lucy Mungai'}
                courseTitle={selectedCert.course.title}
                issuedDate={new Date(selectedCert.issuedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                certificateNumber={selectedCert.certificateNumber}
                averageScore={selectedCert.averageScore || 95}
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
