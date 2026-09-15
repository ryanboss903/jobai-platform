'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useUser } from '@clerk/nextjs';
import { Award, Printer, BookOpen, ShieldCheck, Eye, X, ArrowRight } from 'lucide-react';
import CertificateTemplate from '@/components/CertificateTemplate';

interface Certificate {
  id: string;
  certificateNumber: string;
  issuedAt: string;
  averageScore?: number;
  quizScores?: number[];
  finalExamScore?: number | null;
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

const categoryImages: Record<string, string> = {
  JobReadiness: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80',
  CVAndInterview: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80',
  DigitalSkills: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
  AILiteracy: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80',
  DataAnalytics: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
  Cybersecurity: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop&q=80',
};

export default function CertificatesPage() {
  const { user } = useUser();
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
            recipientName={user?.fullName || user?.firstName || selectedCert.user?.name || 'Learner'}
            courseTitle={selectedCert.course.title}
            issuedDate={new Date(selectedCert.issuedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            certificateNumber={selectedCert.certificateNumber}
            averageScore={selectedCert.averageScore}
            quizScores={selectedCert.quizScores}
            finalExamScore={selectedCert.finalExamScore}
          />
        </div>
      )}

      {/* Screen Display Header */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-100 bg-white shadow-[0_4px_25px_rgba(0,0,0,0.05)] print:hidden">
        <div className="relative h-44 sm:h-52 w-full overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop&q=80"
            alt="Certificates & Accreditations"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-slate-900/30" />
          
          <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end space-y-2 text-white">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md text-emerald-300 border border-emerald-400/30 text-xs font-black w-fit">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>Official Silicon Village &amp; Job AI Credentials</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white font-display">
              Your Verified Certificates &amp; Badges
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed font-medium">
              Completed in-platform courses earn official credentials that verify your real-world skills to employers worldwide.
            </p>
          </div>
        </div>
      </div>

      {/* Certificate List */}
      {loading ? (
        <div className="py-20 text-center text-slate-500 print:hidden text-xs font-bold font-display">
          <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          Loading your credentials...
        </div>
      ) : certificates.length === 0 ? (
        <div className="bg-white p-12 sm:p-16 rounded-3xl border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.04)] text-center space-y-4 print:hidden">
          <div className="w-16 h-16 rounded-3xl bg-emerald-50 flex items-center justify-center mx-auto text-emerald-600">
            <Award className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-black text-slate-900 font-display">No Certificates Earned Yet</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            Complete all curriculum modules, quizzes, and the proctored exam in any track to earn your first accredited credential!
          </p>
          <div className="pt-2">
            <Link 
              href="/courses" 
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black px-6 py-3.5 rounded-2xl shadow-tactile-emerald transition-all active:translate-y-0.5"
            >
              <BookOpen className="w-4 h-4" />
              <span>Browse Available Tracks</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:hidden">
          {certificates.map((cert) => {
            const courseImg = categoryImages[cert.course.category] || categoryImages.JobReadiness;
            return (
              <div
                key={cert.id}
                className="bg-white rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Photographic Header */}
                <div className="relative h-36 w-full overflow-hidden">
                  <Image
                    src={courseImg}
                    alt={cert.course.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent" />
                  
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-black px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-emerald-800 shadow-sm border border-white/60 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Verified Credential
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 w-9 h-9 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-md font-black">
                    <Award className="w-5 h-5" />
                  </div>

                  <div className="absolute bottom-3 left-3 right-3">
                    <h2 className="text-sm font-black text-white font-display truncate drop-shadow-sm">
                      {cert.course.title}
                    </h2>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                  {/* Cert Details */}
                  <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1 text-xs text-slate-600">
                    <p className="flex justify-between items-center">
                      <span className="font-bold text-slate-500 text-[11px]">Certificate ID:</span>
                      <span className="font-mono text-emerald-800 font-black">{cert.certificateNumber}</span>
                    </p>
                    <p className="flex justify-between items-center">
                      <span className="font-bold text-slate-500 text-[11px]">Issued Date:</span>
                      <span className="font-semibold text-slate-800">{new Date(cert.issuedAt).toLocaleDateString()}</span>
                    </p>
                    {cert.averageScore && (
                      <p className="flex justify-between items-center">
                        <span className="font-bold text-slate-500 text-[11px]">Final Score:</span>
                        <span className="font-black text-slate-900">{cert.averageScore}%</span>
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2.5 pt-1">
                    <button
                      onClick={() => setSelectedCert(cert)}
                      className="flex-1 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-black py-3 px-3 rounded-2xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-tactile active:translate-y-0.5"
                    >
                      <Eye className="w-4 h-4 text-slate-600" />
                      <span>Preview</span>
                    </button>

                    <button
                      onClick={() => {
                        setSelectedCert(cert);
                        setTimeout(handlePrint, 150);
                      }}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-black py-3 px-3 rounded-2xl text-xs transition-all shadow-tactile-emerald flex items-center justify-center gap-1.5 active:translate-y-0.5"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print / PDF</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Screen Preview Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 print:hidden">
          <div 
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
            onClick={() => setSelectedCert(null)}
          />
          <div className="relative z-10 bg-white rounded-3xl shadow-2xl border border-slate-100 w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden animate-slide-up">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
              <h3 className="text-sm font-black text-slate-900 font-display">
                Official Certificate Preview — {selectedCert.course.title}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePrint()}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black rounded-xl transition-all shadow-tactile-emerald flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" /> Print / Save PDF
                </button>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-500 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-100">
              <CertificateTemplate
                recipientName={user?.fullName || user?.firstName || selectedCert.user?.name || 'Learner'}
                courseTitle={selectedCert.course.title}
                issuedDate={new Date(selectedCert.issuedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                certificateNumber={selectedCert.certificateNumber}
                averageScore={selectedCert.averageScore}
                quizScores={selectedCert.quizScores}
                finalExamScore={selectedCert.finalExamScore}
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
