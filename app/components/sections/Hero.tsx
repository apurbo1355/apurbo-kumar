"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Atom, Binary, BrainCircuit, Cpu, Mail, Network, Sigma, Sparkles, Telescope } from "lucide-react";
import { useEffect, useState } from "react";
import FocusMap from "../../FocusMap";
import HeroBackdrop from "../../HeroBackdrop";
import { profile } from "../../data/portfolio";

const orbitSymbols = [BrainCircuit, Sigma, Cpu, Binary, Network, Atom];
const focusWords = ["AI Research", "Machine Learning", "Deep Learning", "Computer Vision", "Mathematics", "Engineering"];

function RotatingFocus() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % focusWords.length), 2800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="animate-text-reveal animate-text-delay-2 mt-6 flex items-center gap-3 text-lg">
      <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
      <span className="text-fg-subtle">Focused on</span>
      {/* Screen readers get the full list once instead of a changing word */}
      <span className="sr-only">{focusWords.join(", ")}</span>
      <span aria-hidden="true" className="relative inline-flex h-8 items-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={focusWords[index]}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="font-semibold text-fg"
          >
            {focusWords[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}

const secondaryButton =
  "inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-fg transition duration-200 hover:-translate-y-0.5 hover:border-accent/60";

export default function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-label="Introduction" className="relative overflow-hidden outline-none">
      <HeroBackdrop />
      <div className="section-shell relative z-10 grid gap-12 py-16 md:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="animate-text-reveal mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-tint px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
            <Sparkles size={13} aria-hidden="true" /> {profile.tagline}
          </p>
          <h1 className="animate-text-reveal text-5xl font-extrabold tracking-tight text-fg md:text-6xl">{profile.name}</h1>
          <p className="animate-text-reveal animate-text-delay-1 mt-4 text-xl font-medium leading-8">
            <span className="gradient-text">{profile.title}</span>
          </p>
          <RotatingFocus />
          <p className="animate-text-reveal animate-text-delay-3 mt-6 max-w-xl text-lg leading-8 text-fg-muted">{profile.summary}</p>
          <div className="animate-text-reveal animate-text-delay-4 mt-8 flex flex-wrap gap-3">
            <a href="#publications" className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-on-accent shadow-lg shadow-sky-950/20 transition duration-200 hover:-translate-y-0.5 hover:bg-accent-strong">
              View Research <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#about" className={secondaryButton}>
              Explore Portfolio <Telescope size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className={secondaryButton}>
              Contact Me <Mail size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="hero-photo relative mx-auto h-64 w-64 sm:h-80 sm:w-80 lg:ml-auto lg:mr-0 xl:h-[22rem] xl:w-[22rem]">
          <div className="absolute inset-0 rounded-full bg-linear-to-br from-sky-400/70 via-blue-500/30 to-indigo-500/70 p-[2px]">
            <div className="h-full w-full rounded-full bg-canvas" />
          </div>
          <div className="absolute inset-2.5 overflow-hidden rounded-full ring-1 ring-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.image} alt={`Portrait of ${profile.name}`} fetchPriority="high" className="h-full w-full object-cover object-[50%_30%]" />
          </div>
          <div aria-hidden="true" className="orbit-ring pointer-events-none absolute inset-0">
            {orbitSymbols.map((Icon, index) => (
              <div key={index} className="orbit-item" style={{ "--orbit-angle": `${(360 / orbitSymbols.length) * index}deg` } as React.CSSProperties}>
                <div className="orbit-icon">
                  <Icon size={18} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      <FocusMap />
    </section>
  );
}
