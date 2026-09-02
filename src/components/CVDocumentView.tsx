'use client';

import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Globe, CheckCircle2 } from 'lucide-react';
import { CVData } from '@/app/student/cv/page';

interface CVDocumentViewProps {
  cv: CVData;
}

export default function CVDocumentView({ cv }: CVDocumentViewProps) {
  const accentColor = cv.accentColor || '#2563eb';

  return (
    <div className="printable-cv-wrapper bg-white shadow-xl rounded-xl p-8 text-gray-900 min-h-[842px] max-w-[595px] mx-auto border border-gray-200 print:shadow-none print:border-none print:p-0 print:m-0 print:w-full print:max-w-none">
      
      {/* Header / Personal Details */}
      <div
        className="pb-4 border-b-2"
        style={{ borderColor: accentColor }}
      >
        <h1
          className="text-2xl font-black tracking-tight"
          style={{ color: accentColor }}
        >
          {cv.personal?.name || 'Your Full Name'}
        </h1>
        <p className="text-sm font-bold text-gray-700 mt-0.5">
          {cv.personal?.targetRole || 'Target Professional Role'}
        </p>

        {/* Contact items row */}
        <div className="flex items-center gap-3 flex-wrap mt-2.5 text-[11px] text-gray-600">
          {cv.personal?.email && (
            <span className="flex items-center gap-1">
              <Mail className="w-3 h-3 text-gray-400" /> {cv.personal.email}
            </span>
          )}
          {cv.personal?.phone && (
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3 text-gray-400" /> {cv.personal.phone}
            </span>
          )}
          {cv.personal?.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-gray-400" /> {cv.personal.location}
            </span>
          )}
          {cv.personal?.linkedin && (
            <span className="flex items-center gap-1">
              <Linkedin className="w-3 h-3 text-gray-400" /> {cv.personal.linkedin}
            </span>
          )}
          {cv.personal?.website && (
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3 text-gray-400" /> {cv.personal.website}
            </span>
          )}
        </div>
      </div>

      {/* Bio / Summary */}
      {cv.personal?.bio && (
        <div className="mt-4">
          <h3
            className="text-xs font-black uppercase tracking-wider mb-1"
            style={{ color: accentColor }}
          >
            Professional Profile
          </h3>
          <p className="text-xs text-gray-700 leading-relaxed">{cv.personal.bio}</p>
        </div>
      )}

      {/* Experience Section */}
      {cv.experience?.entries && cv.experience.entries.length > 0 && (
        <div className="mt-5">
          <h3
            className="text-xs font-black uppercase tracking-wider mb-2.5 pb-1 border-b border-gray-100"
            style={{ color: accentColor }}
          >
            Work &amp; Professional Experience
          </h3>
          <div className="space-y-3.5">
            {cv.experience.entries.map((exp) => (
              <div key={exp.id} className="text-xs space-y-1">
                <div className="flex justify-between items-baseline font-bold text-gray-900">
                  <span className="text-sm">{exp.role}</span>
                  <span className="text-[11px] text-gray-500 font-normal">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-gray-700">
                  {exp.company} {exp.location ? `• ${exp.location}` : ''}
                </div>
                {exp.achievements && (
                  <p className="text-[11px] text-gray-600 leading-relaxed whitespace-pre-line pt-0.5">
                    {exp.achievements}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education Section */}
      {cv.education?.entries && cv.education.entries.length > 0 && (
        <div className="mt-5">
          <h3
            className="text-xs font-black uppercase tracking-wider mb-2 pb-1 border-b border-gray-100"
            style={{ color: accentColor }}
          >
            Education &amp; Qualifications
          </h3>
          <div className="space-y-2">
            {cv.education.entries.map((edu) => (
              <div key={edu.id} className="text-xs flex justify-between items-start">
                <div>
                  <span className="font-bold text-gray-900 block">{edu.degree} in {edu.field}</span>
                  <span className="text-[11px] text-gray-600">{edu.institution}</span>
                </div>
                <span className="text-[11px] text-gray-500 font-medium">
                  {edu.startYear} – {edu.endYear}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills Section */}
      {cv.skills && (
        <div className="mt-5">
          <h3
            className="text-xs font-black uppercase tracking-wider mb-2 pb-1 border-b border-gray-100"
            style={{ color: accentColor }}
          >
            Core Competencies &amp; Skills
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {[
              ...(cv.skills.technical || []),
              ...(cv.skills.soft || []),
              ...(cv.skills.tools || []),
              ...(cv.skills.languages || [])
            ].map((skill, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 rounded-md bg-gray-100 text-gray-800 text-[11px] font-semibold"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Verified Certifications */}
      {cv.certifications && cv.certifications.length > 0 && (
        <div className="mt-5">
          <h3
            className="text-xs font-black uppercase tracking-wider mb-2 pb-1 border-b border-gray-100"
            style={{ color: accentColor }}
          >
            Verified Certifications &amp; Accreditations
          </h3>
          <div className="space-y-1">
            {cv.certifications.map((cert, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-xs text-gray-800 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
