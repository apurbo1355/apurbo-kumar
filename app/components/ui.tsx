"use client";

import { MotionConfig, motion } from "framer-motion";
import type { ReactNode } from "react";

/** Turns transform animations off for visitors who ask for reduced motion (OS setting). */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fades content in once as it enters the viewport. */
export function Reveal({ children, className, delay = 0, as = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "article" | "li" }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut", delay: Math.min(delay, 0.3) }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({ title, icon, eyebrow, description, as: H = "h2" }: { title: string; icon: ReactNode; eyebrow?: string; description?: string; as?: "h2" | "h3" }) {
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow && <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>}
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-tint text-accent">{icon}</span>
        <H className={`${H === "h2" ? "text-3xl" : "text-2xl"} font-bold tracking-tight text-fg`}>{title}</H>
      </div>
      {description && <p className="mt-3 text-base leading-7 text-fg-muted">{description}</p>}
    </div>
  );
}

/** Small uppercase label used above card titles. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-subtle ${className}`}>{children}</p>;
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-line bg-tint px-2.5 py-1 text-xs text-fg-muted">{children}</span>;
}

/** Shared class for interactive cards (links). Static cards use plain "card". */
export const linkCard = "card group transition duration-200 hover:-translate-y-0.5 hover:border-line-strong";

export const textLink = "inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 transition-colors hover:text-accent-strong hover:underline";
