"use client";

import React, { useState } from "react";
import Link from "next/link";
import NavigationHeader from "@/components/NavigationHeader";
import { 
  FileQuestion, 
  HelpCircle, 
  Search, 
  ChevronDown, 
  ChevronRight, 
  ArrowRight, 
  Sparkles, 
  MapPin, 
  Clock, 
  Banknote, 
  Users, 
  ShieldCheck, 
  Send
} from "lucide-react";

interface FAQItem {
  id: string;
  category: "cilt" | "payroll" | "geofence" | "emergency" | "pwa";
  categoryLabel: string;
  question: string;
  answer: string;
  badge?: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    category: "cilt",
    categoryLabel: "CILT & Direct Funding Rules",
    question: "What is DirectCare Hub (SelfCareHub) and who is it designed for?",
    answer: "DirectCare Hub (installed as SelfCareHub) is an automated operational and compliance platform designed for individuals with disabilities managing their own attendant care under Canadian consumer-directed care programs (such as Ontario CILT and BC CSIL). It handles shift scheduling, GPS geofence check-ins, CPA 005 direct deposit generation, and CRA tax reporting.",
    badge: "Core Program"
  },
  {
    id: "faq-2",
    category: "geofence",
    categoryLabel: "GPS Geofence & Check-In",
    question: "What is a Geofence and how does the 50-meter GPS perimeter work?",
    answer: "A geofence is a virtual 50-meter GPS boundary set around your care residence coordinates. When a PSW attempts to clock in or out for a shift, the browser checks their location. If they are within 50 meters, the clock-in is verified instantly; if outside, it flags a location warning for audit compliance.",
    badge: "50m GPS Rule"
  },
  {
    id: "faq-3",
    category: "payroll",
    categoryLabel: "Payroll & CPA 005 Direct Deposit",
    question: "How does CPA 005 direct deposit batch generation work?",
    answer: "The platform formats calculated net payroll into a Payments Canada standardized 1464-byte EFT file using your 10-digit Originator ID. You upload this file directly into your RBC, TD, Scotiabank, CIBC, or BMO business banking portal to pay all PSWs simultaneously.",
    badge: "Payments Canada"
  },
  {
    id: "faq-4",
    category: "payroll",
    categoryLabel: "Payroll & CPA 005 Direct Deposit",
    question: "How are provincial overtime rules (AB 8/44 & BC Tiered Overtime) calculated?",
    answer: "DirectCare Hub automatically calculates overtime according to provincial standards. In Alberta, hours over 8 per day or 44 per week trigger 1.5x pay. In British Columbia, hours over 8 trigger 1.5x pay and hours over 12 trigger 2.0x double-time pay.",
    badge: "Automated Rules"
  },
  {
    id: "faq-5",
    category: "emergency",
    categoryLabel: "Emergency SOS Relief",
    question: "How does the Emergency SOS Relief broadcast handle off-duty attendants?",
    answer: "When an employer triggers an Emergency SOS Relief alert, automated SMS broadcasts are sent immediately to all off-duty PSWs. To prevent race conditions, the first attendant to click 'Accept Shift' locks the shift atomically via Firestore transactions, and the employer receives a Web Audio chime alert.",
    badge: "Atomic Lock"
  },
  {
    id: "faq-6",
    category: "pwa",
    categoryLabel: "PWA Offline Mode",
    question: "Can PSWs clock in if they lose Wi-Fi or cell reception in a basement residence?",
    answer: "Yes! DirectCare Hub utilizes local IndexedDB buffers. PSWs can clock in, check off itemized ADL runbook tasks, and record voice handovers completely offline. Once their device re-establishes internet connectivity, all queued logs automatically sync to the cloud.",
    badge: "Offline Sync"
  },
  {
    id: "faq-7",
    category: "payroll",
    categoryLabel: "Tax & Year-End Compliance",
    question: "Does the system generate CRA T4 XML and Service Canada ROE Web v2.0 files?",
    answer: "Yes. Year-end tools auto-populate CRA T4 slips (Box 14 employment income, CPP, EI) for Internet File Transfer (IFT) and generate Service Canada ROE Web v2.0 XML files whenever an attendant leaves employment.",
    badge: "CRA & Service Canada"
  }
];

export default function FAQPage() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string>("all");
  const [openIds, setOpenIds] = useState<string[]>(["faq-1", "faq-2"]);

  const toggleAccordion = (id: string) => {
    setOpenIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    if (activeCat !== "all" && item.category !== activeCat) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <NavigationHeader />

      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white pt-10 pb-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 shadow-xl">
        <div className="max-w-4xl mx-auto space-y-6 text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold mx-auto">
            <FileQuestion className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
            <span>DirectCare Hub FAQ & Knowledge Center</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
            Quick, reliable answers regarding CILT funding rules, 50-meter GPS geofences, CPA 005 direct deposit banking, and emergency shift coverage.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto pt-2">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g., 'Geofence', 'CPA 005', 'Overtime')..."
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white/10 border border-cyan-500/40 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:bg-slate-900/90 transition font-medium"
            />
          </div>

        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
        
        {/* Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap text-xs font-bold">
          {[
            { id: "all", label: "All Questions" },
            { id: "cilt", label: "CILT & Direct Funding" },
            { id: "geofence", label: "Geofence & GPS" },
            { id: "payroll", label: "Payroll & CPA 005" },
            { id: "emergency", label: "Emergency SOS" },
            { id: "pwa", label: "Offline & PWA" },
          ].map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCat(c.id)}
              className={`px-4 py-2 rounded-xl transition cursor-pointer ${
                activeCat === c.id
                  ? "bg-[#155dfc] text-white font-extrabold shadow-md"
                  : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openIds.includes(faq.id);
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition"
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full p-5 text-left flex items-start justify-between gap-4 hover:bg-slate-50/80 transition cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-200">
                          {faq.categoryLabel}
                        </span>
                        {faq.badge && (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-200">
                            {faq.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-black text-slate-900 pt-1">
                        {faq.question}
                      </h3>
                    </div>
                    <div className="p-1.5 rounded-lg bg-slate-100 text-slate-600 shrink-0 mt-1">
                      <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 font-medium leading-relaxed border-t border-slate-100 pt-4 bg-slate-50/40">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
              <FileQuestion className="w-10 h-10 text-slate-400 mx-auto" />
              <p className="font-bold text-slate-800">No questions found matching &quot;{query}&quot;</p>
              <button
                onClick={() => { setQuery(""); setActiveCat("all"); }}
                className="text-xs text-[#155dfc] font-black underline cursor-pointer"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>

        {/* Contact Support Card */}
        <div className="p-6 bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-3xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 border border-blue-700">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-black text-white">Still have questions?</h4>
            <p className="text-xs text-slate-300 font-medium">
              Need direct care program guidance or assistance with provincial funding accounts?
            </p>
          </div>
          <Link
            href="/docs?contact=true"
            className="px-5 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black text-xs transition shadow-md flex items-center gap-2 whitespace-nowrap cursor-pointer shrink-0"
          >
            <span>Contact Admin</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </main>
    </div>
  );
}
