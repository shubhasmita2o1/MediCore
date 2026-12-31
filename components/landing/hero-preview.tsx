"use client";

import { useState } from "react";
import {
  Activity,
  BedDouble,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  FlaskConical,
  LayoutDashboard,
  Pill,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Wallet,
} from "lucide-react";
import { GovHospitalSeal } from "@/components/landing/gov-seal";

type PreviewTab = "staff" | "ai" | "patient";

const tabs: { id: PreviewTab; label: string }[] = [
  { id: "staff", label: "Staff Overview" },
  { id: "ai", label: "AI Assistant" },
  { id: "patient", label: "Patient Portal" },
];

const visitBars = [
  { day: "Mon", h: 48 },
  { day: "Tue", h: 70 },
  { day: "Wed", h: 57 },
  { day: "Thu", h: 83 },
  { day: "Fri", h: 66 },
  { day: "Sat", h: 93 },
  { day: "Sun", h: 38 },
];

const queuePreview = [
  { patient: "Ananya Sharma", meta: "Dr. Mehta · General Medicine", token: "Q-021", status: "Completed", cls: "bg-emerald-50 text-emerald-700" },
  { patient: "Rahul Mehta", meta: "Dr. Mehta · General Medicine", token: "Q-022", status: "In consult", cls: "bg-blue-50 text-[#0b3b78]" },
  { patient: "Priya Patil", meta: "Dr. Iyer · Cardiology", token: "Q-023", status: "Waiting", cls: "bg-amber-50 text-amber-800" },
];

