"use client";

import { BrainCircuit, ChevronRight, ExternalLink, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { profile, publications, researchDomains, stats, type PublicationStatus } from "../../data/portfolio";
import { Chip, Eyebrow, Reveal, SectionHeading, textLink } from "../ui";

export const statusStyles: Record<PublicationStatus, string> = {
  Published: "border-emerald-600/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-300/25 dark:text-emerald-300",
  "Under review": "border-amber-600/25 bg-amber-500/10 text-amber-800 dark:border-amber-300/25 dark:text-amber-200",
};

export function ResearchInterests() {
  return (
    <section id="research" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="Research Interests" icon={<BrainCircuit size={18} />} />
      <Reveal className="card rounded-3xl">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Research domains, areas and related work</caption>
            <thead>
              <tr className="border-b border-line text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-subtle">
                <th scope="col" className="px-6 py-4">Domain</th>
                <th scope="col" className="px-6 py-4">Research areas</th>
                <th scope="col" className="px-6 py-4">Related work</th>
              </tr>
            </thead>
            <tbody>
              {researchDomains.map((row) => (
                <tr key={row.domain} className="border-b border-line align-top transition-colors last:border-0 hover:bg-tint">
                  <th scope="row" className="px-6 py-5 font-normal">
                    <span className="flex items-center gap-3">
                      <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-accent/10 text-accent">
                        <row.icon size={17} strokeWidth={1.8} />
                      </span>
                      <span className="font-semibold text-fg">{row.domain}</span>
                    </span>
                  </th>
                  <td className="px-6 py-5">
                    <div className="flex flex-wrap gap-1.5">
                      {row.areas.map((area) => (
                        <Chip key={area}>{area}</Chip>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <ul className="space-y-1.5">
                      {row.work.map((w) => (
                        <li key={w.label}>
                          <a href={w.href} className={textLink}>
                            {w.label} <ChevronRight size={13} aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <ul aria-label="Research profiles" className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {profile.researchProfiles.map((item) => (
          <li key={item.label}>
            <a href={item.href} target="_blank" rel="noreferrer" className="card group flex items-center gap-3 rounded-2xl px-4 py-3.5 transition hover:-translate-y-0.5 hover:border-line-strong">
              <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white" style={{ backgroundColor: item.color }}>
                {item.badge}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-fg">{item.label}</span>
                <span className="block truncate text-xs text-fg-subtle transition group-hover:text-accent">{item.display}</span>
              </span>
              <ExternalLink size={14} aria-hidden="true" className="ml-auto shrink-0 text-fg-subtle transition group-hover:text-accent" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

const FILTERS = ["All", "Published", "Under review"] as const;
type Filter = (typeof FILTERS)[number];

export function Publications() {
  const [filter, setFilter] = useState<Filter>("All");
  const counts: Record<Filter, number> = { All: publications.length, Published: stats.published, "Under review": stats.underReview };
  const shown = filter === "All" ? publications : publications.filter((p) => p.status === filter);

  // Links such as #paper-r4 must always land on a visible card, so show everything when one is followed.
  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith("#paper-")) return;
      setFilter("All");
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <section id="publications" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="Publications" icon={<Search size={18} />} description={`${stats.published} published and ${stats.underReview} under review, ${stats.firstAuthor} as lead author.`} />

      <div role="group" aria-label="Filter publications" className="mb-8 inline-flex flex-wrap gap-1 rounded-full border border-line bg-surface p-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${filter === f ? "bg-accent text-on-accent" : "text-fg-muted hover:bg-tint hover:text-fg"}`}
          >
            {f} <span className="ml-1 tabular-nums opacity-70">{counts[f]}</span>
          </button>
        ))}
      </div>

      <ul className="grid gap-6 lg:grid-cols-2">
        {shown.map((item, index) => (
          <Reveal as="li" key={item.id} delay={index * 0.05} className="h-full">
            <article id={`paper-${item.id}`} className="card flex h-full scroll-mt-24 flex-col rounded-3xl">
              <div className="relative h-48 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async" src={item.thumbnail} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-canvas via-canvas/10 to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${statusStyles[item.status]}`}>{item.status}</span>
                  <Eyebrow>{item.role === "Author" ? "Lead author" : "Co-author"}</Eyebrow>
                </div>
                <h3 className="text-lg font-bold leading-snug text-fg">{item.title}</h3>
                <p className="mt-2 text-sm font-medium text-fg-subtle">
                  {profile.name} — {item.role}
                </p>
                <p className="mt-4 text-sm leading-6 text-fg-muted">{item.summary}</p>
                <div className="mb-6 mt-5 flex flex-wrap gap-2">
                  {item.keywords.map((keyword) => (
                    <Chip key={keyword}>{keyword}</Chip>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-sm">
                  <span className="text-fg-subtle">
                    {item.venue ?? "Manuscript under peer review"}
                    {item.publisher && ` · ${item.publisher}`}
                  </span>
                  {item.link && (
                    <a href={item.link} target="_blank" rel="noreferrer" className={textLink}>
                      Read paper <ExternalLink size={14} aria-hidden="true" />
                      <span className="sr-only">: {item.title} (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
