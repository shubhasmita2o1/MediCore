"use client";

import { useEffect } from "react";
import { Contrast, EyeOff, Link2, Minus, Plus, RotateCcw, Sparkles, Sun, X } from "lucide-react";
import { LANG_LABELS } from "@/components/landing/gov-i18n";
import type { LangCode } from "@/components/landing/gov-i18n";

export type A11yState = {
  darkContrast: boolean;
  invert: boolean;
  saturate: boolean;
  highlightLinks: boolean;
  hideImages: boolean;
  fontScale: number;
};

export const DEFAULT_A11Y: A11yState = {
  darkContrast: false,
  invert: false,
  saturate: false,
  highlightLinks: false,
  hideImages: false,
  fontScale: 1,
};

export function AccessibilityDrawer({
  open,
  onClose,
  state,
  onChange,
}: {
  open: boolean;
  onClose: () => void;
  state: A11yState;
  onChange: (next: A11yState) => void;
}) {
  useEffect(() => {
    const html = document.documentElement;
    html.style.setProperty("--font-scale", String(state.fontScale));
    html.classList.toggle("a11y-dark-contrast", state.darkContrast);
    html.classList.toggle("a11y-invert", state.invert);
    html.classList.toggle("a11y-saturate", state.saturate);
    html.classList.toggle("a11y-highlight-links", state.highlightLinks);
    html.classList.toggle("a11y-hide-images", state.hideImages);
  }, [state]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const toggle = (key: keyof Omit<A11yState, "fontScale">) =>
    onChange({ ...state, [key]: !state[key] });

  const adjustScale = (delta: number) => {
    const next = Math.min(1.25, Math.max(0.85, Math.round((state.fontScale + delta) * 100) / 100));
    onChange({ ...state, fontScale: next });
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end" role="dialog" aria-modal="true" aria-label="Accessibility Controls">
      <button
        type="button"
        aria-label="Close accessibility controls"
        className="absolute inset-0 bg-slate-950/45"
        onClick={onClose}
      />
      <aside className="relative z-10 flex h-full w-full max-w-[340px] flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-200 bg-[#0b3b78] px-5 py-4 text-white">
          <div>
            <h2 className="text-base font-bold">Accessibility Controls</h2>
            <p className="text-[11px] text-blue-100">GIGW-style viewing preferences</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-md p-1.5 text-white hover:bg-white/15"
          >
            <X size={19} />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          <button
            type="button"
            onClick={() => onChange(DEFAULT_A11Y)}
            className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-[#d32f2f] bg-white px-4 py-2.5 text-sm font-semibold text-[#d32f2f] transition hover:bg-red-50"
          >
            <RotateCcw size={16} />
            Reset All
          </button>

          {/* Font size */}
          <div className="rounded-lg border border-gray-200 p-4">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-600">Text Size Adjustment</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => adjustScale(-0.08)}
                className="flex flex-1 items-center justify-center gap-1 rounded-md border border-gray-300 py-2 text-sm font-bold text-[#0b3b78] hover:bg-blue-50"
              >
                <Minus size={14} /> A-
              </button>
              <span className="w-16 text-center text-xs font-semibold text-gray-700">
                {Math.round(state.fontScale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => adjustScale(0.08)}
                className="flex flex-1 items-center justify-center gap-1 rounded-md border border-gray-300 py-2 text-sm font-bold text-[#0b3b78] hover:bg-blue-50"
              >
                A+ <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Toggles grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { key: "darkContrast" as const, label: "Dark Contrast", icon: Contrast },
              { key: "invert" as const, label: "Invert Colors", icon: Sun },
              { key: "saturate" as const, label: "Saturation", icon: Sparkles },
              { key: "highlightLinks" as const, label: "Highlight Links", icon: Link2 },
              { key: "hideImages" as const, label: "Hide Images", icon: EyeOff },
            ].map((item) => {
              const Icon = item.icon;
              const active = state[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggle(item.key)}
                  aria-pressed={active}
                  className={`flex flex-col items-center justify-center gap-2 rounded-lg border p-3.5 text-center text-xs font-semibold transition ${
                    active
                      ? "border-[#0b3b78] bg-[#0b3b78] text-white shadow-sm"
                      : "border-gray-200 bg-gray-50 text-gray-800 hover:border-[#0b3b78] hover:bg-blue-50"
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-gray-200 bg-gray-50 px-5 py-3 text-[11px] text-gray-500">
          Preferences apply locally in your browser during this session.
        </div>
      </aside>
    </div>
  );
}

export function LanguageModal({
  open,
  onClose,
  lang,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  lang: LangCode;
  onSelect: (code: LangCode) => void;
}) {
  if (!open) return null;
  const codes = Object.keys(LANG_LABELS) as LangCode[];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Language Selection">
      <button type="button" aria-label="Close language modal" className="absolute inset-0 bg-slate-950/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-sm overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-[#0b3b78] px-5 py-4 text-white">
          <h2 className="text-base font-bold">Language Selection</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-md p-1 hover:bg-white/15">
            <X size={18} />
          </button>
        </div>

        <div className="space-y-2.5 p-5">
          {codes.map((code) => {
            const meta = LANG_LABELS[code];
            const active = code === lang;
            return (
              <button
                key={code}
                type="button"
                onClick={() => {
                  onSelect(code);
                  onClose();
                }}
                className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left transition ${
                  active
                    ? "border-[#0b3b78] bg-blue-50 text-[#0b3b78]"
                    : "border-gray-200 bg-white text-gray-800 hover:border-[#1a5fb4] hover:bg-slate-50"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className={`inline-flex h-8 w-8 items-center justify-center rounded-md text-xs font-bold ${active ? "bg-[#0b3b78] text-white" : "bg-gray-100 text-gray-700"}`}>
                    {meta.short}
                  </span>
                  <span>
                    <span className="block text-sm font-bold">{meta.native}</span>
                    <span className="block text-[11px] text-gray-500">{meta.label}</span>
                  </span>
                </span>
                {active && (
                  <span className="rounded-full bg-[#f7a800] px-2.5 py-0.5 text-[10px] font-bold text-[#0b1941]">
                    Active
                  </span>
                )}
              </button>
            );
          })}
          <p className="pt-2 text-center text-xs text-gray-500">
            Current language: <strong className="text-[#0b3b78]">{LANG_LABELS[lang].label}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
