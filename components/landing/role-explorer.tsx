"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BedDouble,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  FlaskConical,
  LayoutDashboard,
  Package,
  Pill,
  ReceiptText,
  Settings2,
  ShieldCheck,
  Stethoscope,
  UserCircle,
  Users,
  Wallet,
} from "lucide-react";
import { DEMO_USERS, ROLE_LABELS, ROLE_ROUTES } from "@/lib/auth";
import type { UserRole } from "@/lib/auth";
import { useAuth } from "@/components/auth-provider";

const ROUTE_META: Record<string, { label: string; icon: typeof LayoutDashboard }> = {
  "/dashboard": { label: "Hospital Overview", icon: LayoutDashboard },
  "/patients": { label: "Patients & Records", icon: Users },
  "/appointments": { label: "Appointments & Queue", icon: CalendarDays },
  "/clinical": { label: "Clinical Workspace", icon: Stethoscope },
  "/pharmacy": { label: "Pharmacy & Dispensary", icon: Pill },
  "/inventory": { label: "Batch Inventory", icon: Package },
  "/admissions": { label: "Admissions & Beds", icon: BedDouble },
  "/laboratory": { label: "Laboratory & Diagnostics", icon: FlaskConical },
  "/billing": { label: "Billing & Payments", icon: ReceiptText },
  "/ai-assistant": { label: "AI Clinical Assistant", icon: BrainCircuit },
  "/staff": { label: "Staff & Access", icon: ShieldCheck },
  "/settings": { label: "Facility Settings", icon: Settings2 },
  "/portal/dashboard": { label: "My Overview", icon: LayoutDashboard },
  "/portal/appointments": { label: "Appointments", icon: CalendarDays },
  "/portal/records": { label: "Health Records & Reports", icon: FlaskConical },
  "/portal/prescriptions": { label: "Prescriptions", icon: Pill },
  "/portal/billing": { label: "Bills & Payments", icon: Wallet },
  "/portal/profile": { label: "My Profile", icon: UserCircle },
};

const ROLE_SUMMARIES: Record<UserRole, { tagline: string; highlights: string[] }> = {
  admin: {
    tagline: "Full administrative oversight across hospital operations, staff memberships, wards, and facility settings.",
    highlights: [
      "Monitor daily visits, OPD waiting time, bed occupancy & collections",
      "Oversee staff role assignments and operational queues",
      "Review AI assistant governance and department readiness",
    ],
  },
  doctor: {
    tagline: "Focused clinical workstation for encounters, diagnostic verification, inpatient review, and note drafting.",
    highlights: [
      "Document presenting complaints, history & examination findings",
      "Prepare structured note drafts with human approval controls",
      "Access admissions, laboratory orders & appointment schedule",
    ],
  },
  nurse: {
    tagline: "Care coordination hub for patient queues, ward beds, encounter notes, and laboratory tracking.",
    highlights: [
      "Track active OPD tokens and scheduled visits",
      "Monitor bed occupancy, admissions, cleaning & readiness",
      "Follow pending diagnostic orders and clinical updates",
    ],
  },
  receptionist: {
    tagline: "Front-desk desk for patient registration, token management, admissions check-in, and billing handoff.",
    highlights: [
      "Register new patients with duplicate-check workflow guidance",
      "Book appointments and manage walk-in queues",
      "Coordinate inpatient admissions and invoice creation",
    ],
  },
  pharmacist: {
    tagline: "Dedicated dispensary module with batch-level stock rotation, low-stock alerts, and expiry tracking.",
    highlights: [
      "Review incoming prescriptions and dispense status",
      "Monitor low-stock medicines and near-expiry batches",
      "Support FEFO batch picking and inventory updates",
    ],
  },
  lab_technician: {
    tagline: "Clean diagnostic queue focused strictly on test orders, specimen tracking, and report verification.",
    highlights: [
      "Follow specimen IDs from order intake to verification",
      "Keep lab technicians focused without unrelated finance clutter",
      "Prepare verified results for clinician & patient review",
    ],
  },
  billing: {
    tagline: "Structured accounts & collections desk for invoices, partial payments, and outstanding balances.",
    highlights: [
      "Generate invoices linked to visits and admissions",
      "Track paid, partially paid, and pending balances",
      "Monitor daily revenue collection metrics",
    ],
  },
  patient: {
    tagline: "Dedicated MediCore self-service portal for Mumbai Port Authority employees, pensioners, and families — separate from staff routes.",
    highlights: [
      "Review upcoming appointments and request visits locally",
      "View verified lab reports, summaries & prescriptions",
      "Check bills and maintain editable contact details",
    ],
  },
};

