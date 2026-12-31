"use client";

import { ExternalLink, Newspaper, PenLine, Play, Sparkles } from "lucide-react";
import { useState } from "react";
import { articles, pressFeatures, videos } from "../../data/portfolio";
import { Eyebrow, Reveal, SectionHeading, linkCard } from "../ui";

/** Shows the thumbnail first and loads the YouTube player only after a click. */
function VideoCard({ id, title, index }: { id: string; title?: string; index: number }) {
  const [playing, setPlaying] = useState(false);
  const label = title ?? `Video ${index + 1}`;
  return (
    <figure className="card rounded-3xl p-3">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={label}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play: ${label}`} className="group absolute inset-0 h-full w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="h-full w-full object-cover opacity-90 transition group-hover:opacity-100" />
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/70 text-white ring-1 ring-white/30 transition group-hover:scale-105 group-hover:bg-red-600">
                <Play size={22} className="ml-0.5" fill="currentColor" />
              </span>
            </span>
          </button>
        )}
      </div>
      {title && <figcaption className="px-1 pt-3 text-sm font-medium text-fg-muted">{title}</figcaption>}
    </figure>
  );
}

export function MediaVideos() {
  return (
    <section id="media" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="Media, Talks & Interviews" icon={<Sparkles size={18} />} />
      <ul className="grid gap-6 md:grid-cols-2">
        {videos.map((v, index) => (
          <Reveal as="li" key={v.id} delay={index * 0.03}>
            <VideoCard id={v.id} title={v.title} index={index} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function LinkGrid({ items, icon: Icon }: { items: { id: string; outlet: string; title: string; date: string; link: string }[]; icon: typeof Newspaper }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item, index) => (
        <Reveal as="li" key={item.id} delay={index * 0.03}>
          <a href={item.link} target="_blank" rel="noreferrer" className={`${linkCard} flex h-full flex-col rounded-2xl p-5`}>
            <span className="mb-4 flex items-center justify-between gap-3">
              <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-accent/10 text-accent">
                <Icon size={18} strokeWidth={1.8} />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-subtle">{item.date}</span>
            </span>
            <Eyebrow className="text-accent!">{item.outlet}</Eyebrow>
            <span className="mt-2 block text-lg font-bold leading-snug text-fg">{item.title}</span>
            <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-medium text-accent">
              Read article <ExternalLink size={14} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </span>
          </a>
        </Reveal>
      ))}
    </ul>
  );
}

export function Press() {
  return (
    <section id="press" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="Newspaper Features" icon={<Newspaper size={18} />} />
      <LinkGrid items={pressFeatures} icon={Newspaper} />
    </section>
  );
}

export function Articles() {
  return (
    <section id="articles" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="Articles & Columns" icon={<PenLine size={18} />} />
      <LinkGrid items={articles} icon={PenLine} />
    </section>
  );
}
