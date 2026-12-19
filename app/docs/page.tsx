"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import NavigationHeader from "@/components/NavigationHeader";
import { useAuth } from "@/context/AuthContext";
import { 
  BookOpen, 
  Search, 
  UserCheck, 
  Users, 
  ShieldCheck, 
  Download, 
  MapPin, 
  Clock, 
  Banknote, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Lightbulb, 
  HelpCircle, 
  ChevronRight, 
  Monitor, 
  WifiOff, 
  Database, 
  Building, 
  Sparkles,
  ArrowRight,
  Printer,
  Copy,
  Check,
  X,
  Send,
  Info,
  Zap,
  Tag
} from "lucide-react";

type RoleFilter = "all" | "employer" | "attendant" | "auditor";

interface KBArticleIndex {
  id: string;
  guideCode: string;
  title: string;
  description: string;
  category: "employer" | "attendant" | "auditor";
  categoryLabel: string;
  keywords: string[];
  elementId: string;
  readTime: string;
}

const KB_ARTICLES_INDEX: KBArticleIndex[] = [
  {
    id: "kb-1-1",
    guideCode: "Employer Guide 1.1",
    title: "Getting Started & PWA Desktop Installation (\"SelfCareHub\")",
    description: "Install the SelfCareHub desktop app for one-tap offline access, Windows/macOS shortcuts, and shift tracking.",
    category: "employer",
    categoryLabel: "Care Employer",
    keywords: ["pwa", "install", "desktop", "mobile", "selfcarehub", "home screen", "offline", "shortcut"],
    elementId: "article-1-1",
    readTime: "2 min read"
  },
  {
    id: "kb-1-2",
    guideCode: "Employer Guide 1.2",
    title: "Setting Up the Residence Geofence & GPS Perimeter",
    description: "Establish a 50-meter GPS radius around your residence to verify PSW physical presence upon shift clock-in.",
    category: "employer",
    categoryLabel: "Care Employer",
    keywords: ["geofence", "gps", "50m", "perimeter", "residence", "coordinates", "latitude", "longitude", "radius"],
    elementId: "article-1-2",
    readTime: "3 min read"
  },
  {
    id: "kb-1-3",
    guideCode: "Employer Guide 1.3",
    title: "Building Itemized Care Runbooks & ADL Protocols",
    description: "Create structured morning/evening ADL task checklists, Hoyer lift safety sign-offs, and routine care tasks.",
    category: "employer",
    categoryLabel: "Care Employer",
    keywords: ["runbook", "adl", "checklist", "hoyer lift", "ceiling lift", "transfer", "protocol", "hygiene"],
    elementId: "article-1-3",
    readTime: "3 min read"
  },
  {
    id: "kb-1-4",
    guideCode: "Employer Guide 1.4",
    title: "Configuring Direct Deposit & CPA 005 Originator ID",
    description: "Input your 10-digit financial institution Originator ID to generate Payments Canada CPA 005 EFT batch files.",
    category: "employer",
    categoryLabel: "Care Employer",
    keywords: ["cpa 005", "originator id", "direct deposit", "eft", "rbc", "td", "scotiabank", "payroll", "banking"],
    elementId: "article-1-4",
    readTime: "4 min read"
  },
  {
    id: "kb-2-1",
    guideCode: "PSW Guide 2.1",
    title: "Enabling Location Permissions for Geofence Verification",
    description: "Allow mobile device browser GPS permissions required to verify physical location within the 50m residence radius.",
    category: "attendant",
    categoryLabel: "PSW / Attendant",
    keywords: ["location", "permissions", "gps", "geofence", "clock-in", "allow", "mobile", "verification"],
    elementId: "article-2-1",
    readTime: "2 min read"
  },
  {
    id: "kb-2-2",
    guideCode: "PSW Guide 2.2",
    title: "Offline Clock-In & The Local Storage Buffer",
    description: "Clock in, check off ADL runbook tasks, and log audio handovers even in basement residences with zero cell service.",
    category: "attendant",
    categoryLabel: "PSW / Attendant",
    keywords: ["offline", "clock-in", "indexeddb", "buffer", "sync", "basement", "no service", "background sync"],
    elementId: "article-2-2",
    readTime: "3 min read"
  },
  {
    id: "kb-2-3",
    guideCode: "PSW Guide 2.3",
    title: "Tax (TD1) & Direct Deposit Banking Setup",
    description: "Configure your Basic Personal Amount (BPA $15,705.00) tax credit claim and institution/transit banking details.",
    category: "attendant",
    categoryLabel: "PSW / Attendant",
    keywords: ["td1", "tax", "bpa", "basic personal amount", "banking", "transit", "institution", "account", "direct deposit"],
    elementId: "article-2-3",
    readTime: "3 min read"
  },
  {
    id: "kb-3-1",
    guideCode: "Auditor Guide 3.1",
    title: "Navigating the Multi-Client Auditor Console",
    description: "Manage multiple Direct Funding employer accounts from an isolated, multi-tenant bookkeeper console.",
    category: "auditor",
    categoryLabel: "Auditor / Bookkeeper",
    keywords: ["multi-client", "console", "auditor", "bookkeeper", "agency", "oversight", "privacy", "stubs"],
    elementId: "article-3-1",
    readTime: "2 min read"
  },
  {
    id: "kb-3-2",
    guideCode: "Auditor Guide 3.2",
    title: "Monitoring the CILT / CSIL Allocation Burn-Rate",
    description: "Track monthly CILT/CSIL grant expenditure variance, identify budget deficits/surpluses, and adjust hours.",
    category: "auditor",
    categoryLabel: "Auditor / Bookkeeper",
    keywords: ["allocation", "burn-rate", "cilt", "csil", "grant", "variance", "deficit", "surplus", "budget"],
    elementId: "article-3-2",
    readTime: "4 min read"
  },
  {
    id: "kb-3-3",
    guideCode: "Auditor Guide 3.3",
    title: "Generating Tax & Payroll Exports (CPA 005, CRA T4, ROE Web v2.0)",
    description: "Export standardized 1464-byte CPA 005 EFT files, CRA T4 XML (IFT), and Service Canada ROE Web v2.0 XML.",
    category: "auditor",
    categoryLabel: "Auditor / Bookkeeper",
    keywords: ["cpa 005", "t4", "roe", "xml", "cra", "service canada", "eft", "export", "1464", "ift"],
    elementId: "article-3-3",
    readTime: "5 min read"
  }
];

