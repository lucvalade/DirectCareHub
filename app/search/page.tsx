"use client";

import React, { useState } from "react";
import NavigationHeader from "@/components/NavigationHeader";
import PredictiveSearch from "@/components/search/PredictiveSearch";
import { 
  ShieldCheck, 
  Users, 
  Clock, 
  Building2, 
  FileSpreadsheet, 
  MapPin
} from "lucide-react";

// Types for Care Employers / Clients (Auditor Search)
interface ClientRecord {
  id: string;
  clientId: string;
  clientName: string;
  province: "ON" | "BC" | "AB";
  program: string;
  primaryContactEmail: string;
  phone: string;
  activeAttendantsCount: number;
  monthlyFundingBudget: string;
  status: "Compliant" | "Audit Required" | "Pending Remittance";
}

const MOCK_CLIENTS: ClientRecord[] = [
  {
    id: "c-1",
    clientId: "CILT-ON-9482",
    clientName: "Luc Valade",
    province: "ON",
    program: "Ontario CILT Direct Funding",
    primaryContactEmail: "luc.valade@gmail.com",
    phone: "(613) 555-0192",
    activeAttendantsCount: 4,
    monthlyFundingBudget: "$6,450.00 / mo",
    status: "Compliant"
  },
  {
    id: "c-2",
    clientId: "CSIL-BC-1102",
    clientName: "Eleanor Vance",
    province: "BC",
    program: "BC CSIL Choice in Supports",
    primaryContactEmail: "e.vance@bc-care.ca",
    phone: "(604) 555-8821",
    activeAttendantsCount: 3,
    monthlyFundingBudget: "$5,800.00 / mo",
    status: "Compliant"
  },
  {
    id: "c-3",
    clientId: "SMC-AB-3049",
    clientName: "Robert Sterling",
    province: "AB",
    program: "Alberta SMC Self-Managed Care",
    primaryContactEmail: "r.sterling@alberta-smc.org",
    phone: "(403) 555-4311",
    activeAttendantsCount: 5,
    monthlyFundingBudget: "$7,200.00 / mo",
    status: "Audit Required"
  },
  {
    id: "c-4",
    clientId: "CILT-ON-5510",
    clientName: "Marianne Dubois",
    province: "ON",
    program: "Ontario CILT Direct Funding",
    primaryContactEmail: "marianne.d@dubois-care.com",
    phone: "(416) 555-9032",
    activeAttendantsCount: 2,
    monthlyFundingBudget: "$4,900.00 / mo",
    status: "Pending Remittance"
  },
  {
    id: "c-5",
    clientId: "CSIL-BC-8831",
    clientName: "David O'Connor",
    province: "BC",
    program: "BC CSIL Choice in Supports",
    primaryContactEmail: "doconnor@pacific-care.ca",
    phone: "(250) 555-1289",
    activeAttendantsCount: 4,
    monthlyFundingBudget: "$6,100.00 / mo",
    status: "Compliant"
  }
];

// Types for Past Shift Records (Self-Manager Search)
interface ShiftRecord {
  id: string;
  shiftId: string;
  attendantName: string;
  date: string;
  type: string;
  hours: number;
  hourlyRate: string;
  totalPay: string;
  geofenceStatus: "Verified 50m" | "Manual Override";
  notes: string;
}

const MOCK_SHIFTS: ShiftRecord[] = [
  {
    id: "s-101",
    shiftId: "SH-2026-081",
    attendantName: "Sarah Jenkins",
    date: "2026-09-24",
    type: "Morning ADL & Hoyer Ceiling Lift Transfer",
    hours: 4.0,
    hourlyRate: "$24.50",
    totalPay: "$98.00",
    geofenceStatus: "Verified 50m",
    notes: "Full morning transfer completed smoothly. Bedside wash and breakfast prep included."
  },
  {
    id: "s-102",
    shiftId: "SH-2026-079",
    attendantName: "Marcus Vance",
    date: "2026-09-22",
    type: "Evening Bedside Washup & Hygiene",
    hours: 3.5,
    hourlyRate: "$22.00",
    totalPay: "$77.00",
    geofenceStatus: "Verified 50m",
    notes: "Bedside routine, pressure point inspection, nightwear change."
  },
  {
    id: "s-103",
    shiftId: "SH-2026-075",
    attendantName: "Elena Rostova",
    date: "2026-09-20",
    type: "Overnight Respite Shift",
    hours: 8.0,
    hourlyRate: "$23.00",
    totalPay: "$184.00",
    geofenceStatus: "Verified 50m",
    notes: "Overnight monitoring. Audio handover recording uploaded to Vault."
  },
  {
    id: "s-104",
    shiftId: "SH-2026-071",
    attendantName: "David Chen",
    date: "2026-09-18",
    type: "Emergency SOS Relief Coverage",
    hours: 4.5,
    hourlyRate: "$21.50",
    totalPay: "$96.75",
    geofenceStatus: "Verified 50m",
    notes: "Emergency SOS broadcast claimed via SMS webhook. Atomic shift lock succeeded."
  }
];

