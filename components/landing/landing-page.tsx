"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  Accessibility,
  ArrowRight,
  BedDouble,
  Bell,
  BrainCircuit,
  Building2,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock3,
  ExternalLink,
  FileText,
  FlaskConical,
  HeartPulse,
  Languages,
  LogIn,
  Mail,
  MapPin,
  Menu,
  Package,
  Pause,
  Pill,
  Play,
  ReceiptText,
  Search,
  ShieldCheck,
  SkipForward,
  Sparkles,
  Stethoscope,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { HeroPreview } from "@/components/landing/hero-preview";
import { RoleExplorer } from "@/components/landing/role-explorer";
import { GovHospitalSeal, QrNameplateBadge } from "@/components/landing/gov-seal";
import { AccessibilityDrawer, DEFAULT_A11Y, LanguageModal } from "@/components/landing/gov-controls";
import type { A11yState } from "@/components/landing/gov-controls";
import { GOV_COPY, LANG_LABELS } from "@/components/landing/gov-i18n";
import type { LangCode } from "@/components/landing/gov-i18n";

const heroSlides = [
  {
    id: 0,
    badge: "BUILT FOR MUMBAI PORT AUTHORITY",
    title: "MediCore Hospital Management System",
    subtitle: "Unified Clinical Care, OPD Queue & Hospital Operations Platform",
    desc: "A role-aware healthcare management workspace built for Mumbai Port Authority Hospital — connecting doctors, nurses, pharmacy, laboratory, billing, and patients on one transparent platform.",
    primaryCta: { label: "LOGIN / OPEN PORTAL", href: "/login" },
    secondaryCta: { label: "PATIENT REGISTRATION", href: "/register" },
    metrics: [
      { label: "Daily OPD Visits", value: "128" },
      { label: "Bed Occupancy", value: "74%" },
      { label: "Active Roles", value: "8" },
    ],
    accent: "bg-[#0b1941]",
  },
  {
    id: 1,
    badge: "PATIENT SELF-SERVICE HUB",
    title: "Dedicated Portal for Patients & Families",
    subtitle: "Appointments, Lab Reports, Prescriptions & Billing — Separated from Staff Tools",
    desc: "Port employees, pensioners, and citizens can check upcoming visits, review verified diagnostic reports, track prescriptions, and view invoices securely.",
    primaryCta: { label: "CREATE PATIENT ACCOUNT", href: "/register" },
    secondaryCta: { label: "PATIENT SIGN IN", href: "/login" },
    metrics: [
      { label: "Portal Modules", value: "6" },
      { label: "Sample Reports", value: "3 Ready" },
      { label: "Isolation", value: "Role-Gated" },
    ],
    accent: "bg-[#0b3b78]",
  },
  {
    id: 2,
    badge: "SAFETY & RESPONSIBLE AI",
    title: "Batch-Monitored Pharmacy & Clinician-First AI",
    subtitle: "FEFO Stock Control, Specimen Tracking & Source-Grounded Note Drafting",
    desc: "Track low-stock and near-expiry medicine batches while keeping qualified clinicians firmly in control of every AI-assisted draft and approval.",
    primaryCta: { label: "EXPLORE AI WORKSPACE", href: "/ai-assistant" },
    secondaryCta: { label: "VIEW PHARMACY DEMO", href: "/pharmacy" },
    metrics: [
      { label: "Safety Reviews", value: "Human-Led" },
      { label: "Low Stock Alerts", value: "Tracked" },
      { label: "Environment", value: "Demo UI" },
    ],
    accent: "bg-[#162f6a]",
  },
];

const newsFlashItems = [
  { text: "OPD Token Registration & Digital Queue Desk active across General Medicine, Cardiology & Paediatrics (Demo)", href: "/appointments" },
  { text: "Notice: 6 medicine batches flagged for upcoming expiry review — verify FEFO stock rotation in Pharmacy Inventory", href: "/inventory" },
  { text: "Laboratory Verification Queue: 6 sample diagnostic reports awaiting clinician review and approval", href: "/laboratory" },
  { text: "Dedicated Patient Portal (/portal/dashboard) live for preview with sample reports, prescriptions & invoices", href: "/register" },
  { text: "Security Advisory: Connect secured NestJS backend API before processing real patient records", href: "#footer-policies" },
];

