"use client";

import { CalendarDays, ExternalLink, NotebookPen } from "lucide-react";
import { useState } from "react";
import { sortedLog } from "../../data/portfolio";
import { Reveal, SectionHeading, textLink } from "../ui";

const PAGE = 6;

/** Fixed locale and UTC so server and browser print the same date. */
const formatDay = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function DailyLog() {
  const [tag, setTag] = useState("All");
  const [limit, setLimit] = useState(PAGE);

  // Hidden on the live site until there is at least one entry; a hint shows during local development.
  if (sortedLog.length === 0) {
    if (process.env.NODE_ENV !== "development") return null;
    return (
      <section id="daily-log" className="section-shell scroll-mt-20 py-14 md:py-20">
        <SectionHeading title="Daily Log" icon={<NotebookPen size={18} />} />
        <p className="card rounded-2xl p-6 text-sm text-fg-muted">
          No entries yet. Add activities to <code className="font-mono text-accent">dailyLog</code> in <code className="font-mono text-accent">app/data/portfolio.ts</code>. This note
          only appears in development; on the live site the section stays hidden until the first entry exists.
        </p>
      </section>
    );
  }

  const tags = ["All", ...new Set(sortedLog.flatMap((e) => e.tags ?? []))];
  const filtered = tag === "All" ? sortedLog : sortedLog.filter((e) => e.tags?.includes(tag));
  const shown = filtered.slice(0, limit);

  return (
    <section id="daily-log" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="Daily Log" icon={<NotebookPen size={18} />} description="Day-to-day work in research, training and leadership." />

      {tags.length > 2 && (
        <div role="group" aria-label="Filter log by tag" className="mb-8 inline-flex flex-wrap gap-1 rounded-2xl border border-line bg-surface p-1">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tag === t}
              onClick={() => {
                setTag(t);
                setLimit(PAGE);
              }}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${tag === t ? "bg-accent text-on-accent" : "text-fg-muted hover:bg-tint hover:text-fg"}`}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      <ol className="relative ml-3 border-l border-line">
        {shown.map((entry, index) => (
          <Reveal as="li" key={`${entry.date}-${entry.title}`} delay={index * 0.03} className="relative mb-6 pl-8 last:mb-0">
            <span aria-hidden="true" className="absolute -left-[7px] top-6 h-3.5 w-3.5 rounded-full border-2 border-accent bg-canvas" />
            <article className="card rounded-2xl p-5 md:flex md:gap-5">
              {entry.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img loading="lazy" decoding="async" src={entry.image} alt="" className="mb-4 aspect-video w-full rounded-xl object-cover md:mb-0 md:w-56 md:shrink-0" />
              )}
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fg-subtle">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={13} aria-hidden="true" />
                    <time dateTime={entry.date}>{formatDay(entry.date)}</time>
                  </span>
                  {entry.tags?.map((t) => (
                    <span key={t} className="rounded-full border border-line bg-tint px-2 py-0.5 text-[11px] text-fg-muted">
                      {t}
                    </span>
                  ))}
                </p>
                <h3 className="mt-2 text-lg font-bold leading-snug text-fg">{entry.title}</h3>
                {entry.note && <p className="mt-2 text-sm leading-6 text-fg-muted">{entry.note}</p>}
                {entry.link && (
                  <a href={entry.link} target="_blank" rel="noreferrer" className={`${textLink} mt-3`}>
                    {entry.linkLabel ?? "Details"} <ExternalLink size={13} aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </ol>

      {filtered.length > limit && (
        <button type="button" onClick={() => setLimit((l) => l + PAGE)} className="ml-11 mt-6 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg-muted transition-colors hover:border-accent hover:text-fg">
          Show more ({filtered.length - limit} older)
        </button>
      )}
    </section>
  );
}