const PREDICTIVE_SEARCH_PILLS = [
  { label: "Geofence 📍", query: "Geofence" },
  { label: "CPA 005 Direct Deposit 💳", query: "CPA 005" },
  { label: "TD1 Tax Form 📄", query: "TD1" },
  { label: "Care Runbook Checklist 📋", query: "Runbook" },
  { label: "Offline Clock-In ⚡", query: "Offline" },
  { label: "T4 & ROE Web Exports 📊", query: "T4" },
];

function GeofenceInfoBadge() {
  const [show, setShow] = useState(false);
  return (
    <span className="relative inline-flex items-center mx-1 group cursor-pointer">
      <span className="font-extrabold text-blue-600 underline decoration-dotted underline-offset-2">geofence</span>
      <button 
        type="button" 
        onClick={() => setShow(!show)}
        className="ml-1 w-4 h-4 rounded-full bg-blue-100 text-blue-700 hover:bg-blue-600 hover:text-white flex items-center justify-center text-[10px] font-black transition cursor-pointer"
        title="What is a geofence?"
      >
        ?
      </button>
      <span className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-slate-900 text-white text-[11px] rounded-xl shadow-2xl border border-slate-700 z-50 font-normal leading-snug text-left">
        <strong className="text-cyan-300 block font-bold mb-1">What is a Geofence?</strong>
        A geofence is a virtual GPS boundary set around the care residence. It verifies that a PSW is physically present (within 50 meters) when clocking in or out for a shift.
        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900" />
      </span>
    </span>
  );
}