export function HeroPreview() {
  const [active, setActive] = useState<PreviewTab>("staff");

  return (
    <div className="overflow-hidden rounded-[12px] border border-blue-200 bg-white shadow-[0_6px_18px_rgba(0,0,0,0.12)]">
      {/* Gov Navy Chrome Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0b3b78] px-4 py-2.5 text-white">
        <div className="flex items-center gap-2">
          <GovHospitalSeal size={26} />
          <span className="text-xs font-bold tracking-wide">
            Live Portal Preview
          </span>
        </div>

        <div className="flex items-center gap-1" role="tablist" aria-label="Workspace preview tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active === tab.id}
              onClick={() => setActive(tab.id)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                active === tab.id
                  ? "bg-[#f7a800] text-[#0b1941]"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Preview Body */}
      <div className="bg-[#eef2f7] p-4 sm:p-5">
        {active === "staff" && (
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue-200 pb-2.5">
              <div>
                <p className="text-sm font-bold text-[#0b3b78]">Hospital Operations Snapshot</p>
                <p className="text-[11px] text-slate-600">Dr. Mehta · General Administration (Demo Data)</p>
              </div>
              <span className="rounded bg-[#0b3b78] px-2 py-0.5 text-[10px] font-bold uppercase text-[#ffd700]">
                OPD Live
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: "Visits Today", value: "128", sub: "+12.8%", icon: Users },
                { label: "OPD Waiting", value: "16", sub: "~18 min", icon: Clock3 },
                { label: "Beds Filled", value: "74%", sub: "148/200", icon: BedDouble },
                { label: "Collections", value: "₹1.82L", sub: "+8.4%", icon: ReceiptText },
              ].map((k) => {
                const Icon = k.icon;
                return (
                  <div key={k.label} className="rounded-lg border border-blue-100 bg-white p-3">
                    <div className="flex items-center justify-between text-[#0b3b78]">
                      <Icon size={14} />
                      <span className="text-[10px] font-bold text-emerald-700">{k.sub}</span>
                    </div>
                    <p className="mt-1.5 text-lg font-bold leading-tight text-[#0b1941]">{k.value}</p>
                    <p className="text-[10px] font-medium text-slate-500">{k.label}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid gap-3 md:grid-cols-[1.05fr_1fr]">
              <div className="rounded-lg border border-blue-100 bg-white p-3.5">
                <div className="mb-2.5 flex items-center justify-between">
                  <p className="text-xs font-bold text-[#0b3b78]">Weekly Patient Footfall</p>
                  <Activity size={13} className="text-[#1a5fb4]" />
                </div>
                <div className="flex h-[96px] items-end gap-2 border-b border-gray-200 pb-1.5">
                  {visitBars.map((b, i) => (
                    <div key={b.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                      <div className="flex h-full w-full items-end justify-center">
                        <div
                          className={`w-full max-w-[20px] rounded-t ${
                            i === 5 ? "bg-[#f7a800]" : "bg-[#0b3b78]"
                          }`}
                          style={{ height: `${b.h}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-medium text-slate-500">{b.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-blue-100 bg-white p-3.5">
                <p className="mb-2 text-xs font-bold text-[#0b3b78]">Active OPD Token Queue</p>
                <div className="space-y-2">
                  {queuePreview.map((row) => (
                    <div
                      key={row.token}
                      className="flex items-center justify-between gap-2 border-b border-gray-100 pb-1.5 last:border-b-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-bold text-slate-900">{row.patient}</p>
                        <p className="truncate text-[10px] text-slate-500">{row.token} · {row.meta}</p>
                      </div>
                      <span className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold ${row.cls}`}>
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {active === "ai" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-lg bg-[#1f3f70] p-3.5 text-white">
              <div>
                <p className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-[#ffd700]">
                  <Sparkles size={11} /> Clinician-Controlled AI
                </p>
                <p className="mt-0.5 text-sm font-bold">Source-Grounded Clinical Note Drafting</p>
              </div>
              <BrainCircuit size={26} className="text-[#ffd700]" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-blue-100 bg-white p-3.5">
                <p className="text-xs font-bold text-[#0b3b78]">Encounter Input (ENC-2031)</p>
                <div className="mt-2 space-y-1.5 text-[11px] leading-5 text-slate-700">
                  <p><strong>Complaint:</strong> Persistent cough for 4 days.</p>
                  <p><strong>Allergies:</strong> No known drug allergies.</p>
                  <p><strong>Vitals:</strong> Afebrile, SpO₂ 98%, chest clear.</p>
                </div>
                <p className="mt-2.5 flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                  <CheckCircle2 size={13} /> Linked to encounter source
                </p>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-[#0b1941]">Draft Output</p>
                  <span className="rounded bg-[#f7a800] px-1.5 py-0.5 text-[9px] font-bold text-[#0b1941]">
                    REVIEW REQ.
                  </span>
                </div>
                <p className="mt-2 text-[11px] leading-5 text-slate-700">
                  Structured summary built only from clinician-entered context. Missing fields are flagged instead of inferred.
                </p>
                <p className="mt-2.5 flex items-center gap-1 text-[10px] font-semibold text-[#0b3b78]">
                  <ShieldCheck size={13} /> Never auto-signed by system
                </p>
              </div>
            </div>
          </div>
        )}

        {active === "patient" && (
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-blue-200 pb-2.5">
              <div>
                <p className="text-sm font-bold text-[#0b3b78]">Patient Self-Service Hub</p>
                <p className="text-[11px] text-slate-600">Aarav Sharma · Separate /portal/* Workspace</p>
              </div>
              <span className="rounded bg-[#ffd700] px-2 py-0.5 text-[10px] font-bold text-[#0b1941]">
                ISOLATED
              </span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              {[
                { label: "Next Visit", value: "28 Oct · 10:30 AM", sub: "Dr. Aanya Shah", icon: CalendarDays },
                { label: "Lab Reports", value: "3 Verified", sub: "Latest: CBC", icon: FileText },
                { label: "Balance Due", value: "₹850", sub: "Demo Invoice", icon: Wallet },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-lg border border-blue-100 bg-white p-3">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-blue-50 text-[#0b3b78]">
                      <Icon size={14} />
                    </span>
                    <p className="mt-2 text-[10px] text-slate-500">{item.label}</p>
                    <p className="text-xs font-bold text-[#0b1941]">{item.value}</p>
                    <p className="text-[10px] text-slate-500">{item.sub}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Stethoscope, label: "Appointments" },
                { icon: Pill, label: "Prescriptions" },
                { icon: FlaskConical, label: "Health Records" },
              ].map((q) => {
                const Icon = q.icon;
                return (
                  <div
                    key={q.label}
                    className="flex items-center justify-center gap-1.5 rounded-lg border border-blue-100 bg-white px-2 py-2.5 text-[11px] font-semibold text-[#0056a6]"
                  >
                    <Icon size={13} />
                    <span>{q.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom quick nav bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 bg-white px-4 py-2 text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1">
          <LayoutDashboard size={12} className="text-[#0b3b78]" />
          Role-aware Next.js 15 interface
        </span>
        <span className="font-semibold text-[#0056a6]">Synthetic Demo Environment</span>
      </div>
    </div>
  );
}
