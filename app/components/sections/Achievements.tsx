"use client";

import { Building2, CalendarDays, Check, ExternalLink, MapPin, Network, Users } from "lucide-react";
import { useState } from "react";
import { committeeRoles, initiatives, internationalActivities, internationalCategories, outreach, type InternationalCategory } from "../../data/portfolio";
import { Eyebrow, Reveal, SectionHeading, linkCard, textLink } from "../ui";

const Tile = ({ children }: { children: React.ReactNode }) => (
  <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-accent/10 text-accent">
    {children}
  </span>
);

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

export function International() {
  const [filter, setFilter] = useState<"All" | InternationalCategory>("All");
  const options = ["All", ...internationalCategories] as const;
  const count = (c: (typeof options)[number]) => (c === "All" ? internationalActivities.length : internationalActivities.filter((a) => a.category === c).length);
  const shown = filter === "All" ? internationalActivities : internationalActivities.filter((a) => a.category === filter);

  return (
    <section id="international" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="International Involvement" icon={<Network size={18} />} description="Olympiad leadership, training, research recognition and competition results." />

      <div role="group" aria-label="Filter by category" className="mb-8 inline-flex flex-wrap gap-1 rounded-2xl border border-line bg-surface p-1">
        {options.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${filter === c ? "bg-accent text-on-accent" : "text-fg-muted hover:bg-tint hover:text-fg"}`}
          >
            {c} <span className="ml-1 tabular-nums opacity-70">{count(c)}</span>
          </button>
        ))}
      </div>

      <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((item, idx) => (
          <Reveal as="li" key={item.title} delay={idx * 0.03} className="card flex flex-col rounded-2xl">
            {item.image && (
              <div className="relative h-40 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async" src={item.image} alt={item.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-canvas via-transparent to-transparent" />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5">
              <div className="mb-4 flex items-start justify-between gap-3">
                <Tile>
                  <item.icon size={20} strokeWidth={1.8} />
                </Tile>
                <span className="rounded-full border border-line bg-tint px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-fg-subtle">{item.category}</span>
              </div>
              <Eyebrow className="text-accent!">{item.role}</Eyebrow>
              <h3 className="mt-2 text-lg font-bold leading-snug text-fg">{item.title}</h3>
              <p className="mt-3 flex items-center gap-2 text-sm text-fg-muted">
                <MapPin size={14} aria-hidden="true" className="text-accent" />
                {item.location}
              </p>
              {item.link && (
                <a href={item.link} target="_blank" rel="noreferrer" className={`${textLink} mt-auto pt-4`}>
                  {item.linkLabel} <ExternalLink size={13} aria-hidden="true" />
                  <NewTab />
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function Leadership() {
  return (
    <section id="leadership" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="Leadership & Initiatives" icon={<Users size={18} />} />
      <ul className="grid gap-6 lg:grid-cols-2">
        {initiatives.map((item, index) => (
          <Reveal as="li" key={item.title} delay={index * 0.06} className="card rounded-3xl p-7">
            <Tile>
              <item.icon size={22} strokeWidth={1.8} />
            </Tile>
            <Eyebrow className="mt-5 text-accent!">{item.role}</Eyebrow>
            <h3 className="mt-2 text-2xl font-bold text-fg">{item.title}</h3>
            <p className="mt-3 leading-7 text-fg-muted">{item.description}</p>
            <ul className="mt-5 grid gap-2">
              {item.achievements.map((a) => (
                <li key={a} className="flex items-center gap-3 rounded-xl border border-line bg-tint px-3 py-2 text-sm text-fg-muted">
                  <span aria-hidden="true" className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>

      <h3 className="mb-6 mt-14 text-xl font-bold text-fg">Workshops, Outreach & Service</h3>
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {outreach.map((item, index) => (
          <Reveal as="li" key={item.title} delay={index * 0.03}>
            <a href={item.link} target="_blank" rel="noreferrer" className={`${linkCard} flex h-full gap-4 rounded-2xl p-5`}>
              <Tile>
                <item.icon size={20} strokeWidth={1.8} />
              </Tile>
              <span className="min-w-0">
                <Eyebrow className="text-accent!">{item.role}</Eyebrow>
                <span className="mt-1.5 block font-bold leading-snug text-fg">{item.title}</span>
                <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fg-subtle">
                  <span className="inline-flex items-center gap-1">
                    <CalendarDays size={12} aria-hidden="true" />
                    {item.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} aria-hidden="true" />
                    {item.place}
                  </span>
                </span>
              </span>
              <ExternalLink size={14} aria-hidden="true" className="ml-auto shrink-0 text-fg-subtle transition group-hover:text-accent" />
              <NewTab />
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function Committee() {
  return (
    <section id="committee" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="Committee & Organisational Roles" icon={<Building2 size={18} />} />
      <ul className="grid gap-4 md:grid-cols-2">
        {committeeRoles.map((role, index) => (
          <Reveal as="li" key={role.org} delay={index * 0.04} className="card flex flex-col rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-fg">{role.org}</h3>
            <p className="mt-2 text-sm leading-6 text-fg-muted">{role.title}</p>
            {role.link && (
              <a href={role.link} target="_blank" rel="noreferrer" className={`${textLink} mt-auto pt-4`}>
                {role.linkLabel} <ExternalLink size={13} aria-hidden="true" />
                <NewTab />
              </a>
            )}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
