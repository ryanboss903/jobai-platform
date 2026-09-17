import React from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  BookOpen, 
  Users, 
  Briefcase, 
  PlusCircle, 
  CheckCircle, 
  AlertCircle, 
  TrendingUp,
  Settings,
  Database
} from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto py-2">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white p-8 sm:p-10 rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.15)] relative overflow-hidden space-y-4">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center justify-between relative z-10">
          <span className="bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Platform Operations</span>
          </span>
          <span className="text-xs text-emerald-300 font-medium">Role: Administrator</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black tracking-tight font-display relative z-10">
          Admin Operations Dashboard
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-2xl relative z-10">
          Curate the verified course directory, moderate employer listings, and monitor platform engagement.
        </p>
      </div>

      {/* Analytics Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
          <div className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Courses</div>
          <div className="text-3xl font-black text-emerald-600 mt-1">18</div>
          <div className="text-xs text-slate-500 mt-1">7 Categories Seeded</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
          <div className="text-slate-500 text-xs font-bold uppercase tracking-wider">Active Students</div>
          <div className="text-3xl font-black text-emerald-600 mt-1">142</div>
          <div className="text-xs text-emerald-600 font-medium mt-1">+12% this week</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
          <div className="text-slate-500 text-xs font-bold uppercase tracking-wider">Verified Employers</div>
          <div className="text-3xl font-black text-emerald-600 mt-1">24</div>
          <div className="text-xs text-slate-500 mt-1">All approved</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
          <div className="text-slate-500 text-xs font-bold uppercase tracking-wider">Job Postings</div>
          <div className="text-3xl font-black text-emerald-600 mt-1">36</div>
          <div className="text-xs text-slate-500 mt-1">12 Adzuna / Arbeitnow synced</div>
        </div>
      </div>

      {/* Curation & Moderation Panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Panel 1: Course Catalog Curation */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 font-display">
              <BookOpen className="w-5 h-5 text-emerald-600" />
              <span>Curated Course Directory</span>
            </h2>
            <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
              Admin Only
            </span>
          </div>

          <p className="text-sm text-slate-600">
            Add new free certificate links from IBM, HubSpot, freeCodeCamp, or edX to keep the catalog fresh.
          </p>

          <div className="space-y-2">
            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 touch-target text-sm shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-[3px]">
              <PlusCircle className="w-4 h-4" />
              <span>Add New External Course</span>
            </button>
            <Link
              href="/courses"
              className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold py-3 rounded-xl transition flex items-center justify-center text-sm touch-target border border-slate-200"
            >
              View Live Course Catalog
            </Link>
          </div>
        </div>

        {/* Panel 2: Job Moderation Queue */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 font-display">
              <Briefcase className="w-5 h-5 text-emerald-600" />
              <span>Employer Moderation Queue</span>
            </h2>
            <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
              0 Pending
            </span>
          </div>

          <p className="text-sm text-slate-600">
            Review direct employer job submissions to ensure safe, legitimate entry-level opportunities for students.
          </p>

          <div className="p-4 bg-emerald-50/50 rounded-xl text-center space-y-1 border border-emerald-100">
            <CheckCircle className="w-6 h-6 text-emerald-600 mx-auto" />
            <div className="text-sm font-bold text-slate-800">All Employer Jobs Verified</div>
            <div className="text-xs text-slate-500">Queue is clear!</div>
          </div>
        </div>

        {/* Panel 3: Ingestion Monitoring */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 font-display">
              <Database className="w-5 h-5 text-emerald-600" />
              <span>External Job Ingestion</span>
            </h2>
            <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
              Phase 5
            </span>
          </div>

          <p className="text-sm text-slate-600">
            Monitor Adzuna and Arbeitnow feed ingestion runs, check for errors, and track sync health.
          </p>

          <Link
            href="/admin/ingestion"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 touch-target text-sm shadow-[0_3px_0_#15803d] active:shadow-none active:translate-y-[3px]"
          >
            <Database className="w-4 h-4" />
            <span>View Ingestion Log</span>
          </Link>
        </div>

      </div>

    </div>
  );
}