export default function PredictiveSearchPage() {
  const [selectedClient, setSelectedClient] = useState<ClientRecord | null>(null);
  const [selectedShift, setSelectedShift] = useState<ShiftRecord | null>(null);
  const [activeSearchTab, setActiveSearchTab] = useState<"auditor" | "self-manager">("auditor");

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans">
      <NavigationHeader />

      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        {/* Page Header */}
        <div className="space-y-3 bg-gradient-to-r from-slate-900 via-blue-950/60 to-slate-900 p-6 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            DirectCare Hub Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Predictive Type-Ahead Search
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            Real-time debounced type-ahead engine with fuzzy string matching, exact substring highlighting, and keyboard navigation. Optimized for Provincial Program Auditors and Self-Managers.
          </p>

          {/* Mode Selector Tabs */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
            <button
              onClick={() => setActiveSearchTab("auditor")}
              className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition cursor-pointer ${
                activeSearchTab === "auditor"
                  ? "bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                  : "bg-black/40 text-slate-300 hover:text-white border border-white/10"
              }`}
            >
              <Building2 className="w-4 h-4" />
              Auditor View: Care Employers (Clients)
            </button>

            <button
              onClick={() => setActiveSearchTab("self-manager")}
              className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-2 transition cursor-pointer ${
                activeSearchTab === "self-manager"
                  ? "bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                  : "bg-black/40 text-slate-300 hover:text-white border border-white/10"
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              Self-Manager View: Past Shift Records
            </button>
          </div>
        </div>

        {/* Section 1: Auditor Search */}
        {activeSearchTab === "auditor" && (
          <div className="space-y-6">
            <div className="bg-[#020617]/80 backdrop-blur-2xl border border-white/10 p-6 rounded-2xl space-y-4 shadow-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Users className="w-5 h-5 text-cyan-400" />
                    Auditor Console: Search Care Employer Profiles
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Search by Client Name, ID (e.g. &quot;CILT-ON-9482&quot;), Province (&quot;ON&quot;, &quot;BC&quot;, &quot;AB&quot;), or Email.
                  </p>
                </div>
              </div>

              {/* Predictive Search Component Instance */}
              <div className="max-w-xl">
                <PredictiveSearch<ClientRecord>
                  data={MOCK_CLIENTS}
                  searchKeys={["clientName", "clientId", "province", "program", "primaryContactEmail"]}
                  placeholder="Type 'valade', 'cilt', 'ontario', or 'CILT-ON-9482'..."
                  labelKey="clientName"
                  subtitleKey="program"
                  categoryKey="province"
                  onSelect={(client) => setSelectedClient(client)}
                />
              </div>

              {/* Selected Result Card */}
              {selectedClient ? (
                <div className="mt-6 p-5 rounded-xl bg-slate-900/90 border border-cyan-500/40 space-y-4 animate-in fade-in duration-300">
                  <div className="flex items-start justify-between border-b border-white/10 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-black text-white">{selectedClient.clientName}</span>
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                          {selectedClient.clientId}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{selectedClient.program}</p>
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                      selectedClient.status === "Compliant"
                        ? "bg-emerald-950/80 text-emerald-300 border-emerald-500/30"
                        : "bg-amber-950/80 text-amber-300 border-amber-500/30"
                    }`}>
                      {selectedClient.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-slate-500 block">Primary Email</span>
                      <span className="text-slate-200 font-semibold">{selectedClient.primaryContactEmail}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Active Attendants</span>
                      <span className="text-slate-200 font-semibold">{selectedClient.activeAttendantsCount} PSWs</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Monthly Funding</span>
                      <span className="text-cyan-400 font-bold">{selectedClient.monthlyFundingBudget}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl border border-dashed border-white/10 text-xs text-slate-500 text-center">
                  Select a Care Employer from the search suggestions above to view full auditor details.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Section 2: Self-Manager Shift Records Search */}
        {activeSearchTab === "self-manager" && (
          <div className="space-y-6">
            <div className="bg-[#020617]/80 backdrop-blur-2xl border border-white/10 p-6 rounded-2xl space-y-4 shadow-2xl">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  Self-Manager Console: Search Past Shift Audit Records
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Search by Attendant Name, Shift ID (e.g. &quot;SH-2026-081&quot;), ADL Protocol, or Date.
                </p>
              </div>

              {/* Predictive Search Component Instance for Past Shifts */}
              <div className="max-w-xl">
                <PredictiveSearch<ShiftRecord>
                  data={MOCK_SHIFTS}
                  searchKeys={["shiftId", "attendantName", "date", "type", "notes"]}
                  placeholder="Type 'jenkins', 'hoyer', 'SH-2026-081', or 'overnight'..."
                  labelKey="attendantName"
                  subtitleKey="type"
                  categoryKey="date"
                  onSelect={(shift) => setSelectedShift(shift)}
                />
              </div>

              {/* Selected Result Card */}
              {selectedShift ? (
                <div className="mt-6 p-5 rounded-xl bg-slate-900/90 border border-cyan-500/40 space-y-4 animate-in fade-in duration-300">
                  <div className="flex items-start justify-between border-b border-white/10 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-black text-white">{selectedShift.attendantName}</span>
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                          {selectedShift.shiftId}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{selectedShift.type}</p>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-950/80 text-blue-300 border border-blue-500/30 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-cyan-400" />
                      {selectedShift.geofenceStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
                    <div>
                      <span className="text-slate-500 block">Date</span>
                      <span className="text-slate-200 font-semibold">{selectedShift.date}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Hours</span>
                      <span className="text-slate-200 font-semibold">{selectedShift.hours} Hours</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Rate</span>
                      <span className="text-slate-200 font-semibold">{selectedShift.hourlyRate}/hr</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Total Shift Pay</span>
                      <span className="text-cyan-400 font-bold">{selectedShift.totalPay}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/5 text-xs">
                    <span className="text-slate-500 block font-semibold mb-1">Shift Execution Notes:</span>
                    <p className="text-slate-300 italic bg-black/40 p-3 rounded-lg border border-white/5">
                      &quot;{selectedShift.notes}&quot;
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl border border-dashed border-white/10 text-xs text-slate-500 text-center">
                  Select a past shift record from the search suggestions above to view shift audit details.
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