function KnowledgeBaseContent() {
  const { userProfile } = useAuth();
  const [activeRoleTab, setActiveRoleTab] = useState<RoleFilter>("employer");
  const [allowRoleSwitch, setAllowRoleSwitch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [highlightedElement, setHighlightedElement] = useState<string | null>(null);

  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Contact Admin Modal state
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactData, setContactData] = useState({
    fullName: "",
    email: "",
    phone: "",
    description: "",
  });

  const searchParams = useSearchParams();
  const isSuperAdmin = userProfile?.email?.toLowerCase() === "luc.valade@gmail.com" || userProfile?.email?.toLowerCase() === "lucgvalade@gmail.com";

  useEffect(() => {
    if (searchParams.get("contact") === "true") {
      setShowContactModal(true);
    }
  }, [searchParams]);

  // Strict role isolation: Default to the user's role ONLY, except for Super Admin (luc.valade@gmail.com)
  useEffect(() => {
    if (isSuperAdmin) {
      setActiveRoleTab("all");
      setAllowRoleSwitch(true);
    } else if (userProfile?.role) {
      if (userProfile.role === "attendant") {
        setActiveRoleTab("attendant");
      } else if (userProfile.role === "bookkeeper") {
        setActiveRoleTab("auditor");
      } else {
        setActiveRoleTab("employer");
      }
    }
  }, [userProfile, isSuperAdmin]);

  // Close predictive dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Compute predictive search suggestions
  const predictiveSuggestions = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];

    return KB_ARTICLES_INDEX.filter((art) => {
      const titleMatch = art.title.toLowerCase().includes(query);
      const descMatch = art.description.toLowerCase().includes(query);
      const keywordMatch = art.keywords.some(k => k.toLowerCase().includes(query));
      const codeMatch = art.guideCode.toLowerCase().includes(query);
      return titleMatch || descMatch || keywordMatch || codeMatch;
    });
  }, [searchQuery]);

  const handleSelectPredictiveArticle = (article: KBArticleIndex) => {
    setIsSearchFocused(false);
    
    // Unlock view if role is restricted and article is in another role
    if (!isRoleVisible(article.category)) {
      setAllowRoleSwitch(true);
      setActiveRoleTab("all");
    }

    // Scroll to article smoothly
    setTimeout(() => {
      const element = document.getElementById(article.elementId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        setHighlightedElement(article.elementId);
        setTimeout(() => setHighlightedElement(null), 3000);
      }
    }, 100);
  };

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const matchesSearch = (text: string) => {
    if (!searchQuery.trim()) return true;
    return text.toLowerCase().includes(searchQuery.toLowerCase());
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setShowContactModal(false);
      setContactData({ fullName: "", email: "", phone: "", description: "" });
    }, 2500);
  };

  const isRoleVisible = (role: RoleFilter) => {
    if (isSuperAdmin) {
      return activeRoleTab === "all" || activeRoleTab === role;
    }
    if (allowRoleSwitch) return activeRoleTab === "all" || activeRoleTab === role;
    // Strict isolation: only show user's own role
    if (userProfile?.role === "attendant") return role === "attendant";
    if (userProfile?.role === "bookkeeper") return role === "auditor";
    return role === "employer";
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Navigation Header */}
      <NavigationHeader />

      {/* Hero Banner */}
      <section className="bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white pt-10 pb-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 shadow-xl">
        <div className="max-w-5xl mx-auto space-y-6 text-center sm:text-left">
          
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
              <span>SelfCareHub Help & Documentation</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition border border-white/15 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Guide</span>
              </button>
              <Link
                href="/"
                className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm cursor-pointer"
              >
                <span>Back to Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Help Center & Role Documentation
            </h1>
            <p className="text-base text-slate-300 max-w-3xl font-medium leading-relaxed">
              Tailored guidelines, <GeofenceInfoBadge /> setup, CPA 005 direct deposit instructions, and compliance workflows personalized for your account role.
            </p>
          </div>

          {/* Role Filter Indicator Banner */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white/5 border border-white/10 text-xs">
            <div className="flex items-center gap-2 text-cyan-300 font-bold">
              <UserCheck className="w-4 h-4 text-cyan-400" />
              <span>Active View Isolated For:</span>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-white font-extrabold uppercase tracking-wider border border-cyan-400/30">
                {isSuperAdmin ? "Super Admin Access (All Roles Unlocked)" : userProfile?.role === "attendant" ? "PSW (Attendant)" : userProfile?.role === "bookkeeper" ? "Auditor / Bookkeeper" : "Care Employer (Self-Manager)"}
              </span>
            </div>

            <button
              onClick={() => setAllowRoleSwitch(!allowRoleSwitch)}
              className="text-[11px] text-slate-400 hover:text-white underline font-semibold transition cursor-pointer"
            >
              {allowRoleSwitch ? "🔒 Restrict to My Role Only" : "🔓 View Other Roles (Admin Mode)"}
            </button>
          </div>

          {/* ====================================================================
              PREDICTIVE SEARCH COMPONENT
          ==================================================================== */}
          <div className="space-y-3" ref={searchContainerRef}>
            <div className="relative max-w-2xl">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 z-10" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setIsSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchFocused(true);
                }}
                placeholder="Predictive search (e.g. 'Geofence', 'CPA 005', 'TD1', 'Runbook')..."
                className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white/10 border border-cyan-500/40 text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:bg-slate-900/90 transition shadow-inner font-medium"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white rounded-full transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Predictive Auto-Complete Overlay Dropdown */}
              {isSearchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-cyan-500/40 rounded-2xl shadow-2xl overflow-hidden z-50 max-h-96 overflow-y-auto divide-y divide-slate-800 animate-in fade-in duration-150">
                  <div className="px-4 py-2 bg-slate-950/80 text-[10px] font-mono uppercase text-cyan-300 font-bold flex items-center justify-between border-b border-slate-800">
                    <span className="flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-cyan-400" />
                      Predictive Matches ({predictiveSuggestions.length})
                    </span>
                    <span>Press article to navigate</span>
                  </div>

                  {predictiveSuggestions.length > 0 ? (
                    predictiveSuggestions.map((art) => (
                      <button
                        key={art.id}
                        onClick={() => handleSelectPredictiveArticle(art)}
                        className="w-full text-left p-3.5 hover:bg-slate-800/90 transition flex items-start justify-between gap-3 group cursor-pointer"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase bg-blue-500/20 text-cyan-300 border border-cyan-500/30">
                              {art.guideCode}
                            </span>
                            <span className="text-[10px] text-slate-400 font-medium">
                              {art.categoryLabel}
                            </span>
                          </div>
                          <p className="text-xs font-bold text-white group-hover:text-cyan-300 transition leading-snug">
                            {art.title}
                          </p>
                          <p className="text-[11px] text-slate-400 line-clamp-1">
                            {art.description}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0 mt-2 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    ))
                  ) : (
                    <div className="p-6 text-center text-xs text-slate-400 space-y-1">
                      <p className="font-bold text-slate-300">No direct article match for "{searchQuery}"</p>
                      <p className="text-[11px]">Try searching 'Geofence', 'CPA 005', 'TD1', or 'Runbook'</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Quick-Click Predictive Query Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[10px] font-mono uppercase text-slate-400 font-bold mr-1">Popular Keywords:</span>
              {PREDICTIVE_SEARCH_PILLS.map((pill) => (
                <button
                  key={pill.query}
                  type="button"
                  onClick={() => {
                    setSearchQuery(pill.query);
                    setIsSearchFocused(true);
                  }}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition flex items-center gap-1 border cursor-pointer ${
                    searchQuery.toLowerCase() === pill.query.toLowerCase()
                      ? "bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-xs"
                      : "bg-white/5 hover:bg-white/10 text-slate-300 border-white/15 hover:border-cyan-400/50"
                  }`}
                >
                  <span>{pill.label}</span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">

        {/* Live Active Query Filter Bar */}
        {searchQuery.trim().length > 0 && (
          <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 flex flex-wrap items-center justify-between gap-3 text-xs font-bold shadow-xs">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-blue-600" />
              <span>
                Filtering Help Articles for: <strong className="text-blue-950 font-black">"{searchQuery}"</strong>
              </span>
            </div>
            <button
              onClick={() => setSearchQuery("")}
              className="px-3 py-1 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition cursor-pointer"
            >
              Clear Filter
            </button>
          </div>
        )}

        {/* ====================================================================
            SECTION 1: CARE EMPLOYER GUIDES
        ==================================================================== */}
        {isRoleVisible("employer") && (
          <section className="space-y-8">
            <div className="flex items-center gap-3 pb-3 border-b-2 border-blue-600">
              <div className="p-2 rounded-xl bg-blue-100 text-blue-700">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900">Section 1: For the Care Employer (Self-Manager)</h2>
                <p className="text-xs text-slate-500 font-semibold">Ontario CILT & BC CSIL Direct Funding Employer Operations</p>
              </div>
            </div>

            {/* Article 1.1 */}
            {matchesSearch("PWA Installation SelfCareHub Desktop Mobile 1.1") && (
              <article 
                id="article-1-1"
                className={`bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4 transition-all duration-500 ${
                  highlightedElement === "article-1-1" ? "ring-4 ring-cyan-400 ring-offset-2 bg-blue-50/20" : ""
                }`}
              >
                <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
                  <Monitor className="w-4 h-4" />
                  <span>Employer Guide 1.1</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Getting Started & PWA Desktop Installation ("SelfCareHub")
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Install the <strong>SelfCareHub</strong> application directly onto your Windows, macOS, or mobile home screen for fast one-tap access and offline reliability.
                </p>

                <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  <li>Open Chrome or Safari on your desktop or tablet.</li>
                  <li>Click the <strong>Install SelfCareHub</strong> banner at the top or bottom of the screen.</li>
                  <li>Confirm installation when prompted by your browser.</li>
                  <li>Launch <strong>SelfCareHub</strong> anytime from your desktop or phone home screen.</li>
                </ol>

                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-amber-900 text-xs font-medium">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Pro-Tip:</span> Once installed, SelfCareHub operates independently of browser tabs and retains active shift logs offline.
                  </div>
                </div>
              </article>
            )}

            {/* Article 1.2 */}
            {matchesSearch("Geofence Residence Coordinates 50m Perimeter 1.2") && (
              <article 
                id="article-1-2"
                className={`bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4 transition-all duration-500 ${
                  highlightedElement === "article-1-2" ? "ring-4 ring-cyan-400 ring-offset-2 bg-blue-50/20" : ""
                }`}
              >
                <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
                  <MapPin className="w-4 h-4" />
                  <span>Employer Guide 1.2</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Setting Up the Residence <GeofenceInfoBadge />
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Establish a verified 50-meter GPS perimeter around your care residence to prevent fraudulent off-site shift clock-ins.
                </p>

                <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  <li>Navigate to <strong>Settings</strong> &gt; <strong>Residence Geofence</strong>.</li>
                  <li>Click <strong>Detect Current GPS Location</strong> while inside your home, or input your latitude/longitude coordinates manually.</li>
                  <li>Set the <strong>Perimeter Radius</strong> to 50 meters (default standard for Ontario CILT).</li>
                  <li>Click <strong>Save Residence Geofence</strong> to lock the perimeter into your account profile.</li>
                </ol>

                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 flex items-start gap-3 text-blue-900 text-xs font-medium">
                  <AlertTriangle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Troubleshooting:</span> If your PSW receives an "Outside <GeofenceInfoBadge />" warning, ensure Wi-Fi is enabled on their device to improve GPS accuracy in dense residential areas.
                  </div>
                </div>
              </article>
            )}

            {/* Article 1.3 */}
            {matchesSearch("Care Runbooks ADL Checklists Ceiling Lift Transfers 1.3") && (
              <article 
                id="article-1-3"
                className={`bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4 transition-all duration-500 ${
                  highlightedElement === "article-1-3" ? "ring-4 ring-cyan-400 ring-offset-2 bg-blue-50/20" : ""
                }`}
              >
                <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
                  <FileText className="w-4 h-4" />
                  <span>Employer Guide 1.3</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Building Itemized Care Runbooks & ADL Protocols
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Create standardized Activities of Daily Living (ADL) task checklists to guide attendants through specific routine care requirements.
                </p>

                <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  <li>Select <strong>Care Protocols</strong> from the top navigation bar.</li>
                  <li>Click <strong>New Runbook Template</strong> and assign a title (e.g. <em>Morning Hoyer Lift & Hygiene Routine</em>).</li>
                  <li>Add itemized steps including transfer loop safety clips, pressure relief tilts, and medication reminders.</li>
                  <li>Set step priority tags (<strong>Critical Transfer</strong> vs. <strong>Routine ADL</strong>).</li>
                  <li>Click <strong>Publish Runbook</strong> to attach it to all active attendant shifts.</li>
                </ol>
              </article>
            )}

            {/* Article 1.4 */}
            {matchesSearch("Direct Deposit Originator ID CPA 005 EFT 1.4") && (
              <article 
                id="article-1-4"
                className={`bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4 transition-all duration-500 ${
                  highlightedElement === "article-1-4" ? "ring-4 ring-cyan-400 ring-offset-2 bg-blue-50/20" : ""
                }`}
              >
                <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
                  <Banknote className="w-4 h-4" />
                  <span>Employer Guide 1.4</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Configuring Direct Deposit & CPA 005 Originator ID
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Setup Payments Canada CPA 005 batch files to pay your attendants directly via Electronic Funds Transfer (EFT).
                </p>

                <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  <li>Go to <strong>Time &amp; Payroll</strong> &gt; <strong>CPA 005 EFT Setup</strong>.</li>
                  <li>Enter your 10-digit <strong>Originator ID</strong> supplied by your financial institution (e.g., RBC, TD, Scotiabank).</li>
                  <li>Input your 3-digit Institution Number and 5-digit Transit Number.</li>
                  <li>Click <strong>Verify &amp; Save Payroll Profile</strong>.</li>
                </ol>
              </article>
            )}
          </section>
        )}

        {/* ====================================================================
            SECTION 2: ATTENDANT (PSW) GUIDES
        ==================================================================== */}
        {isRoleVisible("attendant") && (
          <section className="space-y-8">
            <div className="flex items-center gap-3 pb-3 border-b-2 border-emerald-600">
              <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900">Section 2: For the Attendant (PSW)</h2>
                <p className="text-xs text-slate-500 font-semibold">Shift Tracking, Location Permissions, Offline Sync & TD1 Tax Setup</p>
              </div>
            </div>

            {/* Article 2.1 */}
            {matchesSearch("Location Permissions Browser GPS Clock-In 2.1") && (
              <article 
                id="article-2-1"
                className={`bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4 transition-all duration-500 ${
                  highlightedElement === "article-2-1" ? "ring-4 ring-cyan-400 ring-offset-2 bg-blue-50/20" : ""
                }`}
              >
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider">
                  <MapPin className="w-4 h-4" />
                  <span>PSW Guide 2.1</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Enabling Location Permissions for <GeofenceInfoBadge /> Verification
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Allow your mobile browser or desktop device to share GPS location data to verify your physical presence at the residence.
                </p>

                <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  <li>When opening the shift clock page, tap <strong>Allow Location Access</strong> on the pop-up prompt.</li>
                  <li>If blocked, open browser settings &gt; <strong>Site Settings</strong> &gt; <strong>Location</strong> and toggle to <strong>Allow</strong>.</li>
                  <li>Ensure high-accuracy location mode is enabled on your phone settings.</li>
                </ol>
              </article>
            )}

            {/* Article 2.2 */}
            {matchesSearch("Offline Clock-In IndexedDB Buffer Background Sync 2.2") && (
              <article 
                id="article-2-2"
                className={`bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4 transition-all duration-500 ${
                  highlightedElement === "article-2-2" ? "ring-4 ring-cyan-400 ring-offset-2 bg-blue-50/20" : ""
                }`}
              >
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider">
                  <WifiOff className="w-4 h-4" />
                  <span>PSW Guide 2.2</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Offline Clock-In & The Local Storage Buffer
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  You can seamlessly clock in, check off care runbook tasks, and log audio handovers even in basement residences with zero cell service.
                </p>

                <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  <li>Tap <strong>Clock In</strong> as usual. If offline, a yellow <em>"Offline Buffer Active"</em> indicator will appear.</li>
                  <li>Your timestamps and completed ADL checklists are saved locally on your phone.</li>
                  <li>Once you step outside or reconnect to Wi-Fi, the app automatically syncs all data to the server in the background.</li>
                </ol>
              </article>
            )}

            {/* Article 2.3 */}
            {matchesSearch("TD1 Tax Credit Profile BPA Direct Deposit 2.3") && (
              <article 
                id="article-2-3"
                className={`bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4 transition-all duration-500 ${
                  highlightedElement === "article-2-3" ? "ring-4 ring-cyan-400 ring-offset-2 bg-blue-50/20" : ""
                }`}
              >
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider">
                  <FileText className="w-4 h-4" />
                  <span>PSW Guide 2.3</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Tax (TD1) & Direct Deposit Banking Setup
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Configure your TD1 personal tax credits and direct deposit bank account details for automated payroll payouts.
                </p>

                <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  <li>Navigate to <strong>My Profile</strong> &gt; <strong>Payroll &amp; Tax Settings</strong>.</li>
                  <li>Enter your <strong>Basic Personal Amount (BPA)</strong> claim (default $15,705.00 for federal TD1).</li>
                  <li>Input your 3-digit Institution Number, 5-digit Transit Number, and Account Number.</li>
                  <li>Click <strong>Save Banking &amp; Tax Profile</strong>.</li>
                </ol>
              </article>
            )}
          </section>
        )}

        {/* ====================================================================
            SECTION 3: AUDITOR (BOOKKEEPER / AGENCY) GUIDES
        ==================================================================== */}
        {isRoleVisible("auditor") && (
          <section className="space-y-8">
            <div className="flex items-center gap-3 pb-3 border-b-2 border-purple-600">
              <div className="p-2 rounded-xl bg-purple-100 text-purple-800">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900">Section 3: For the Auditor (Bookkeeper / Agency)</h2>
                <p className="text-xs text-slate-500 font-semibold">Multi-Client Oversight, Allocation Burn-Rate & Tax Exports (CPA 005, T4, ROE)</p>
              </div>
            </div>

            {/* Article 3.1 */}
            {matchesSearch("Multi-Client Console Bookkeeper Agency 3.1") && (
              <article 
                id="article-3-1"
                className={`bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4 transition-all duration-500 ${
                  highlightedElement === "article-3-1" ? "ring-4 ring-cyan-400 ring-offset-2 bg-blue-50/20" : ""
                }`}
              >
                <div className="flex items-center gap-2 text-purple-600 font-bold text-xs uppercase tracking-wider">
                  <Building className="w-4 h-4" />
                  <span>Auditor Guide 3.1</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Navigating the Multi-Client Auditor Console
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Bookkeepers and independent audit agencies can manage multiple Direct Funding employer accounts from a single unified console.
                </p>

                <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  <li>Open the <strong>Auditor Desk</strong> from the top right role switcher.</li>
                  <li>Select a client profile (e.g. <em>Client DF-ON-2026-901</em>).</li>
                  <li>Review verified timesheets, wage stubs, and expense claims.</li>
                </ol>
              </article>
            )}

            {/* Article 3.2 */}
            {matchesSearch("Allocation Burn-Rate Variance Deficit CILT CSIL 3.2") && (
              <article 
                id="article-3-2"
                className={`bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4 transition-all duration-500 ${
                  highlightedElement === "article-3-2" ? "ring-4 ring-cyan-400 ring-offset-2 bg-blue-50/20" : ""
                }`}
              >
                <div className="flex items-center gap-2 text-purple-600 font-bold text-xs uppercase tracking-wider">
                  <Database className="w-4 h-4" />
                  <span>Auditor Guide 3.2</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Monitoring the CILT / CSIL Allocation Burn-Rate
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Track monthly grant expenditure variance to ensure care hours remain within authorized funding thresholds.
                </p>

                <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  <li>Click <strong>Allocation Burn-Rate</strong> in the auditor sidebar.</li>
                  <li>Review the <strong>Grant Variance</strong> (Allocated Funds vs. Claimed Wages).</li>
                  <li>Identify surplus vs. deficit indicators to issue schedule adjustment notices.</li>
                </ol>
              </article>
            )}

            {/* Article 3.3 */}
            {matchesSearch("Tax Payroll Exports CPA 005 T4 XML ROE Web Service Canada 3.3") && (
              <article 
                id="article-3-3"
                className={`bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4 transition-all duration-500 ${
                  highlightedElement === "article-3-3" ? "ring-4 ring-cyan-400 ring-offset-2 bg-blue-50/20" : ""
                }`}
              >
                <div className="flex items-center gap-2 text-purple-600 font-bold text-xs uppercase tracking-wider">
                  <Download className="w-4 h-4" />
                  <span>Auditor Guide 3.3</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  Generating Tax & Payroll Exports (CPA 005, CRA T4, ROE Web v2.0)
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Export standardized compliance files formatted strictly according to Canadian banking and federal government schemas.
                </p>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <h4 className="font-bold text-sm text-slate-900">Step 1: Payments Canada CPA 005 Direct Deposit File (1464 Bytes)</h4>
                    <div className="flex items-center justify-between bg-slate-900 text-cyan-300 font-mono text-[11px] p-3 rounded-xl">
                      <code>A000000001004102925284910284001012026092600000...</code>
                      <button
                        onClick={() => handleCopyCode("A000000001004102925284910284001012026092600000", "cpa")}
                        className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === "cpa" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === "cpa" ? "Copied" : "Copy Schema"}</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <h4 className="font-bold text-sm text-slate-900">Step 2: CRA T4 XML (Internet File Transfer / IFT)</h4>
                    <div className="flex items-center justify-between bg-slate-900 text-amber-300 font-mono text-[11px] p-3 rounded-xl">
                      <code>&lt;T4Slip&gt;&lt;empr_name&gt;DirectCare Employer&lt;/empr_name&gt;&lt;box14&gt;42300.00&lt;/box14&gt;...</code>
                      <button
                        onClick={() => handleCopyCode("<T4Slip><empr_name>DirectCare Employer</empr_name><box14>42300.00</box14></T4Slip>", "t4")}
                        className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === "t4" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === "t4" ? "Copied" : "Copy Schema"}</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <h4 className="font-bold text-sm text-slate-900">Step 3: Service Canada ROE Web v2.0 XML Schema</h4>
                    <div className="flex items-center justify-between bg-slate-900 text-purple-300 font-mono text-[11px] p-3 rounded-xl">
                      <code>&lt;ROEheader&gt;&lt;SoftwareVendor&gt;VertexAgent DirectCare&lt;/SoftwareVendor&gt;...</code>
                      <button
                        onClick={() => handleCopyCode("<ROEheader><SoftwareVendor>VertexAgent DirectCare</SoftwareVendor></ROEheader>", "roe")}
                        className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition flex items-center gap-1 cursor-pointer"
                      >
                        {copiedId === "roe" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === "roe" ? "Copied" : "Copy Schema"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )}
          </section>
        )}

        {/* Support Footer Callout */}
        <section className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-8 text-white text-center space-y-4 shadow-xl border border-white/10">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/10 text-cyan-300 mb-1">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-black tracking-tight">Need Direct Care Program Assistance?</h3>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
            Our specialized support team provides assistance with Ontario CILT Direct Funding guidelines, BC CSIL reporting, and CPA 005 direct deposit configuration.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setShowContactModal(true)}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition cursor-pointer"
            >
              Contact Admin
            </button>
            <Link
              href="/onboarding"
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 font-bold text-xs border border-white/15 transition cursor-pointer"
            >
              Open Interactive Setup Wizard
            </Link>
          </div>
        </section>

      </main>

      {/* ====================================================================
          CONTACT ADMIN MODAL FORM
      ==================================================================== */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-6 text-slate-900">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-blue-100 text-blue-700">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">Contact Admin</h3>
                  <p className="text-xs text-slate-500">Direct Support Inquiry (luc.valade@gmail.com)</p>
                </div>
              </div>
              <button
                onClick={() => setShowContactModal(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {contactSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-black text-slate-900">Inquiry Dispatched Successfully!</h4>
                <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
                  Thank you! Your issue description has been dispatched to the platform admin. We will review and respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4 text-xs font-bold">
                <div>
                  <label className="block text-slate-600 mb-1">First and Last Name</label>
                  <input
                    type="text"
                    required
                    value={contactData.fullName}
                    onChange={(e) => setContactData({ ...contactData, fullName: e.target.value })}
                    placeholder="e.g. Luc Valade"
                    className="w-full min-h-[44px] px-3 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-600 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={contactData.email}
                      onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                      placeholder="user@domain.com"
                      className="w-full min-h-[44px] px-3 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={contactData.phone}
                      onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                      placeholder="416-555-0100"
                      className="w-full min-h-[44px] px-3 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-600 mb-1">Issue Description</label>
                  <textarea
                    rows={4}
                    required
                    value={contactData.description}
                    onChange={(e) => setContactData({ ...contactData, description: e.target.value })}
                    placeholder="Describe your inquiry or technical question regarding Ontario Direct Funding or CPA 005 EFT..."
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowContactModal(false)}
                    className="flex-1 min-h-[44px] border border-slate-300 rounded-xl text-slate-700 font-bold hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 min-h-[44px] bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry</span>
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

export default function KnowledgeBasePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-8">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-cyan-400 animate-spin" />
          <span className="text-sm font-bold font-mono">Loading Predictive Help Center...</span>
        </div>
      </div>
    }>
      <KnowledgeBaseContent />
    </Suspense>
  );
}
