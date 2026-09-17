'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Clock,
  Database,
  ArrowRight,
} from 'lucide-react';

interface IngestionRun {
  id: string;
  source: string;
  status: string;
  fetched: number;
  inserted: number;
  updated: number;
  skipped: number;
  errored: number;
  errorMessages: string[] | null;
  durationMs: number | null;
  createdAt: string;
}

const STATUS_STYLES: Record<string, { bg: string; text: string; border: string; icon: React.ReactNode }> = {
  completed: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    icon: <CheckCircle2 className="w-3.5 h-3.5" />,
  },
  running: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    icon: <RefreshCw className="w-3.5 h-3.5 animate-spin" />,
  },
  partial: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    icon: <AlertCircle className="w-3.5 h-3.5" />,
  },
  failed: {
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    border: 'border-rose-200',
    icon: <AlertCircle className="w-3.5 h-3.5" />,
  },
};

export default function AdminIngestionPage() {
  const [runs, setRuns] = useState<IngestionRun[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/api/admin/ingestion');
        if (res.ok) {
          const data = await res.json();
          setRuns(data.runs || []);
        }
      } catch (err) {
        console.error('Failed to fetch ingestion runs:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-6 max-w-5xl mx-auto py-2">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white p-8 sm:p-10 rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.15)] relative overflow-hidden space-y-4">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 hover:text-emerald-200 transition mb-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Admin Dashboard</span>
          </Link>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-emerald-400" />
              <span className="bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full">
                Data Pipeline
              </span>
            </div>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black tracking-tight font-display relative z-10">
          Job Ingestion Log
        </h1>
        <p className="text-slate-300 text-base sm:text-lg max-w-2xl relative z-10">
          Monitor external job feed ingestion runs from Adzuna, Arbeitnow, and other sources.
        </p>
      </div>

      {/* Runs Table */}
      <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] space-y-5">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-lg font-black text-slate-900 font-display">Recent Ingestion Runs</h2>
          <p className="text-xs font-medium text-slate-500">Last 20 runs ordered by most recent</p>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs font-bold text-slate-400">
            <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            Loading ingestion history...
          </div>
        ) : runs.length === 0 ? (
          <div className="py-12 text-center space-y-3 bg-[#f8f9fa] rounded-2xl border border-dashed border-slate-200">
            <Database className="w-10 h-10 text-slate-300 mx-auto" />
            <h3 className="text-sm font-extrabold text-slate-700">No ingestion runs yet</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto font-medium">
              Ingestion runs will appear here once external job feeds are processed.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto -mx-5 sm:-mx-6 px-5 sm:px-6">
            <table className="w-full text-xs font-medium">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left py-2.5 px-3 text-[10px] font-black uppercase tracking-wider text-slate-400">Time</th>
                  <th className="text-left py-2.5 px-3 text-[10px] font-black uppercase tracking-wider text-slate-400">Source</th>
                  <th className="text-left py-2.5 px-3 text-[10px] font-black uppercase tracking-wider text-slate-400">Status</th>
                  <th className="text-right py-2.5 px-3 text-[10px] font-black uppercase tracking-wider text-slate-400">Fetched</th>
                  <th className="text-right py-2.5 px-3 text-[10px] font-black uppercase tracking-wider text-slate-400">Inserted</th>
                  <th className="text-right py-2.5 px-3 text-[10px] font-black uppercase tracking-wider text-slate-400">Updated</th>
                  <th className="text-right py-2.5 px-3 text-[10px] font-black uppercase tracking-wider text-slate-400">Skipped</th>
                  <th className="text-right py-2.5 px-3 text-[10px] font-black uppercase tracking-wider text-slate-400">Errored</th>
                  <th className="text-right py-2.5 px-3 text-[10px] font-black uppercase tracking-wider text-slate-400">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {runs.map((run) => {
                  const style = STATUS_STYLES[run.status] || STATUS_STYLES.running;
                  const errors = Array.isArray(run.errorMessages) ? run.errorMessages : [];
                  return (
                    <tr key={run.id} className="hover:bg-slate-50/50 transition">
                      <td className="py-3 px-3 whitespace-nowrap">
                        <div className="flex items-center gap-1.5 text-slate-700">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span className="font-bold">{new Date(run.createdAt).toLocaleDateString()}</span>
                          <span className="text-slate-400">{new Date(run.createdAt).toLocaleTimeString()}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-black text-[10px] uppercase">
                          {run.source}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border font-black text-[10px] ${style.bg} ${style.text} ${style.border}`}>
                          {style.icon}
                          {run.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right font-black text-slate-900">{run.fetched}</td>
                      <td className="py-3 px-3 text-right font-black text-emerald-700">{run.inserted}</td>
                      <td className="py-3 px-3 text-right font-black text-blue-700">{run.updated}</td>
                      <td className="py-3 px-3 text-right font-black text-slate-500">{run.skipped}</td>
                      <td className="py-3 px-3 text-right">
                        <span className={`font-black ${run.errored > 0 ? 'text-rose-600' : 'text-slate-400'}`}>
                          {run.errored}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right text-slate-500 font-bold whitespace-nowrap">
                        {run.durationMs != null
                          ? run.durationMs < 1000
                            ? `${run.durationMs}ms`
                            : `${(run.durationMs / 1000).toFixed(1)}s`
                          : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Error messages detail */}
        {runs.some((r) => {
          const errs = Array.isArray(r.errorMessages) ? r.errorMessages : [];
          return errs.length > 0;
        }) && (
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 font-display flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
              Recent Errors
            </h3>
            <div className="space-y-2">
              {runs
                .filter((r) => {
                  const errs = Array.isArray(r.errorMessages) ? r.errorMessages : [];
                  return errs.length > 0;
                })
                .slice(0, 5)
                .map((run) => {
                  const errors = Array.isArray(run.errorMessages) ? run.errorMessages : [];
                  return (
                    <div key={run.id} className="p-4 rounded-2xl bg-rose-50 border border-rose-200 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-black text-[10px] uppercase">
                          {run.source}
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium">
                          {new Date(run.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <ul className="text-xs text-rose-700 space-y-0.5 font-medium pl-4 list-disc">
                        {errors.map((msg, i) => (
                          <li key={i}>{msg}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
