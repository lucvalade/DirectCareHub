'use client';

import React from 'react';
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle2, Shield } from 'lucide-react';

export default function AuditorBurnRateTrackingPage() {
  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-[#155dfc] border-2 border-black/20 shadow-2xl space-y-6 text-black max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/20 pb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 border border-black/30 text-black text-xs font-black uppercase tracking-wider mb-2">
            <BarChart3 className="w-3.5 h-3.5 text-black" /> CILT Allocation Burn-Rate Console
          </div>
          <h2 className="text-2xl font-black text-black">Q3 Direct Funding Allocation Variance</h2>
          <p className="text-xs text-black/80 font-bold">Auditor oversight for monthly CILT/CSIL grant expenditures vs. authorized caregiver hours.</p>
        </div>

        <div className="p-3 rounded-2xl bg-white/20 border border-black/20 text-right text-black">
          <span className="text-[10px] uppercase text-black/70 font-mono font-bold block">CILT Client ID</span>
          <span className="text-sm font-black font-mono text-black">DF-ON-2026-901</span>
          <span className="text-[10px] text-black block font-extrabold">✓ Audit Clearance Valid</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white/30 border border-black/20 space-y-1 text-black">
          <span className="text-[10px] text-black/70 uppercase font-mono font-bold block">Monthly Approved Grant</span>
          <span className="text-2xl font-black font-mono text-black">$4,230.00</span>
          <span className="text-[10px] text-black/80 font-bold block">180.0 Allocated Hours</span>
        </div>

        <div className="p-4 rounded-2xl bg-white/30 border border-black/20 space-y-1 text-black">
          <span className="text-[10px] text-black/70 uppercase font-mono font-bold block">Wages & Admin Consumed</span>
          <span className="text-2xl font-black font-mono text-black">$2,220.75</span>
          <span className="text-[10px] text-black/80 font-bold block">94.5 Hours Claimed</span>
        </div>

        <div className="p-4 rounded-2xl bg-white/30 border border-black/20 space-y-1 text-black">
          <span className="text-[10px] text-black/70 uppercase font-mono font-bold block">Unspent Allocation</span>
          <span className="text-2xl font-black font-mono text-black">$2,009.25</span>
          <span className="text-[10px] text-black/80 font-bold block">85.5 Hours Surplus</span>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-white/40 border border-black/20 text-black text-xs font-bold flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-black shrink-0" />
          <span>Burn rate is on schedule (52.5% consumed at day 15 of 30). Zero deficit risk.</span>
        </div>
        <span className="font-mono font-black">Category 3 Admin Approved</span>
      </div>
    </div>
  );
}
