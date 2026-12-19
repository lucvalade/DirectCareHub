"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { 
  Search, 
  X, 
  BookOpen, 
  Users, 
  ClipboardList, 
  Calendar as CalendarIcon, 
  Banknote, 
  FolderLock, 
  Sparkles, 
  HelpCircle, 
  ChevronRight, 
  ArrowRight,
  ShieldAlert,
  Clock,
  FileText,
  MapPin,
  CheckCircle2,
  Tag
} from "lucide-react";

export interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: "help" | "psw" | "protocols" | "shifts" | "payroll" | "vault" | "tools";
  categoryLabel: string;
  href: string;
  keywords: string[];
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const GLOBAL_SEARCH_DATA: SearchItem[] = [
  // --- HELP & FAQ ARTICLES ---
  {
    id: "help-1",
    title: "Getting Started & PWA Installation (\"SelfCareHub\")",
    subtitle: "Help & Knowledge Base",
    description: "Install SelfCareHub desktop PWA app on Windows/macOS for one-tap offline shift check-in and desktop shortcuts.",
    category: "help",
    categoryLabel: "Help & FAQ",
    href: "/docs#article-1-1",
    keywords: ["pwa", "install", "desktop", "selfcarehub", "mobile", "offline", "shortcut", "app"],
    badge: "PWA Guide",
    icon: BookOpen
  },
  {
    id: "help-2",
    title: "Setting Up the Residence Geofence (50m Radius)",
    subtitle: "Help & Knowledge Base",
    description: "Establish a 50-meter GPS check-in perimeter around your residence to verify PSW physical presence.",
    category: "help",
    categoryLabel: "Help & FAQ",
    href: "/docs#article-1-2",
    keywords: ["geofence", "gps", "50m", "perimeter", "residence", "coordinates", "radius", "checkin"],
    badge: "GPS Rule",
    icon: MapPin
  },
  {
    id: "help-3",
    title: "Building Itemized ADL Care Runbooks",
    subtitle: "Help & Knowledge Base",
    description: "Create morning/evening routine checklists, Hoyer mechanical ceiling lift safety sign-offs, and hygiene protocols.",
    category: "help",
    categoryLabel: "Help & FAQ",
    href: "/docs#article-1-3",
    keywords: ["runbook", "adl", "checklist", "hoyer lift", "ceiling lift", "transfer", "protocol", "care"],
    badge: "ADL Protocol",
    icon: ClipboardList
  },
  {
    id: "help-4",
    title: "Configuring Direct Deposit & CPA 005 Originator ID",
    subtitle: "Help & Knowledge Base",
    description: "Input 10-digit financial institution Originator ID for Payments Canada CPA 005 direct deposit EFT files.",
    category: "help",
    categoryLabel: "Help & FAQ",
    href: "/docs#article-1-4",
    keywords: ["cpa 005", "originator id", "direct deposit", "eft", "rbc", "td", "scotiabank", "payroll"],
    badge: "EFT Standard",
    icon: Banknote
  },
  {
    id: "help-5",
    title: "Enabling Location Permissions for PSW Geofence",
    subtitle: "Help & Knowledge Base",
    description: "How PSWs enable browser GPS location access for 50-meter residence check-in verification.",
    category: "help",
    categoryLabel: "Help & FAQ",
    href: "/docs#article-2-1",
    keywords: ["location", "permissions", "gps", "psw", "clock-in", "geofence", "mobile"],
    badge: "PSW Guide",
    icon: MapPin
  },
  {
    id: "help-6",
    title: "Offline Clock-In & The Local Storage Buffer",
    subtitle: "Help & Knowledge Base",
    description: "Clock in, complete ADL runbook checklists, and record voice handovers even in basement residences with zero cell reception.",
    category: "help",
    categoryLabel: "Help & FAQ",
    href: "/docs#article-2-2",
    keywords: ["offline", "clock-in", "indexeddb", "buffer", "sync", "basement", "no service"],
    badge: "Offline Mode",
    icon: Clock
  },
  {
    id: "help-7",
    title: "TD1 Tax Credit Setup & Basic Personal Amount",
    subtitle: "Help & Knowledge Base",
    description: "Claim Basic Personal Amount ($15,705.00) and configure provincial tax withholding parameters for PSW payroll.",
    category: "help",
    categoryLabel: "Help & FAQ",
    href: "/docs#article-2-3",
    keywords: ["td1", "tax", "bpa", "basic personal amount", "cra", "withholding", "banking"],
    badge: "Tax Setup",
    icon: FileText
  },
  {
    id: "help-8",
    title: "FAQ: How does CILT / CSIL Overtime Calculation work?",
    subtitle: "Frequently Asked Questions",
    description: "Calculates AB 8/44 rule and BC tiered overtime (1.5x after 8h, 2.0x after 12h) automatically in timesheet logs.",
    category: "help",
    categoryLabel: "Help & FAQ",
    href: "/docs#faq",
    keywords: ["faq", "overtime", "cilt", "csil", "calculation", "1.5x", "2x", "8/44"],
    badge: "FAQ",
    icon: HelpCircle
  },
  {
    id: "help-9",
    title: "FAQ: What happens during an Emergency SOS Relief Broadcast?",
    subtitle: "Frequently Asked Questions",
    description: "Alerts off-duty attendant roster via SMS and locks shift to the first responder using atomic transactions.",
    category: "help",
    categoryLabel: "Help & FAQ",
    href: "/docs#faq",
    keywords: ["faq", "emergency", "sos", "broadcast", "relief", "race condition", "transaction"],
    badge: "FAQ",
    icon: ShieldAlert
  },

  // --- PSW TEAM & ROSTER ---
  {
    id: "psw-1",
    title: "Sarah Jenkins — Senior PSW",
    subtitle: "PSW Roster & Credentials",
    description: "Lead Attendant | $24.50/hr | Hoyer Ceiling Lift Certified | First Aid & CPR Level C | Full Time",
    category: "psw",
    categoryLabel: "PSW Team",
    href: "/attendants",
    keywords: ["sarah", "jenkins", "psw", "attendant", "ceiling lift", "hoyer", "lead", "full time"],
    badge: "$24.50/hr",
    icon: Users
  },
  {
    id: "psw-2",
    title: "Marcus Vance — PSW Attendant",
    subtitle: "PSW Roster & Credentials",
    description: "Morning & Weekend Care Specialist | $22.00/hr | Mechanical Transfer Signed-Off | Part Time",
    category: "psw",
    categoryLabel: "PSW Team",
    href: "/attendants",
    keywords: ["marcus", "vance", "psw", "attendant", "mechanical transfer", "part time", "morning"],
    badge: "$22.00/hr",
    icon: Users
  },
  {
    id: "psw-3",
    title: "Elena Rostova — Night Shift Specialist",
    subtitle: "PSW Roster & Credentials",
    description: "Overnight Respite Attendant | $23.00/hr | Medication Administration Certified | Night Shift",
    category: "psw",
    categoryLabel: "PSW Team",
    href: "/attendants",
    keywords: ["elena", "rostova", "night", "respite", "medication", "psw", "attendant"],
    badge: "$23.00/hr",
    icon: Users
  },
  {
    id: "psw-4",
    title: "David Chen — Relief Attendant",
    subtitle: "PSW Roster & Credentials",
    description: "Casual Emergency SOS Relief Attendant | $21.50/hr | Available for Urgent SMS Broadcast Coverage",
    category: "psw",
    categoryLabel: "PSW Team",
    href: "/attendants",
    keywords: ["david", "chen", "relief", "emergency", "sos", "casual", "psw"],
    badge: "Emergency On-Call",
    icon: Users
  },

  // --- CARE PROTOCOLS & ADL ---
  {
    id: "proto-1",
    title: "Morning Ceiling Lift & Transfer Protocol",
    subtitle: "Care Protocols & ADL Runbooks",
    description: "Step-by-step mechanical ceiling track transfer from bed to shower commode chair with dual sling verification.",
    category: "protocols",
    categoryLabel: "Care Protocols",
    href: "/protocols/dashboard",
    keywords: ["morning", "ceiling lift", "transfer", "commode", "sling", "adl", "protocol"],
    badge: "High Risk ADL",
    icon: ClipboardList
  },
  {
    id: "proto-2",
    title: "Meal Preparation & Dysphagia Feeding Runbook",
    subtitle: "Care Protocols & ADL Runbooks",
    description: "Textured soft diet preparation, liquid thickener ratio guidelines, and 45-degree seated posture instructions.",
    category: "protocols",
    categoryLabel: "Care Protocols",
    href: "/protocols/dashboard",
    keywords: ["meal", "prep", "dysphagia", "feeding", "thickener", "nutrition", "adl"],
    badge: "Daily Routine",
    icon: ClipboardList
  },
  {
    id: "proto-3",
    title: "Evening Hygiene & Bedside Transfer Checklist",
    subtitle: "Care Protocols & ADL Runbooks",
    description: "Bedside washup routine, skin integrity pressure check, nightwear change, and transfer to electric hospital bed.",
    category: "protocols",
    categoryLabel: "Care Protocols",
    href: "/protocols/dashboard",
    keywords: ["evening", "hygiene", "bedside", "transfer", "hospital bed", "pressure check"],
    badge: "Evening ADL",
    icon: ClipboardList
  },

  // --- SHIFTS & CALENDAR ---
  {
    id: "shift-1",
    title: "Morning Care Shift (07:00 AM - 11:00 AM)",
    subtitle: "Shared Care Calendar",
    description: "4.0 hours scheduled with Sarah Jenkins | Morning lift transfer, bowel care, breakfast prep.",
    category: "shifts",
    categoryLabel: "Shifts & Calendar",
    href: "/calendar",
    keywords: ["morning", "shift", "calendar", "sarah jenkins", "07:00", "schedule"],
    badge: "4.0 Hours",
    icon: CalendarIcon
  },
  {
    id: "shift-2",
    title: "Evening Care Shift (05:00 PM - 09:00 PM)",
    subtitle: "Shared Care Calendar",
    description: "4.0 hours scheduled with Marcus Vance | Dinner prep, evening transfer, bedtime routine.",
    category: "shifts",
    categoryLabel: "Shifts & Calendar",
    href: "/calendar",
    keywords: ["evening", "shift", "calendar", "marcus vance", "17:00", "schedule"],
    badge: "4.0 Hours",
    icon: CalendarIcon
  },
  {
    id: "shift-3",
    title: "Overnight Respite Shift (10:00 PM - 06:00 AM)",
    subtitle: "Shared Care Calendar",
    description: "8.0 hours scheduled with Elena Rostova | Overnight positioning, emergency call button monitoring.",
    category: "shifts",
    categoryLabel: "Shifts & Calendar",
    href: "/calendar",
    keywords: ["overnight", "respite", "elena rostova", "22:00", "06:00", "shift"],
    badge: "8.0 Hours",
    icon: CalendarIcon
  },

  // --- PAYROLL & TIMESHEETS ---
  {
    id: "pay-1",
    title: "CPA 005 Direct Deposit EFT Batch Export",
    subtitle: "Time & Payroll Engine",
    description: "Generate standardized 1464-byte direct deposit file for RBC, TD, Scotiabank, BMO, and CIBC EFT processing.",
    category: "payroll",
    categoryLabel: "Payroll & Timesheets",
    href: "/payroll/stubs",
    keywords: ["cpa 005", "eft", "direct deposit", "batch", "payroll", "banking", "1464-byte"],
    badge: "Payments Canada",
    icon: Banknote
  },
  {
    id: "pay-2",
    title: "CRA Monthly PD7A Remittance Statement",
    subtitle: "Time & Payroll Engine",
    description: "View calculated CPP, EI, and federal/provincial income tax withholding for monthly CRA submission.",
    category: "payroll",
    categoryLabel: "Payroll & Timesheets",
    href: "/payroll/remittance",
    keywords: ["cra", "pd7a", "remittance", "cpp", "ei", "tax withholding", "government"],
    badge: "CRA Form",
    icon: Banknote
  },
  {
    id: "pay-3",
    title: "Service Canada ROE Web v2.0 XML Generator",
    subtitle: "Time & Payroll Engine",
    description: "Export Record of Employment XML compliant with Service Canada ROE Web v2.0 bulk upload specifications.",
    category: "payroll",
    categoryLabel: "Payroll & Timesheets",
    href: "/payroll/yearend",
    keywords: ["roe", "service canada", "record of employment", "xml", "t4", "year end"],
    badge: "ROE Web v2.0",
    icon: Banknote
  },
  {
    id: "pay-4",
    title: "Timesheet Verification & GPS Geofence Auditing",
    subtitle: "Time & Payroll Engine",
    description: "Review 50m GPS verified clock-in timestamps, total hours, and overtime calculations.",
    category: "payroll",
    categoryLabel: "Payroll & Timesheets",
    href: "/timesheets",
    keywords: ["timesheet", "verification", "gps", "geofence", "clock in", "audit"],
    badge: "50m Verified",
    icon: Clock
  },

  // --- VAULT DOCUMENTS ---
  {
    id: "vault-1",
    title: "WSIB / WorkSafe Mechanical Lift Training Sign-Offs",
    subtitle: "Liability & Document Vault",
    description: "Signed mechanical lift training competency records and equipment sign-off forms for attendant compliance.",
    category: "vault",
    categoryLabel: "Vault Documents",
    href: "/vault",
    keywords: ["wsib", "worksafe", "lift training", "sign off", "vault", "compliance", "liability"],
    badge: "Encrypted Log",
    icon: FolderLock
  },
  {
    id: "vault-2",
    title: "Direct Funding Program Agreement (CILT / CSIL)",
    subtitle: "Liability & Document Vault",
    description: "Master agreement, grant allocation terms, and provincial funding agency contract documentation.",
    category: "vault",
    categoryLabel: "Vault Documents",
    href: "/vault",
    keywords: ["cilt", "csil", "agreement", "contract", "grant", "provincial", "vault"],
    badge: "Master Contract",
    icon: FolderLock
  },

  // --- SYSTEM TOOLS & SETUP ---
  {
    id: "tool-1",
    title: "Residence Geofence & GPS Coordinates Configurator",
    subtitle: "System Setup & Tools",
    description: "Set household latitude and longitude to enforce 50-meter GPS check-in radius for attendant shifts.",
    category: "tools",
    categoryLabel: "Setup & Tools",
    href: "/profile",
    keywords: ["geofence", "coordinates", "latitude", "longitude", "profile", "setup"],
    badge: "Household Setup",
    icon: MapPin
  },
  {
    id: "tool-2",
    title: "10-Digit CPA 005 Originator ID Setup",
    subtitle: "System Setup & Tools",
    description: "Input bank Originator ID number required to format CPA 005 direct deposit banking files.",
    category: "tools",
    categoryLabel: "Setup & Tools",
    href: "/profile",
    keywords: ["originator id", "cpa 005", "bank", "profile", "banking setup"],
    badge: "Bank Config",
    icon: Banknote
  },
  {
    id: "tool-3",
    title: "Multi-Client Bookkeeper & Auditor Console",
    subtitle: "System Setup & Tools",
    description: "Switch between multiple Direct Funding employers to review timesheets, expenses, and burn-rates.",
    category: "tools",
    categoryLabel: "Setup & Tools",
    href: "/master-suite",
    keywords: ["auditor", "bookkeeper", "console", "multi-client", "agency", "master suite"],
    badge: "Auditor Console",
    icon: Sparkles
  },
  {
    id: "tool-4",
    title: "Interactive Setup Wizard & Onboarding Checklist",
    subtitle: "System Setup & Tools",
    description: "Step-by-step onboarding wizard covering geofence setup, TD1 forms, runbooks, and CPA 005 config.",
    category: "tools",
    categoryLabel: "Setup & Tools",
    href: "/onboarding",
    keywords: ["onboarding", "setup wizard", "checklist", "getting started"],
    badge: "Wizard",
    icon: Sparkles
  }
];