const usefulCards = [
  {
    title: "Hospital Circulars",
    subtitle: "Notices & Directives",
    icon: FileText,
    banner: "bg-[#0b3b78]",
    accent: "bg-[#f7a800] text-[#0b1941]",
    href: "/dashboard",
    items: [
      { text: "Updated OPD consultation schedule for General Medicine & Cardiology wings", date: "2026-10-26", href: "/appointments" },
      { text: "Guidelines for batch-level FEFO medicine rotation & expiry reporting", date: "2026-10-24", href: "/inventory" },
      { text: "Role-based access review advisory for hospital staff memberships", date: "2026-10-20", href: "/staff" },
      { text: "Standard Operating Procedure for AI-assisted clinical note approval", date: "2026-10-18", href: "/ai-assistant" },
    ],
  },
  {
    title: "OPD & Schedules",
    subtitle: "Daily Token Flow",
    icon: CalendarDays,
    banner: "bg-[#1f3f70]",
    accent: "bg-white text-[#0b3b78]",
    href: "/appointments",
    items: [
      { text: "09:00 AM · Q-021 Ananya Sharma — Dr. Mehta (General Medicine)", date: "Completed", href: "/appointments" },
      { text: "09:15 AM · Q-022 Rahul Mehta — Dr. Mehta (General Medicine)", date: "In Consult", href: "/appointments" },
      { text: "09:30 AM · Q-023 Priya Patil — Dr. Iyer (Cardiology)", date: "Waiting", href: "/appointments" },
      { text: "09:45 AM · Q-024 Aarav Kulkarni — Dr. Shah (Paediatrics)", date: "Checked In", href: "/appointments" },
    ],
  },
  {
    title: "Health Advisories",
    subtitle: "Clinical & Safety",
    icon: ShieldCheck,
    banner: "bg-[#003580]",
    accent: "bg-[#ffd700] text-[#0b1941]",
    href: "/clinical",
    items: [
      { text: "Verify patient identity, allergies & current medications before prescribing", date: "2026-10-26", href: "/clinical" },
      { text: "Never auto-sign or finalize AI-generated clinical note drafts", date: "2026-10-25", href: "/ai-assistant" },
      { text: "Bring previous lab reports & discharge summaries to follow-up visits", date: "2026-10-22", href: "/portal/records" },
      { text: "Demo Notice: All patient names & vitals shown are synthetic data", date: "2026-10-15", href: "/dashboard" },
    ],
  },
  {
    title: "Essential Portals",
    subtitle: "Direct Quick Links",
    icon: Building2,
    banner: "bg-[#162f6a]",
    accent: "bg-blue-50 text-[#0b3b78]",
    href: "/login",
    items: [
      { text: "Hospital Staff Sign In (Admin, Doctor, Nurse, Lab, Pharmacy, Billing)", date: "Role-Gated", href: "/login" },
      { text: "Patient Self-Service Portal — Overview, Visits & Reports", date: "/portal", href: "/portal/dashboard" },
      { text: "New Patient Demo Registration Form", date: "Self-Service", href: "/register" },
      { text: "Billing & Payments Desk — Invoices & Collections", date: "/billing", href: "/billing" },
    ],
  },
  {
    title: "Today at Hospital",
    subtitle: "Live Demo Snapshot",
    icon: Clock3,
    banner: "bg-[#0b1941]",
    accent: "bg-[#f7a800] text-[#0b1941]",
    href: "/dashboard",
    items: [
      { text: "Patient Visits Today: 128 (+12.8% vs. previous day)", date: "2026-10-26", href: "/dashboard" },
      { text: "Inpatient Bed Occupancy: 74% (148 / 200 beds occupied)", date: "2026-10-26", href: "/admissions" },
      { text: "Laboratory Queue: 48 orders · 11 processing · 6 pending review", date: "2026-10-26", href: "/laboratory" },
      { text: "Pharmacy Dispensary: 67 dispensed · 14 pending · 12 low stock", date: "2026-10-26", href: "/pharmacy" },
    ],
  },
];

const departmentCards = [
  { label: "PATIENTS", sub: "Records & ID Checks", icon: Users, href: "/patients", bg: "bg-[#0b3b78] hover:bg-[#124a92]" },
  { label: "OPD QUEUE", sub: "Tokens & Scheduling", icon: CalendarDays, href: "/appointments", bg: "bg-[#1f3f70] hover:bg-[#0b3b78]" },
  { label: "CLINICAL", sub: "Encounters & Notes", icon: Stethoscope, href: "/clinical", bg: "bg-[#0b2c5f] hover:bg-[#164283]" },
  { label: "PHARMACY", sub: "RX Dispensing", icon: Pill, href: "/pharmacy", bg: "bg-[#003580] hover:bg-[#0b3b78]" },
  { label: "INVENTORY", sub: "Batches & Expiry", icon: Package, href: "/inventory", bg: "bg-[#162f6a] hover:bg-[#1f3f70]" },
  { label: "ADMISSIONS", sub: "Wards & Bed Status", icon: BedDouble, href: "/admissions", bg: "bg-[#0b1941] hover:bg-[#162f6a]" },
  { label: "LABORATORY", sub: "Orders & Verification", icon: FlaskConical, href: "/laboratory", bg: "bg-[#002b5b] hover:bg-[#003580]" },
  { label: "BILLING", sub: "Invoices & Receipts", icon: ReceiptText, href: "/billing", bg: "bg-[#1b365d] hover:bg-[#0b3b78]" },
  { label: "AI ASSISTANT", sub: "Source-Grounded Drafts", icon: BrainCircuit, href: "/ai-assistant", bg: "bg-[#0b3b78] hover:bg-[#1a5fb4]" },
  { label: "STAFF ACCESS", sub: "Roles & Permissions", icon: ShieldCheck, href: "/staff", bg: "bg-[#1f3f70] hover:bg-[#162f6a]" },
];

const partnerPortals = [
  { name: "Digital India", sub: "Power To Empower", color: "text-[#0b3b78]" },
  { name: "ABDM", sub: "Ayushman Bharat Digital Mission", color: "text-[#0f766e]" },
  { name: "india.gov.in", sub: "National Portal of India", color: "text-[#1d4ed8]" },
  { name: "MyGov", sub: "Meri Sarkar", color: "text-[#b45309]" },
  { name: "Swachh Bharat", sub: "Clean & Healthy India", color: "text-[#15803d]" },
  { name: "PM Gati Shakti", sub: "National Master Plan", color: "text-[#0b3b78]" },
  { name: "Sagar Unnati", sub: "Maritime Excellence", color: "text-[#00529b]" },
  { name: "Sagarmala", sub: "Port-Led Development", color: "text-[#1e40af]" },
];

