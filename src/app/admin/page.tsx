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
  Settings
} from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto py-2">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-800 to-slate-900 text-white p-8 sm:p-10 rounded-3xl shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <span className="bg-white/20 backdrop-blur-xs text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Platform Operations</span>
          </span>
          <span className="text-xs text-purple-200 font-medium">Role: Administrator</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Admin Operations Dashboard
        </h1>
        <p className="text-purple-100 text-base sm:text-lg max-w-2xl">
          Curate the verified course directory, moderate employer listings, and monitor platform engagement.
        </p>
      </div>

      {/* Analytics Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Total Courses</div>
          <div className="text-3xl font-extrabold text-purple-700 mt-1">18</div>
          <div className="text-xs text-slate-500 mt-1">7 Categories Seeded</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Active Students</div>
          <div className="text-3xl font-extrabold text-blue-600 mt-1">142</div>
          <div className="text-xs text-emerald-600 font-medium mt-1">+12% this week</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Verified Employers</div>
          <div className="text-3xl font-extrabold text-indigo-600 mt-1">24</div>
          <div className="text-xs text-slate-500 mt-1">All approved</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Job Postings</div>
          <div className="text-3xl font-extrabold text-emerald-600 mt-1">36</div>
          <div className="text-xs text-slate-500 mt-1">12 Adzuna / Arbeitnow synced</div>
        </div>
      </div>

      {/* Curation & Moderation Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Panel 1: Course Catalog Curation */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-purple-600" />
              <span>Curated Course Directory</span>
            </h2>
            <span className="text-xs bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded-full">
              Admin Only
            </span>
          </div>

          <p className="text-sm text-slate-600">
            Add new free certificate links from IBM, HubSpot, freeCodeCamp, or edX to keep the catalog fresh.
          </p>

          <div className="space-y-2">
            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 touch-target text-sm">
              <PlusCircle className="w-4 h-4" />
              <span>Add New External Course</span>
            </button>
            <Link
              href="/courses"
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 rounded-xl transition flex items-center justify-center text-sm touch-target"
            >
              View Live Course Catalog
            </Link>
          </div>
        </div>

        {/* Panel 2: Job Moderation Queue */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-600" />
              <span>Employer Moderation Queue</span>
            </h2>
            <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
              0 Pending
            </span>
          </div>

          <p className="text-sm text-slate-600">
            Review direct employer job submissions to ensure safe, legitimate entry-level opportunities for students.
          </p>

          <div className="p-4 bg-slate-50 rounded-xl text-center space-y-1">
            <CheckCircle className="w-6 h-6 text-emerald-600 mx-auto" />
            <div className="text-sm font-bold text-slate-800">All Employer Jobs Verified</div>
            <div className="text-xs text-slate-500">Queue is clear!</div>
          </div>
        </div>

      </div>

    </div>
  );
}