const PREDICTIVE_PILLS = [
  { label: "Geofence 📍", query: "Geofence" },
  { label: "CPA 005 Direct Deposit 💳", query: "CPA 005" },
  { label: "TD1 Tax Form 📄", query: "TD1" },
  { label: "Sarah Jenkins 👤", query: "Sarah Jenkins" },
  { label: "Ceiling Lift Protocol 📋", query: "Ceiling Lift" },
  { label: "PD7A CRA Remittance 🏛️", query: "PD7A" },
  { label: "Offline Clock-In ⚡", query: "Offline" },
  { label: "WSIB Lift Safety 🛡️", query: "WSIB" }
];

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  // Close on Escape key or Cmd+K shortcut toggle
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open trigger handled outside or via prop
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOBAL_SEARCH_DATA.filter((item) => {
      // Category filter
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      if (!q) return true;

      const titleMatch = item.title.toLowerCase().includes(q);
      const subMatch = item.subtitle.toLowerCase().includes(q);
      const descMatch = item.description.toLowerCase().includes(q);
      const keyMatch = item.keywords.some((k) => k.toLowerCase().includes(q));
      const badgeMatch = item.badge?.toLowerCase().includes(q);

      return titleMatch || subMatch || descMatch || keyMatch || badgeMatch;
    });
  }, [query, activeCategory]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Background click listener */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Search Dialog Box */}
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 flex flex-col max-h-[85vh]">
        
        {/* Top Search Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-200 bg-slate-50/80 flex items-center gap-3">
          <Search className="w-6 h-6 text-[#155dfc] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search all DirectCare Hub data (e.g. 'Geofence', 'CPA 005', 'Sarah Jenkins', 'TD1', 'Ceiling Lift')..."
            className="w-full bg-transparent text-slate-900 font-bold text-base sm:text-lg focus:outline-none placeholder-slate-400"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1.5 rounded-full hover:bg-slate-200 text-slate-500 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-extrabold text-xs transition cursor-pointer shrink-0"
          >
            ESC
          </button>
        </div>

        {/* Predictive Quick-Pills */}
        <div className="px-4 py-3 bg-white border-b border-slate-100 flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
            <Tag className="w-3 h-3 text-blue-600" /> Quick Search:
          </span>
          {PREDICTIVE_PILLS.map((pill) => (
            <button
              key={pill.query}
              onClick={() => {
                setQuery(pill.query);
                setActiveCategory("all");
              }}
              className={`px-2.5 py-1 rounded-full font-bold transition whitespace-nowrap cursor-pointer shrink-0 border ${
                query.toLowerCase() === pill.query.toLowerCase()
                  ? "bg-[#155dfc] text-white border-[#155dfc]"
                  : "bg-slate-100 hover:bg-blue-50 text-slate-700 border-slate-200 hover:border-blue-300"
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        {/* Category Tabs */}
        <div className="px-4 pt-2 pb-1 bg-slate-50 border-b border-slate-200 flex items-center gap-1 overflow-x-auto scrollbar-none text-xs font-bold">
          {[
            { id: "all", label: "All Data" },
            { id: "help", label: "Help & FAQ" },
            { id: "psw", label: "PSW Team" },
            { id: "protocols", label: "Care Protocols" },
            { id: "shifts", label: "Shifts & Calendar" },
            { id: "payroll", label: "Payroll & Timesheets" },
            { id: "vault", label: "Vault Docs" },
            { id: "tools", label: "Setup & Tools" },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl transition whitespace-nowrap cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-[#155dfc] text-white font-extrabold shadow-sm"
                  : "text-slate-600 hover:bg-slate-200/70"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Results List */}
        <div className="p-4 overflow-y-auto space-y-2.5 flex-1 divide-y divide-slate-100">
          {filteredResults.length > 0 ? (
            filteredResults.map((item) => {
              const IconComp = item.icon;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={onClose}
                  className="pt-2.5 first:pt-0 group block p-3.5 rounded-2xl hover:bg-blue-50/80 transition border border-transparent hover:border-blue-200 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-blue-100 text-[#155dfc] group-hover:bg-[#155dfc] group-hover:text-white transition shrink-0 mt-0.5">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-black text-sm text-slate-900 group-hover:text-[#155dfc] transition">
                            {item.title}
                          </span>
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                            {item.categoryLabel}
                          </span>
                          {item.badge && (
                            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-200">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed font-medium">
                          {item.description}
                        </p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center text-slate-400 group-hover:text-[#155dfc] transition shrink-0 pt-2">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="py-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-slate-700">No matching data found for &quot;{query}&quot;</p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try searching for <button onClick={() => setQuery("Geofence")} className="text-blue-600 underline font-bold">Geofence</button>, <button onClick={() => setQuery("CPA 005")} className="text-blue-600 underline font-bold">CPA 005</button>, or <button onClick={() => setQuery("Sarah Jenkins")} className="text-blue-600 underline font-bold">Sarah Jenkins</button>.
              </p>
            </div>
          )}
        </div>

        {/* Footer info bar */}
        <div className="p-3 bg-slate-100 border-t border-slate-200 text-[11px] text-slate-500 font-medium flex items-center justify-between px-5">
          <span>Showing <strong>{filteredResults.length}</strong> searchable records in DirectCare Hub</span>
          <span className="hidden sm:inline">Press <strong>ESC</strong> to dismiss</span>
        </div>

      </div>
    </div>
  );
}
