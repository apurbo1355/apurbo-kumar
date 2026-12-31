"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Cpu, Eye, FlaskConical, Network, Sigma, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { stats } from "./data/portfolio";

type Area = {
  id: string;
  short: string;
  label: string;
  icon: LucideIcon;
  summary: string;
  points: string[];
  href: string;
  hrefLabel: string;
};

const AREAS: Area[] = [
  {
    id: "research",
    short: "Research",
    label: "Research",
    icon: FlaskConical,
    summary: "Applied AI research across engineering, healthcare and reliable machine learning.",
    points: [`${stats.published} published papers`, "ICCE 2026 (BUET) & IEEE", `${stats.underReview} papers under review`],
    href: "#publications",
    hrefLabel: "View publications",
  },
  {
    id: "math",
    short: "Math",
    label: "Mathematics",
    icon: Sigma,
    summary: "Olympiad training and leadership, from national camps to the international stage.",
    points: ["IMO 2026 — Deputy Leader", "IMSC 2026 — Deputy Leader & Trainer", "EMC 2026 — Local Organiser", "BdMO — Academic Coordinator"],
    href: "#international",
    hrefLabel: "View international work",
  },
  {
    id: "ai",
    short: "AI",
    label: "Artificial Intelligence",
    icon: BrainCircuit,
    summary: "Building and teaching AI, with a focus on systems that work outside the lab.",
    points: ["Founder, ML & AI Research Lab, Bangladesh", "Reinforcement & generative AI", "AI for engineering"],
    href: "#leadership",
    hrefLabel: "View initiatives",
  },
  {
    id: "ml",
    short: "ML",
    label: "Machine Learning",
    icon: Network,
    summary: "Models that respect physical constraints and report honest uncertainty.",
    points: ["Physics-constrained gradient boosting", "Conformal uncertainty", "Spurious-correlation mitigation"],
    href: "#paper-r2",
    hrefLabel: "Read the ML papers",
  },
  {
    id: "dl",
    short: "DL",
    label: "Deep Learning",
    icon: Cpu,
    summary: "Neural architectures for perception and structured prediction.",
    points: ["Transformers & CNNs", "Differentiable soft-masking", "Graduate Certificate in Applied AI Fundamentals"],
    href: "#courses",
    hrefLabel: "View courses",
  },
  {
    id: "cv",
    short: "CV",
    label: "Computer Vision",
    icon: Eye,
    summary: "Robust image models for clinical and low-resource settings.",
    points: ["Dermoscopic melanoma classification", "Diabetic retinopathy grading", "Shortcut auditing on AITEX"],
    href: "#paper-r3",
    hrefLabel: "Read the vision papers",
  },
];

export default function FocusMap() {
  const [activeId, setActiveId] = useState(AREAS[0].id);
  const active = AREAS.find((a) => a.id === activeId) ?? AREAS[0];

  return (
    <div className="section-shell relative z-10 pb-10">
      <div className="card rounded-3xl p-5 sm:p-6">
        <div className="relative mb-5 flex items-center justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-fg-subtle">Focus areas</p>
          <p className="hidden text-xs text-fg-subtle sm:block">Select an area to explore</p>
        </div>

        <div
          role="tablist"
          aria-label="Focus areas"
          onKeyDown={(e) => {
            const i = AREAS.findIndex((a) => a.id === activeId);
            const next = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? AREAS.length - 1 : null;
            if (next === null) return;
            e.preventDefault();
            const area = AREAS[(next + AREAS.length) % AREAS.length];
            setActiveId(area.id);
            document.getElementById(`focus-tab-${area.id}`)?.focus();
          }}
          className="relative grid grid-cols-3 gap-2 sm:grid-cols-6">
          <div className="pointer-events-none absolute left-[8%] right-[8%] top-5 hidden h-px bg-gradient-to-r from-cyan-400/0 via-cyan-400/40 to-indigo-400/0 sm:block" />
          {AREAS.map((area) => {
            const Icon = area.icon;
            const on = area.id === activeId;
            return (
              <button
                key={area.id}
                type="button"
                id={`focus-tab-${area.id}`}
                role="tab"
                tabIndex={on ? 0 : -1}
                aria-selected={on}
                aria-controls="focus-panel"
                onClick={() => setActiveId(area.id)}
                className="group relative flex flex-col items-center gap-2 rounded-2xl px-2 py-1 text-center "
              >
                <span
                  className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200 ${
                    on
                      ? "border-accent bg-accent/15 text-accent"
                      : "border-line bg-canvas text-fg-subtle group-hover:border-line-strong group-hover:text-fg"
                  }`}
                >
                  <Icon size={17} strokeWidth={1.8} />
                </span>
                <span className={`text-xs font-semibold transition-colors ${on ? "text-fg" : "text-fg-subtle group-hover:text-fg"}`}>
                  <span className="sm:hidden">{area.short}</span>
                  <span className="hidden sm:inline">{area.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div id="focus-panel" role="tabpanel" aria-labelledby={`focus-tab-${active.id}`} className="relative mt-5 min-h-[7.5rem] border-t border-line pt-5">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end"
            >
              <div>
                <h3 className="text-lg font-semibold text-fg">{active.label}</h3>
                <p className="mt-1.5 text-sm leading-6 text-fg-muted">{active.summary}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {active.points.map((p) => (
                    <li key={p} className="rounded-full border border-line bg-tint px-3 py-1 text-xs text-fg-muted">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={active.href}
                className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-accent transition-colors hover:text-accent-strong md:self-end"
              >
                {active.hrefLabel} <ArrowRight size={14} />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
