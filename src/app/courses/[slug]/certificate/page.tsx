'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { Award, Download, ArrowLeft, Printer } from 'lucide-react';
import CertificateTemplate from '@/components/CertificateTemplate';

interface Certificate {
  id: string;
  certificateNumber: string;
  averageScore: number;
  quizScores: number[];
  finalExamScore: number | null;
  issuedAt: string;
}

export default function CertificatePage() {
  const { slug } = useParams() as { slug: string };
  const { user } = useUser();
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');
  const [courseTitle, setCourseTitle] = useState('');

  useEffect(() => {
    fetch(`/api/courses/${slug}/certificate`)
      .then(r => r.json())
      .then(d => {
        setCertificate(d.certificate);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    fetch(`/api/courses/${slug}`)
      .then(r => r.json())
      .then(d => setCourseTitle(d.course?.title || 'Job Market Readiness Essentials'));
  }, [slug]);

  const handleGenerate = async () => {
    setGenerating(true);
    setError('');
    try {
      const res = await fetch(`/api/courses/${slug}/certificate`, { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.certificate) {
        setCertificate(data.certificate);
      } else {
        setError(data.error || 'Could not generate certificate. Please ensure all quizzes & final exam are passed.');
      }
    } catch {
      setError('Failed to generate certificate');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-4">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-gray-500 text-sm">Loading certificate details...</p>
      </div>
    );
  }

  const recipientName = user?.fullName || user?.firstName || 'Lucy Mungai';

  if (certificate) {
    const issuedDate = new Date(certificate.issuedAt).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });

    return (
      <div className="max-w-4xl mx-auto space-y-6 py-4">
        <div className="flex items-center justify-between">
          <Link href={`/courses/${slug}`} className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm font-medium">
            <ArrowLeft className="w-4 h-4" /> Back to Course
          </Link>

          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-5 rounded-xl text-xs transition shadow-sm"
          >
            <Printer className="w-4 h-4" /> Print / Save PDF
          </button>
        </div>

        {/* Official Certificate Card Render */}
        <CertificateTemplate
          recipientName={recipientName}
          courseTitle={courseTitle || 'Job Market Readiness Essentials'}
          issuedDate={issuedDate}
          certificateNumber={certificate.certificateNumber}
          averageScore={certificate.averageScore}
        />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 py-8">
      <Link href={`/courses/${slug}`} className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm font-medium">
        <ArrowLeft className="w-4 h-4" /> Back to Course
      </Link>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 text-center space-y-6">
        <Award className="w-16 h-16 text-amber-400 mx-auto" />
        <h1 className="text-2xl font-extrabold text-gray-900">Earn Your Official Certificate</h1>
        <p className="text-gray-600 text-sm">
          Complete all lessons, pass all quizzes, and score 50% or higher on the final exam to earn your verified Silicon Village &amp; Job AI Technologies certificate.
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={generating}
          className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-xl transition disabled:opacity-50 text-sm shadow-sm"
        >
          {generating ? 'Verifying eligibility...' : 'Check & Generate Certificate'}
        </button>
      </div>
    </div>
  );
}