export function LandingPage() {
  const { user, ready } = useAuth();
  const [lang, setLang] = useState<LangCode>("en");
  const [langOpen, setLangOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [a11y, setA11y] = useState<A11yState>(DEFAULT_A11Y);
  const [mobileNav, setMobileNav] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [slide, setSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchNotice, setSearchNotice] = useState("");

  const copy = GOV_COPY[lang];
  const workspaceHref = user?.role === "patient" ? "/portal/dashboard" : "/dashboard";

  // Auto-advance hero carousel softly every 7 seconds (pauses on hover/focus)
  useEffect(() => {
    if (carouselPaused) return;
    const timer = window.setInterval(() => {
      setSlide((s) => (s + 1) % heroSlides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  const currentSlide = heroSlides[slide];

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      setSearchNotice("Enter a keyword like pharmacy, OPD, lab, billing, or patient.");
      return;
    }
    const target = departmentCards.find(
      (c) => c.label.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q)
    );
    if (target) {
      setSearchNotice(`Found module: ${target.label} — scrolling to Hospital Services.`);
      document.getElementById("departments")?.scrollIntoView({ behavior: "smooth" });
    } else if (q.includes("patient") || q.includes("portal")) {
      setSearchNotice("Jumping to Patient Portal & Role Access.");
      document.getElementById("roles")?.scrollIntoView({ behavior: "smooth" });
    } else {
      setSearchNotice(`No direct module match for “${searchQuery.trim()}”. Browse the links below.`);
    }
  }

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      {/* 1. TOP UTILITY & ACCESSIBILITY BAR (#0b3b78) */}
      <div className="border-b border-gray-200/30 bg-[#0b3b78] text-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 sm:text-sm">
          <div className="flex flex-wrap items-center gap-4 border-l border-white/30 pl-3 sm:gap-6">
            <a
              href="mailto:support@medicore.demo"
              className="inline-flex items-center gap-1.5 text-white/95 transition hover:text-[#ffd700]"
            >
              <Mail size={14} />
              <span>support[at]medicore[dot]demo</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-white/95">
              <Building2 size={14} />
              <span>Built for Mumbai Port Authority Hospital</span>
            </span>
            {ready && user && (
              <Link
                href={workspaceHref}
                className="hidden rounded bg-[#f7a800] px-2.5 py-0.5 text-[11px] font-bold text-[#0b1941] sm:inline-flex"
              >
                Signed in: {user.name} →
              </Link>
            )}
          </div>

          <div className="flex items-center divide-x divide-white/25">
            <Link
              href="/login"
              className="mr-2 inline-flex items-center gap-1.5 rounded bg-[#ffd700] px-3 py-1 text-xs font-bold text-[#0b1941] shadow-sm transition hover:bg-[#f2cc00]"
            >
              <LogIn size={13} />
              <span>{copy.loginBtn}</span>
            </Link>
            <a
              href="#main-content"
              title="Skip to main content"
              aria-label="Skip to main content"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 transition hover:text-[#ffd700]"
            >
              <SkipForward size={16} />
              <span className="hidden text-xs md:inline">Skip</span>
            </a>
            <button
              type="button"
              onClick={() => setLangOpen(true)}
              title="Select language"
              aria-label="Select language"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 transition hover:text-[#ffd700]"
            >
              <Languages size={16} />
              <span className="text-xs font-bold">{LANG_LABELS[lang].short}</span>
            </button>
            <button
              type="button"
              onClick={() => setA11yOpen(true)}
              title="Accessibility controls"
              aria-label="Open accessibility controls"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 transition hover:text-[#ffd700]"
            >
              <Accessibility size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN WHITE INSTITUTIONAL HEADER */}
      <header className="bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-5 px-4 py-4 sm:px-6 lg:flex-row lg:py-5">
          {/* Left Identity Cluster */}
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            {/* Compact Ministry & Gati-Shakti-inspired vector marks */}
            <div className="hidden flex-col items-center border-r border-gray-200 pr-4 xl:flex">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#0b3b78] bg-[#eef4ff] text-[#0b3b78]">
                <HeartPulse size={20} />
              </span>
              <span className="mt-1 max-w-[96px] text-center text-[9px] font-bold uppercase leading-tight text-slate-700">
                Digital Health Platform
              </span>
            </div>

            <Link href="/" className="shrink-0" aria-label="MediCore HMS Home">
              <GovHospitalSeal size={98} />
            </Link>

            <div className="max-w-md">
              <h1 className="text-2xl font-bold leading-tight text-[#1e40af] sm:text-[28px] lg:text-[30px]">
                {copy.orgTitle}
              </h1>
              <p className="mt-1 text-xs font-medium text-[#1f2937] sm:text-sm">
                {copy.orgSub}
              </p>
              <Link
                href={ready && user ? workspaceHref : "/dashboard"}
                className="mt-1 inline-block text-xs font-semibold text-[#2563eb] hover:underline sm:text-sm"
              >
                {copy.orgTagline}
              </Link>
            </div>
          </div>

          {/* Right Header Banner & Marquee */}
          <div className="flex w-full max-w-[440px] flex-col items-center gap-2 lg:w-auto lg:min-w-[390px]">
            <Link
              href="/login"
              className="flex w-full items-center gap-3 rounded-md border-2 border-[#0b3b78]/80 bg-white px-3.5 py-2.5 shadow-sm transition hover:bg-[#eef4ff]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0b3b78] text-[#ffd700]">
                <Building2 size={22} />
              </span>
              <span className="min-w-0 flex-1 text-left">
                <span className="block truncate text-xs font-bold text-[#0b1941]">
                  {copy.portalBoxHi}
                </span>
                <span className="block truncate text-sm font-bold text-[#0b3b78]">
                  {copy.portalBoxEn}
                </span>
                <span className="block truncate text-[10px] text-gray-600">
                  {copy.portalBoxSub}
                </span>
              </span>
            </Link>

            <div className="flex items-center gap-4 text-xs font-bold text-[#2563eb] sm:text-sm">
              <Link href="/login" className="hover:underline">
                {copy.portalBoxLink}
              </Link>
              <span className="text-gray-300">|</span>
              <Link href="/register" className="text-[#0b3b78] hover:underline">
                Patient Sign Up
              </Link>
            </div>

            <div className="w-full overflow-hidden whitespace-nowrap border-t border-gray-100 pt-1">
              <div className="gov-header-marquee gap-8 text-xs font-bold text-[#1d4ed8]">
                <span>{copy.headerTicker}</span>
                <span>{copy.headerTicker}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. PRIMARY DEEP NAVY NAVIGATION BAR (#0b3b78) */}
        <nav className="relative z-40 bg-[#0b3b78] text-white shadow-md" aria-label="Primary Government Portal Navigation">
          <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-6">
            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileNav((v) => !v)}
              aria-label={mobileNav ? "Close navigation" : "Open navigation"}
              className="rounded-md p-2 text-white hover:bg-[#124a92] lg:hidden"
            >
              {mobileNav ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Desktop Nav Links */}
            <div className="hidden h-full flex-1 items-center lg:flex">
              <Link
                href="/"
                className="flex h-full items-center whitespace-nowrap border-b-[3px] border-white px-3 text-[13px] font-semibold text-white transition hover:bg-[#124a92] xl:px-4 xl:text-sm"
              >
                {copy.nav.home}
              </Link>

              <a
                href="#about"
                className="flex h-full items-center whitespace-nowrap border-b-[3px] border-transparent px-2.5 text-[13px] font-medium text-white transition hover:border-white hover:bg-[#124a92] xl:px-3.5 xl:text-sm"
              >
                {copy.nav.about}
              </a>

              {/* Dropdown: Clinical & Ops */}
              <div
                className="relative h-full"
                onMouseEnter={() => setOpenMenu("ops")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === "ops" ? null : "ops")}
                  className="flex h-full items-center gap-1 whitespace-nowrap border-b-[3px] border-transparent px-2.5 text-[13px] font-medium text-white transition hover:border-white hover:bg-[#124a92] xl:px-3.5 xl:text-sm"
                >
                  {copy.nav.hospitalServices}
                  <ChevronDown size={14} />
                </button>
                {openMenu === "ops" && (
                  <div className="absolute left-0 top-14 w-56 border border-gray-200 bg-white py-1.5 text-slate-800 shadow-xl">
                    {[
                      { label: "Staff Dashboard", href: "/dashboard" },
                      { label: "Patients & Records", href: "/patients" },
                      { label: "Appointments & Queue", href: "/appointments" },
                      { label: "Clinical Workspace", href: "/clinical" },
                      { label: "Admissions & Beds", href: "/admissions" },
                      { label: "Billing & Payments", href: "/billing" },
                    ].map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        className="block border-b border-gray-100 px-4 py-2 text-xs font-semibold text-[#0b3b78] last:border-b-0 hover:bg-blue-50"
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Dropdown: Patient Portal */}
              <div
                className="relative h-full"
                onMouseEnter={() => setOpenMenu("patient")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === "patient" ? null : "patient")}
                  className="flex h-full items-center gap-1 whitespace-nowrap border-b-[3px] border-transparent px-2.5 text-[13px] font-medium text-white transition hover:border-white hover:bg-[#124a92] xl:px-3.5 xl:text-sm"
                >
                  {copy.nav.patientPortal}
                  <ChevronDown size={14} />
                </button>
                {openMenu === "patient" && (
                  <div className="absolute left-0 top-14 w-56 border border-gray-200 bg-white py-1.5 text-slate-800 shadow-xl">
                    {[
                      { label: "My Overview", href: "/portal/dashboard" },
                      { label: "Appointments", href: "/portal/appointments" },
                      { label: "Health Records & Reports", href: "/portal/records" },
                      { label: "Prescriptions", href: "/portal/prescriptions" },
                      { label: "Bills & Payments", href: "/portal/billing" },
                      { label: "Patient Registration", href: "/register" },
                    ].map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        className="block border-b border-gray-100 px-4 py-2 text-xs font-semibold text-[#0b3b78] last:border-b-0 hover:bg-blue-50"
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/pharmacy"
                className="flex h-full items-center whitespace-nowrap border-b-[3px] border-transparent px-2.5 text-[13px] font-medium text-white transition hover:border-white hover:bg-[#124a92] xl:px-3.5 xl:text-sm"
              >
                {copy.nav.pharmacy}
              </Link>
              <Link
                href="/laboratory"
                className="flex h-full items-center whitespace-nowrap border-b-[3px] border-transparent px-2.5 text-[13px] font-medium text-white transition hover:border-white hover:bg-[#124a92] xl:px-3.5 xl:text-sm"
              >
                {copy.nav.laboratory}
              </Link>
              <a
                href="#departments"
                className="flex h-full items-center whitespace-nowrap border-b-[3px] border-transparent px-2.5 text-[13px] font-medium text-white transition hover:border-white hover:bg-[#124a92] xl:px-3.5 xl:text-sm"
              >
                {copy.nav.departments}
              </a>
              <a
                href="#roles"
                className="flex h-full items-center whitespace-nowrap border-b-[3px] border-transparent px-2.5 text-[13px] font-medium text-white transition hover:border-white hover:bg-[#124a92] xl:px-3.5 xl:text-sm"
              >
                {copy.nav.careers}
              </a>
              <Link
                href="/ai-assistant"
                className="flex h-full items-center whitespace-nowrap border-b-[3px] border-transparent px-2.5 text-[13px] font-medium text-white transition hover:border-white hover:bg-[#124a92] xl:px-3.5 xl:text-sm"
              >
                {copy.nav.vigilance}
              </Link>
            </div>

            {/* Right Search Pill + HMS Login Button */}
            <div className="flex items-center gap-2.5">
              <form onSubmit={handleSearch} className="flex items-center">
                <div className="flex h-9 items-center overflow-hidden rounded-full bg-white pl-3.5 pr-1 shadow-inner">
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={copy.searchPlaceholder}
                    aria-label="Search hospital modules"
                    className="w-24 bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400 sm:w-36"
                  />
                  <button
                    type="submit"
                    aria-label="Submit search"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1a5fb4] text-white transition hover:bg-[#0b3b78]"
                  >
                    <Search size={14} />
                  </button>
                </div>
              </form>

              <Link
                href="/login"
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-[#ffd700] px-4 text-xs font-bold text-[#0b1941] shadow-sm transition hover:bg-[#f2cc00]"
              >
                <LogIn size={14} />
                <span className="hidden sm:inline">{copy.loginBtn}</span>
                <span className="sm:hidden">Login</span>
              </Link>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileNav && (
            <div className="border-t border-white/15 bg-[#0b2c5f] px-4 py-3 lg:hidden">
              <div className="grid gap-1 text-sm">
                <Link href="/" onClick={() => setMobileNav(false)} className="rounded px-3 py-2 font-semibold hover:bg-[#124a92]">
                  {copy.nav.home}
                </Link>
                <a href="#about" onClick={() => setMobileNav(false)} className="rounded px-3 py-2 hover:bg-[#124a92]">
                  {copy.nav.about}
                </a>
                <Link href="/dashboard" onClick={() => setMobileNav(false)} className="rounded px-3 py-2 hover:bg-[#124a92]">
                  Staff Dashboard
                </Link>
                <Link href="/portal/dashboard" onClick={() => setMobileNav(false)} className="rounded px-3 py-2 hover:bg-[#124a92]">
                  {copy.nav.patientPortal}
                </Link>
                <Link href="/pharmacy" onClick={() => setMobileNav(false)} className="rounded px-3 py-2 hover:bg-[#124a92]">
                  {copy.nav.pharmacy}
                </Link>
                <Link href="/laboratory" onClick={() => setMobileNav(false)} className="rounded px-3 py-2 hover:bg-[#124a92]">
                  {copy.nav.laboratory}
                </Link>
                <a href="#roles" onClick={() => setMobileNav(false)} className="rounded px-3 py-2 hover:bg-[#124a92]">
                  {copy.nav.careers}
                </a>
                <Link href="/login" onClick={() => setMobileNav(false)} className="mt-2 rounded bg-[#ffd700] px-3 py-2 text-center font-bold text-[#0b1941]">
                  Sign In / Launch Demo
                </Link>
              </div>
            </div>
          )}
        </nav>

        {searchNotice && (
          <div className="flex items-center justify-between border-b border-amber-200 bg-amber-50 px-6 py-2 text-xs text-amber-950">
            <span>{searchNotice}</span>
            <button type="button" onClick={() => setSearchNotice("")} aria-label="Dismiss search notice" className="p-0.5 hover:text-amber-700">
              <X size={14} />
            </button>
          </div>
        )}
      </header>

      <main id="main-content">
        {/* 4. FULL-WIDTH HERO BANNER CAROUSEL (#0B1941) */}
        <section
          className="relative overflow-hidden bg-[#0b1941] text-white"
          aria-label="Featured Announcements"
          onMouseEnter={() => setCarouselPaused(true)}
          onMouseLeave={() => setCarouselPaused(false)}
        >
          <div className={`${currentSlide.accent} transition-colors duration-500`}>
            <div className="mx-auto grid max-w-[1320px] items-center gap-8 px-12 py-12 sm:px-16 md:py-16 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded bg-[#f7a800] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0b1941]">
                  <Sparkles size={13} />
                  {currentSlide.badge}
                </span>
                <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[42px]">
                  {currentSlide.title}
                </h2>
                <p className="mt-2 text-base font-semibold text-[#ffd700] sm:text-lg">
                  {currentSlide.subtitle}
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
                  {currentSlide.desc}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href={currentSlide.primaryCta.href}
                    className="inline-flex items-center gap-2 rounded-full bg-[#ffd700] px-6 py-3 text-xs font-bold uppercase tracking-wide text-[#172554] shadow transition hover:bg-[#f2cc00] sm:text-sm"
                  >
                    {currentSlide.primaryCta.label}
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    href={currentSlide.secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-white px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-[#0b3b78] sm:text-sm"
                  >
                    {currentSlide.secondaryCta.label}
                  </Link>
                </div>
              </div>

              {/* Right slide graphic panel */}
              <div className="gov-decor-photo hidden rounded-xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm lg:block">
                <div className="flex items-center gap-4 border-b border-white/15 pb-4">
                  <GovHospitalSeal size={76} />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#ffd700]">
                      MediCore HMS
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-white">
                      Mumbai Port Authority
                    </p>
                    <p className="text-xs text-blue-100">
                      Interactive Frontend Demo
                    </p>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {currentSlide.metrics.map((m) => (
                    <div key={m.label} className="rounded-lg border border-white/15 bg-[#0b1941]/70 p-3 text-center">
                      <p className="text-xl font-bold text-[#ffd700]">{m.value}</p>
                      <p className="mt-0.5 text-[10px] font-medium text-blue-100">{m.label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-center text-[11px] text-blue-200">
                  Synthetic sample figures · Ready for NestJS API integration
                </p>
              </div>
            </div>
          </div>

          {/* Square Left / Right Carousel Arrows matching mumbaiport.gov.in */}
          <button
            type="button"
            onClick={() => setSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length)}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/75 text-white transition hover:bg-black sm:left-4 sm:h-11 sm:w-11"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={() => setSlide((s) => (s + 1) % heroSlides.length)}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/75 text-white transition hover:bg-black sm:right-4 sm:h-11 sm:w-11"
          >
            <ChevronRight size={22} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
            {heroSlides.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${s.id + 1}`}
                onClick={() => setSlide(s.id)}
                className={`h-2 rounded-full transition-all ${
                  slide === s.id ? "w-7 bg-[#ffd700]" : "w-2 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </section>

        {/* 5. NEWS FLASH TICKER BAR (#0b3b78 + #f7a800 badge) */}
        <section className="bg-[#0b3b78] text-white" aria-label="News Flash">
          <div className="mx-auto flex max-w-[1440px] items-center gap-3 px-3 py-2 sm:px-6">
            <span className="shrink-0 bg-[#f7a800] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#0b3b78] sm:px-4">
              {copy.newsFlashBadge}
            </span>

            <div className="min-w-0 flex-1 overflow-hidden whitespace-nowrap">
              <div className={`gov-marquee-track items-center gap-6 text-xs font-medium sm:text-sm ${tickerPaused ? "is-paused" : ""}`}>
                {[...newsFlashItems, ...newsFlashItems].map((item, idx) => (
                  <Link
                    key={`${item.text}-${idx}`}
                    href={item.href}
                    className="inline-flex items-center gap-3 text-white transition hover:text-[#ffd700]"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#f7a800]" />
                    <span>{item.text}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="hidden shrink-0 items-center gap-3 border-l border-white/25 pl-3 text-xs font-semibold sm:flex">
              <a href="#useful-info" className="text-[#ffd700] hover:underline">
                {copy.readMore}
              </a>
              <span className="text-white/40">|</span>
              <a href="#useful-info" className="text-[#ffd700] hover:underline">
                {copy.viewAll}
              </a>
              <button
                type="button"
                onClick={() => setTickerPaused((p) => !p)}
                aria-label={tickerPaused ? "Resume news ticker" : "Pause news ticker"}
                title={tickerPaused ? "Play" : "Pause"}
                className="flex h-7 w-7 items-center justify-center rounded border border-white/30 hover:bg-white/15"
              >
                {tickerPaused ? <Play size={13} /> : <Pause size={13} />}
              </button>
            </div>
          </div>
        </section>

        {/* 6. MESSAGE FROM MEDICAL ADMINISTRATION (Chairperson Spotlight Style) */}
        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 md:grid-cols-[0.78fr_1.22fr]">
            {/* Portrait frame with signature 6px yellow offset border */}
            <div className="mx-auto w-full max-w-[300px]">
              <div className="relative">
                <div className="absolute -bottom-2 -right-2 h-full w-full rounded-sm border-b-[6px] border-r-[6px] border-[#facc15]" />
                <div className="relative overflow-hidden rounded-sm bg-[#1f3f70] shadow-md">
                  <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#e7cc93]">
                    <img
                      src="/images/chairperson-angamuthu.jpg"
                      alt="Dr. M. Angamuthu, IAS — Chairperson, Mumbai Port Authority"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="bg-[#0b3b78] px-4 py-3 text-center text-xs font-semibold text-white">
                    Chairperson, Mumbai Port Authority
                  </div>
                </div>
              </div>
            </div>

            {/* Right message block + Navy QR nameplate */}
            <div>
              <h2 className="text-2xl font-bold text-[#0b1941] sm:text-3xl">
                {copy.messageTitle}
              </h2>
              <div className="mt-2 h-1 w-16 bg-[#f7a800]" />
              <p className="mt-5 text-justify text-sm leading-8 text-[#1d4ed8] sm:text-[15px]">
                {copy.messageBody}{" "}
                <a href="#about" className="font-bold text-[#b45309] hover:underline">
                  Read more...
                </a>
              </p>

              <div className="my-5 h-[1px] w-28 bg-gray-300" />

              <div className="inline-flex flex-wrap items-center gap-4 rounded-lg bg-[#1f3f70] px-5 py-4 text-white shadow-md">
                <QrNameplateBadge />
                <div>
                  <p className="text-lg font-bold text-[#facc15]">Dr. M. Angamuthu, IAS</p>
                  <p className="text-xs text-blue-100">
                    Chairperson, Mumbai Port Authority
                  </p>
                  <p className="mt-1 text-[10px] text-blue-200">
                    MediCore HMS Deployment · Mumbai Port Authority Hospital
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. WELCOME SPOTLIGHT + INTERACTIVE WORKSPACE PREVIEW */}
        <section id="about" className="scroll-mt-16 border-y border-gray-200 bg-[#eef2f7] py-14 sm:py-16">
          <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.88fr_1.12fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#64748b]">
                {copy.welcomeEyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-[#0b1941] sm:text-4xl">
                {copy.welcomeTitle}
              </h2>
              <div className="my-5 h-[3px] w-16 bg-[#0b3b78]" />
              <p className="text-sm leading-7 text-[#475569] sm:text-base">
                {copy.welcomeDesc}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-slate-700 sm:grid-cols-3">
                {[
                  { label: "8 Roles", sub: "Dedicated Access" },
                  { label: "12+ Modules", sub: "End-to-End HMS" },
                  { label: "2 Portals", sub: "Staff & Patient" },
                ].map((s) => (
                  <div key={s.label} className="rounded-lg border border-blue-200 bg-white px-3 py-2.5">
                    <p className="text-base font-bold text-[#0b3b78]">{s.label}</p>
                    <p className="text-[11px] text-slate-500">{s.sub}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ffd700] px-6 py-3 text-xs font-bold uppercase tracking-wide text-[#172554] shadow transition hover:bg-[#f2cc00]"
                >
                  {copy.learnMore}
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#0b3b78] bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-[#0b3b78] transition hover:bg-[#0b3b78] hover:text-white"
                >
                  {copy.contactBtn}
                </Link>
              </div>
            </div>

            <HeroPreview />
          </div>
        </section>

        {/* 7B. MINISTRY OF PORTS, SHIPPING AND WATERWAYS LEADERSHIP */}
        <section className="border-b border-gray-200 bg-white py-14 sm:py-16" aria-label="Ministry Leadership">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-bold text-[#0b1941] sm:text-3xl">
                Ministry of Ports, Shipping and Waterways
              </h2>
              <div className="mx-auto mt-2.5 flex max-w-xs items-center justify-center gap-3">
                <span className="h-[1px] flex-1 border-t border-dashed border-[#0b3b78]/50" />
                <span className="h-2.5 w-2.5 rotate-45 bg-[#f7a800]" />
                <span className="h-[1px] flex-1 border-t border-dashed border-[#0b3b78]/50" />
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {[
                {
                  name: "Shri Sarbananda Sonowal",
                  role: "Union Cabinet Minister, Ministry of Ports, Shipping and Waterways",
                  img: "/images/minister-sarbananda-sonowal.jpg",
                },
                {
                  name: "Shri Shantanu Thakur",
                  role: "Hon’ble Minister of State of Ports, Shipping and Waterways",
                  img: "/images/minister-shantanu-thakur.jpg",
                },
              ].map((leader) => (
                <article
                  key={leader.name}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-[#f5f5f5]">
                    <img
                      src={leader.img}
                      alt={`${leader.name} — ${leader.role}`}
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute bottom-0 left-0 rounded-tr-xl bg-[#1f3f70] px-4 py-1.5 text-[11px] font-semibold text-white">
                      Ministry of Ports, Shipping and Waterways
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-[#0b1941]">{leader.name}</h3>
                    <p className="mt-1 text-sm italic text-slate-600">{leader.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. USEFUL INFORMATION — 5-COLUMN CARD GRID (Signature mumbaiport.gov.in section!) */}
        <section id="useful-info" className="scroll-mt-16 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-bold text-[#0b1941] sm:text-3xl">
                {copy.usefulTitle}
              </h2>
              <div className="mx-auto mt-2.5 flex max-w-xs items-center justify-center gap-3">
                <span className="h-[1px] flex-1 border-t border-dashed border-[#0b3b78]/50" />
                <span className="h-2.5 w-2.5 rotate-45 bg-[#f7a800]" />
                <span className="h-[1px] flex-1 border-t border-dashed border-[#0b3b78]/50" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {usefulCards.map((card) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.title}
                    className="flex h-[430px] flex-col overflow-hidden rounded-[12px] border border-gray-200 bg-white shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
                  >
                    {/* Illustrated Card Header Banner */}
                    <div className={`relative flex h-[142px] flex-col justify-between ${card.banner} p-4 text-white`}>
                      <div className="flex items-start justify-between">
                        <span className={`inline-flex h-11 w-11 items-center justify-center rounded-full shadow ${card.accent}`}>
                          <Icon size={21} />
                        </span>
                        <Bell size={16} className="text-white/60" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold leading-tight">{card.title}</h3>
                        <p className="mt-0.5 text-[11px] text-blue-100">{card.subtitle}</p>
                      </div>
                    </div>

                    {/* Scrollable Links List */}
                    <div className="gov-card-scroll flex-1 overflow-y-auto px-4 py-2">
                      {card.items.map((item) => (
                        <Link
                          key={item.text}
                          href={item.href}
                          className="block border-b border-[#eeeeee] py-2.5 transition hover:bg-blue-50/50"
                        >
                          <p className="line-clamp-2 text-xs font-semibold leading-5 text-[#0056a6] hover:underline">
                            {item.text}
                          </p>
                          <p className="mt-1 inline-flex items-center gap-1 text-[10px] text-[#555555]">
                            <CalendarDays size={10} />
                            {item.date}
                          </p>
                        </Link>
                      ))}
                    </div>

                    {/* Bottom View All Pill */}
                    <div className="border-t border-gray-100 bg-slate-50/60 py-3 text-center">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-1 rounded-full border border-[#0b3b78] px-5 py-1 text-xs font-bold text-[#0b3b78] transition hover:bg-[#0b3b78] hover:text-white"
                      >
                        {copy.viewAll}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. HOSPITAL SERVICES & MODULES (Matching "Business ---◇---" Section) */}
        <section id="departments" className="scroll-mt-16 border-t border-gray-200 bg-[#eef4ff] py-14 sm:py-16">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-bold text-[#0b1941] sm:text-3xl">
                {copy.departmentsTitle}
              </h2>
              <div className="mx-auto mt-2.5 flex max-w-xs items-center justify-center gap-3">
                <span className="h-[1px] flex-1 border-t border-dashed border-[#0b3b78]/50" />
                <span className="h-2.5 w-2.5 rotate-45 border border-[#0b3b78] bg-[#ffd700]" />
                <span className="h-[1px] flex-1 border-t border-dashed border-[#0b3b78]/50" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {departmentCards.map((mod) => {
                const Icon = mod.icon;
                return (
                  <Link
                    key={mod.label}
                    href={mod.href}
                    className={`group relative flex h-44 flex-col justify-between overflow-hidden rounded-xl ${mod.bg} p-4 text-white shadow-md transition hover:-translate-y-1 hover:shadow-xl`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15 text-[#ffd700] backdrop-blur-sm">
                        <Icon size={20} />
                      </span>
                      <ExternalLink size={14} className="text-white/60 transition group-hover:text-[#ffd700]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold tracking-wider text-white">{mod.label}</p>
                      <div className="my-1.5 h-[2px] w-10 bg-[#ffd700] transition-all group-hover:w-16" />
                      <p className="text-[11px] text-blue-100">{mod.sub}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. INTERACTIVE ROLE-BASED PORTAL ACCESS */}
        <section id="roles" className="scroll-mt-16 border-t border-gray-200 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h2 className="text-2xl font-bold text-[#0b1941] sm:text-3xl">
                {copy.rolesTitle}
              </h2>
              <div className="mx-auto mt-2.5 flex max-w-xs items-center justify-center gap-3">
                <span className="h-[1px] flex-1 border-t border-dashed border-[#0b3b78]/50" />
                <span className="h-2.5 w-2.5 rotate-45 bg-[#0b3b78]" />
                <span className="h-[1px] flex-1 border-t border-dashed border-[#0b3b78]/50" />
              </div>
              <p className="mt-4 text-sm leading-6 text-[#475569]">{copy.rolesSub}</p>
            </div>

            <RoleExplorer />
          </div>
        </section>

        {/* 11. PARTNER / NATIONAL DIGITAL HEALTH PORTAL LOGOS STRIP */}
        <section className="border-t border-gray-200 bg-[#f8fafc] py-10">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
            <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#64748b]">
              {copy.partnersTitle}
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {partnerPortals.map((p) => (
                <div
                  key={p.name}
                  className="flex flex-col items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-4 text-center shadow-sm transition hover:border-[#0b3b78]"
                >
                  <p className={`text-xs font-bold ${p.color}`}>{p.name}</p>
                  <p className="mt-1 text-[10px] leading-tight text-gray-500">{p.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 12. AUTHENTIC TWO-TIER GOVERNMENT FOOTER */}
      <footer id="footer-policies">
        {/* Upper Light Gray Footer (#f5f5f5) */}
        <div className="border-t border-gray-300 bg-[#f5f5f5] text-[#111827]">
          <div className="mx-auto grid max-w-[1160px] gap-10 px-5 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
            {/* Column 1: Seal, Address, Social */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <GovHospitalSeal size={96} />
                <div>
                  <p className="text-base font-bold text-[#0b3b78]">
                    MediCore HMS
                  </p>
                  <p className="text-xs text-gray-600">
                    Built for Mumbai Port Authority Hospital
                  </p>
                </div>
              </div>

              <p className="flex items-start gap-2 text-xs leading-6 text-[#1a5fb4]">
                <MapPin size={15} className="mt-1 shrink-0 text-[#d32f2f]" />
                <span>
                  Hospital Management &amp; Patient Portal · Configured for Mumbai Port Authority, Mumbai, Maharashtra. INDIA
                </span>
              </p>

              <p className="flex items-center gap-2 text-xs font-semibold text-gray-800">
                <Mail size={14} className="text-[#0b3b78]" />
                support@medicore.demo (Demo Environment)
              </p>

              <div className="flex items-center gap-2 pt-1">
                {[
                  { label: "Facebook", short: "f", bg: "bg-[#3b5998]" },
                  { label: "Twitter / X", short: "𝕏", bg: "bg-[#00aced]" },
                  { label: "Instagram", short: "IG", bg: "bg-[#e1306c]" },
                  { label: "YouTube", short: "▶", bg: "bg-[#bb0000]" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#main-content"
                    aria-label={s.label}
                    className={`flex h-8 w-8 items-center justify-center rounded-sm text-xs font-bold text-white transition hover:opacity-85 ${s.bg}`}
                  >
                    {s.short}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Important Links */}
            <div>
              <h3 className="mb-3.5 text-sm font-bold text-[#0b1941]">Important Links</h3>
              <ul className="space-y-2 text-[13px] text-[#1a5fb4]">
                {[
                  { label: "Hospital Overview", href: "/dashboard" },
                  { label: "Patients & Records", href: "/patients" },
                  { label: "Appointments & Queue", href: "/appointments" },
                  { label: "Clinical Workspace", href: "/clinical" },
                  { label: "Pharmacy & Dispensary", href: "/pharmacy" },
                  { label: "Batch Inventory", href: "/inventory" },
                  { label: "Admissions & Beds", href: "/admissions" },
                  { label: "Laboratory", href: "/laboratory" },
                  { label: "AI Clinical Assistant", href: "/ai-assistant" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Quick Links */}
            <div>
              <h3 className="mb-3.5 text-sm font-bold text-[#0b1941]">Quick Links</h3>
              <ul className="space-y-2 text-[13px] text-[#1a5fb4]">
                {[
                  { label: "Staff Sign In", href: "/login" },
                  { label: "Patient Registration", href: "/register" },
                  { label: "Patient Dashboard", href: "/portal/dashboard" },
                  { label: "Patient Appointments", href: "/portal/appointments" },
                  { label: "Health Records & Reports", href: "/portal/records" },
                  { label: "Prescriptions", href: "/portal/prescriptions" },
                  { label: "Bills & Payments", href: "/portal/billing" },
                  { label: "Billing & Accounts", href: "/billing" },
                  { label: "Staff & Access", href: "/staff" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Lower Deep Navy Bar (#0b3b78) */}
        <div className="bg-[#0b3b78] text-white">
          <div className="mx-auto max-w-[1320px] px-5 py-5 text-xs">
            {/* Policy Links Row */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 border-b border-white/20 pb-4 text-blue-100">
              {[
                "Disclaimer",
                "Copyright Policy",
                "Hyperlinking Policy",
                "Terms and Conditions",
                "Privacy Policy",
                "Accessibility Statement",
                "Web Information Manager",
                "Demo Data Notice",
              ].map((policy, idx, arr) => (
                <span key={policy} className="inline-flex items-center gap-3">
                  <a href="#main-content" className="hover:text-[#ffd700] hover:underline">
                    {policy}
                  </a>
                  {idx < arr.length - 1 && <span className="text-white/40">|</span>}
                </span>
              ))}
            </div>

            {/* Bottom Copyright + Last Updated + Visitor Counter */}
            <div className="mt-4 flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="text-center leading-6 text-blue-100 md:text-left">
                <p>
                  Copyright © 2026 <strong>MediCore</strong> · Hospital Management Platform
                </p>
                <p className="text-[11px] text-blue-200">
                  Built for Mumbai Port Authority Hospital · Interactive UI Demo with synthetic data only · Do not use for real patient records or clinical decisions.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-blue-100">
                  Last Updated On: <span className="text-white">31/12/2026, 12:15 pm</span>
                </span>
                <div className="flex items-center gap-2 rounded-md border border-[#e5e7eb] bg-[#f3f4f6] px-3 py-1.5 text-[#0b3b78] shadow-sm">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                    Visitor No.
                  </span>
                  <span className="font-mono text-sm font-bold tracking-[0.18em] text-[#0b3b78]">
                    0038812
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Accessibility Drawer & Language Modal */}
      <AccessibilityDrawer
        open={a11yOpen}
        onClose={() => setA11yOpen(false)}
        state={a11y}
        onChange={setA11y}
      />
      <LanguageModal
        open={langOpen}
        onClose={() => setLangOpen(false)}
        lang={lang}
        onSelect={setLang}
      />
    </div>
  );
}