const roles = Object.keys(ROLE_LABELS) as UserRole[];

export function RoleExplorer() {
  const [selected, setSelected] = useState<UserRole>("admin");
  const { login } = useAuth();
  const router = useRouter();

  const user = DEMO_USERS[selected];
  const routes = ROLE_ROUTES[selected];
  const info = ROLE_SUMMARIES[selected];

  function handleLaunchDemo() {
    login(selected);
    router.push(selected === "patient" ? "/portal/dashboard" : "/dashboard");
  }

  return (
    <div className="space-y-5">
      {/* Horizontal tab bar matching government portal blue tabs */}
      <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Hospital and patient roles">
        {roles.map((role) => {
          const isActive = role === selected;
          return (
            <button
              key={role}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(role)}
              className={`rounded-md border px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                isActive
                  ? "border-[#0b3b78] bg-[#0b3b78] text-white shadow-sm ring-2 ring-[#f7a800] ring-offset-1"
                  : "border-blue-200 bg-white text-[#0b3b78] hover:border-[#0b3b78] hover:bg-blue-50"
              }`}
            >
              {ROLE_LABELS[role]}
            </button>
          );
        })}
      </div>

      {/* Role detail card */}
      <div className="overflow-hidden rounded-[12px] border border-blue-200 bg-white shadow-[0_6px_18px_rgba(0,0,0,0.12)] lg:grid lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-between bg-[#1f3f70] p-6 text-white sm:p-8">
          <div>
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-[#facc15] bg-[#0b1941] text-sm font-bold text-[#facc15]">
                {user.initials}
              </span>
              <div>
                <p className="text-lg font-bold leading-tight text-[#facc15]">{ROLE_LABELS[selected]}</p>
                <p className="text-xs text-blue-100">
                  Demo Officer / User: {user.name} · {user.department}
                </p>
              </div>
            </div>

            <div className="my-5 h-[2px] w-14 bg-[#facc15]" />

            <p className="text-sm leading-7 text-slate-100">{info.tagline}</p>

            <ul className="mt-5 space-y-2.5">
              {info.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-blue-50">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#facc15]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleLaunchDemo}
              className="inline-flex items-center gap-2 rounded-full bg-[#ffd700] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#172554] shadow-sm transition hover:bg-[#f2cc00]"
            >
              Launch {selected === "patient" ? "Patient Portal" : ROLE_LABELS[selected].split(" / ")[0]}
              <ArrowRight size={15} />
            </button>
            <span className="text-[11px] text-blue-200">Browser-local demo sign-in</span>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-white p-6 sm:p-8">
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0b3b78]">
                Authorized Modules ({routes.length})
              </h3>
              <span className="rounded bg-[#eef4ff] px-2.5 py-1 text-[11px] font-bold text-[#0056a6]">
                {selected === "patient" ? "Patient Portal Allowlist" : "Hospital Staff Allowlist"}
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {routes.map((route) => {
                const meta = ROUTE_META[route];
                if (!meta) return null;
                const Icon = meta.icon;
                return (
                  <div
                    key={route}
                    className="flex items-center gap-3 rounded-lg border border-gray-200 bg-[#f8fafc] px-3 py-2.5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-[#0b3b78] text-white">
                      <Icon size={15} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#0056a6]">{meta.label}</p>
                      <p className="truncate font-mono text-[10px] text-gray-500">{route}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-5 rounded-md border-l-4 border-[#f7a800] bg-amber-50 px-3.5 py-2.5 text-[11px] leading-5 text-amber-950">
            <strong>Security Advisory:</strong> Frontend allowlists govern UI navigation only. Production deployment must enforce role permissions and patient record ownership server-side in the NestJS API.
          </p>
        </div>
      </div>
    </div>
  );
}
