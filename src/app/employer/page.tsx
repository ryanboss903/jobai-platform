import React from 'react';
import Link from 'next/link';
import { 
  Building2, 
  PlusCircle, 
  Briefcase, 
  Users, 
  CheckCircle2, 
  ArrowRight, 
  Target,
  Search,
  FileCheck
} from 'lucide-react';

export default function EmployerDashboard() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto py-2">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-700 to-purple-800 text-white p-8 sm:p-10 rounded-3xl shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <span className="bg-white/20 backdrop-blur-xs text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5" />
            <span>Employer Portal</span>
          </span>
          <span className="text-xs text-indigo-200 font-medium">Role: Employer</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Employer Dashboard
        </h1>
        <p className="text-indigo-100 text-base sm:text-lg max-w-2xl">
          Post entry-level opportunities directly to motivated students completing verified skill certificate paths.
        </p>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/employer/post-job"
            className="bg-white text-indigo-900 font-bold px-6 py-3.5 rounded-xl shadow-xs hover:bg-indigo-50 transition flex items-center gap-2 touch-target text-base"
          >
            <PlusCircle className="w-5 h-5 text-indigo-600" />
            <span>Post a New Job</span>
          </Link>
        </div>
      </div>

      {/* Overview Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-slate-900">3</div>
            <div className="text-sm font-medium text-slate-600">Active Job Postings</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-slate-900">14</div>
            <div className="text-sm font-medium text-slate-600">Matched Student Profiles</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
            <FileCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-slate-900">8</div>
            <div className="text-sm font-medium text-slate-600">Verified Skill Badges</div>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
        <div className="flex justify-between items-center flex-wrap gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Your Active Postings</h2>
            <p className="text-sm text-slate-500">Manage listings and view applicant skill match scores.</p>
          </div>

          <Link
            href="/employer/post-job"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-2 touch-target text-sm"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create Listing</span>
          </Link>
        </div>

        {/* Sample Employer Job Listings */}
        <div className="space-y-4">
          <div className="p-5 rounded-2xl border border-slate-200 hover:border-indigo-300 transition flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">
                Active — 6 Matches
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-1">Junior Digital Marketing Specialist</h3>
              <p className="text-sm text-slate-600">Remote / Full-time • Required Skills: Google Digital Marketing, Social Media</p>
            </div>
            <button className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-4 py-2 rounded-xl text-sm touch-target">
              Manage Role
            </button>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 hover:border-indigo-300 transition flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">
                Active — 8 Matches
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-1">Entry Level IT Support Technician</h3>
              <p className="text-sm text-slate-600">Hybrid • Required Skills: Cisco Cybersecurity, IT Basics</p>
            </div>
            <button className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-4 py-2 rounded-xl text-sm touch-target">
              Manage Role
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
