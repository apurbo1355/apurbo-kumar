"use client";

import emailjs from "@emailjs/browser";
import { ArrowRight, Building2, ExternalLink, FileText, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { profile } from "../../data/portfolio";
import { BrandIcon } from "../BrandIcons";
import { Eyebrow, SectionHeading } from "../ui";

const field =
  "w-full rounded-xl border border-line-strong bg-canvas/60 px-4 py-3 text-fg outline-none transition placeholder:text-fg-subtle focus:border-accent";

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    // Public EmailJS identifiers, read from .env.local (never committed).
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="card rounded-3xl p-7 md:p-8">
      <h3 className="text-xl font-semibold text-fg">Send a message</h3>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-fg-muted">Name</span>
          <input name="from_name" required autoComplete="name" className={field} type="text" placeholder="Your name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-fg-muted">Email</span>
          <input name="reply_to" required autoComplete="email" className={field} type="email" placeholder="you@example.com" />
        </label>
      </div>
      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-medium text-fg-muted">Subject</span>
        <input name="subject" required className={field} type="text" placeholder="Research collaboration" />
      </label>
      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-medium text-fg-muted">Message</span>
        <textarea name="message" required className={`${field} min-h-32`} placeholder="Write your message here..." />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent transition hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"} <ArrowRight size={16} aria-hidden="true" />
      </button>
      <p aria-live="polite" className="mt-4 min-h-5 text-sm font-medium">
        {status === "sent" && <span className="text-emerald-700 dark:text-emerald-400">Message sent — thank you! I&apos;ll get back to you soon.</span>}
        {status === "error" && (
          <span className="text-red-700 dark:text-red-400">
            Something went wrong sending your message. Please email{" "}
            <a className="underline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>{" "}
            directly instead.
          </span>
        )}
      </p>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="Contact" icon={<Mail size={18} />} description="Open to research collaboration, olympiad training and academic opportunities." />
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="card rounded-3xl p-7 md:p-8">
          <h3 className="text-xl font-semibold text-fg">Let’s connect</h3>
          <ul className="mt-6 space-y-4 text-fg-muted">
            {profile.emails.map((item) => (
              <li key={item.address} className="flex items-start gap-3">
                <Mail size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                <a href={`mailto:${item.address}`} className="min-w-0 hover:text-accent">
                  <span className="block break-all">{item.address}</span>
                  <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-fg-subtle">{item.label}</span>
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3">
              <MapPin size={18} aria-hidden="true" className="text-accent" /> {profile.location}
            </li>
            <li className="flex items-center gap-3">
              <Building2 size={18} aria-hidden="true" className="text-accent" /> {profile.base}
            </li>
          </ul>
          <div className="mt-8 border-t border-line pt-6">
            <Eyebrow>Research profiles</Eyebrow>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {profile.researchProfiles.map((item) => (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-xl border border-line bg-tint px-3 py-2.5 text-sm font-medium text-fg-muted transition hover:border-line-strong hover:text-fg">
                    <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white" style={{ backgroundColor: item.color }}>
                      {item.badge}
                    </span>
                    <span className="min-w-0 truncate">{item.label}</span>
                    <ExternalLink size={13} aria-hidden="true" className="ml-auto shrink-0 text-fg-subtle transition group-hover:text-accent" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas py-12 text-fg-muted">
      <div className="section-shell">
        <div className="flex flex-col items-center gap-8 border-b border-line pb-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div>
            <p className="text-2xl font-black tracking-tight">
              <span className="gradient-text">{profile.name}</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-6 text-fg-subtle">Research • Artificial Intelligence • Mathematics • Engineering</p>
          </div>
          <ul aria-label="Social links" className="flex items-center gap-3">
            {profile.socials.map((item) => {
              const external = !item.href.startsWith("mailto:");
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    aria-label={external ? `${item.label} (opens in a new tab)` : item.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-tint text-fg transition duration-200 hover:-translate-y-0.5 hover:border-line-strong"
                  >
                    <BrandIcon id={item.id} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-xs text-fg-subtle sm:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <Link href="/paper" className="flex items-center gap-2 transition-colors hover:text-accent">
            <FileText size={14} aria-hidden="true" className="text-accent" /> Read the paper edition
          </Link>
        </div>
      </div>
    </footer>
  );
}
