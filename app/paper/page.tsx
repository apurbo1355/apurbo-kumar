import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import PrintButton from "./PrintButton";
import { articles, committeeRoles, courses, education, initiatives, inWords, internationalActivities, outreach, pressFeatures, profile, publications, researchDomains, skillGroups, sortedLog, stats, videos } from "../data/portfolio";

const serif = Source_Serif_4({ subsets: ["latin"], style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  title: "Paper Edition",
  description: "The portfolio of Apurbo Kumar, typeset like a research paper.",
  alternates: { canonical: "/paper" },
};

/* Everything below is derived from app/data/portfolio.ts, the same source as the main site. */
const nb = (s: string) => s.replace("Co-author", "Co\u2011author").replace("Under review", "Under\u00a0review");
const references = [
  ...pressFeatures.map((p) => ({ text: `${p.outlet}. “${p.title}.” ${p.date}.`, link: p.link })),
  ...articles.map((a) => ({ text: `A. Kumar. “${a.title}.” ${a.outlet}, ${a.date}.`, link: a.link })),
];
const articleRefs = articles.map((_, i) => `[${pressFeatures.length + i + 1}]`).join(", ");
const imoIdx = pressFeatures.flatMap((p, i) => (p.topic === "IMO 2026" ? [i + 1] : []));
const imoRefs = imoIdx.length > 1 ? `[${imoIdx[0]}]–[${imoIdx[imoIdx.length - 1]}]` : imoIdx.map((i) => `[${i}]`).join("");
const interests = [...new Set(researchDomains.flatMap((d) => d.areas))];

function H2({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <h2 className="mb-2 mt-7 break-after-avoid text-[17px] font-bold">
      <span className="mr-3">{n}</span>
      <span className="[font-variant:small-caps] tracking-wide">{children}</span>
    </h2>
  );
}

function H3({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <h3 className="mb-1 mt-4 break-after-avoid text-[15px] font-bold">
      <span className="mr-2">{n}</span>
      {children}
    </h3>
  );
}

function Table({ caption, head, rows }: { caption: string; head: string[]; rows: React.ReactNode[][] }) {
  return (
    <figure className="my-6 break-inside-avoid [column-span:all]">
      <figcaption className="mb-2 text-center text-[13px]">
        <span className="font-bold">{caption.split(":")[0]}:</span>
        {caption.slice(caption.indexOf(":") + 1)}
      </figcaption>
      <div className="overflow-x-auto">
        <table className="w-full border-y-2 border-[#1a1a1a] text-left text-[13px] leading-snug">
          <thead>
            <tr className="border-b border-[#1a1a1a]">
              {head.map((h) => (
                <th key={h} className="px-2 py-1.5 font-bold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="align-top">
                {r.map((c, j) => (
                  <td key={j} className="px-2 py-1.5">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

const a = "text-[#1f4e9c] underline decoration-[#1f4e9c]/30 underline-offset-2 hover:decoration-[#1f4e9c]";

export default function PaperPage() {
  const supers = education.map((_, i) => i + 1).join(",");
  return (
    <div className={`${serif.className} paper-edition min-h-screen bg-[#e8e5de] px-3 py-6 text-[#1a1a1a] sm:px-6 sm:py-10`}>
      <nav data-print-hide aria-label="Paper edition" className="mx-auto mb-4 flex max-w-[880px] items-center justify-between text-[13px] text-[#555]">
        <Link href="/" className="hover:text-[#1a1a1a]">← Back to main site</Link>
        <div className="flex items-center gap-3">
          <span className="hidden italic sm:inline">Paper edition</span>
          <PrintButton />
        </div>
      </nav>

      <article className="paper-sheet relative mx-auto max-w-[880px] bg-[#fffdf8] px-6 py-10 shadow-[0_2px_24px_rgba(0,0,0,0.12)] sm:px-14 sm:py-14 lg:px-16">
        {/* margin identifier, like a preprint stamp */}
        <p aria-hidden="true" className="absolute left-3 top-40 hidden origin-top-left -translate-x-full -rotate-90 whitespace-nowrap font-mono text-[11px] tracking-wide text-[#9a958c] lg:block">
          portfolio:2701.0001v1 [cs.LG · math.HO · eng.CIV] · 1 Jan 2027
        </p>

        <header className="text-center">
          <p className="text-[12px] uppercase tracking-[0.2em] text-[#666]">Preprint · Personal Portfolio</p>
          <h1 className="mx-auto mt-4 max-w-2xl text-[28px] font-bold leading-tight sm:text-[32px]">
            {profile.name}: Research in Artificial Intelligence, Mathematics and Engineering
          </h1>
          <p className="mt-5 text-[17px]">
            {profile.name}
            <sup>{supers}</sup>
          </p>
          <div className="mt-2 text-[13px] leading-6 text-[#444]">
            {education.map((e, i) => (
              <p key={e.id}>
                <sup>{i + 1}</sup>
                {e.department}, {e.university}
              </p>
            ))}
            <p className="mt-1 font-mono text-[12px]">{profile.emails.filter((e) => e.label !== "Math Olympiad").map((e) => e.address).join(" · ")}</p>
          </div>
        </header>

        <section className="mx-auto mt-8 max-w-2xl">
          <h2 className="text-center text-[15px] font-bold">Abstract</h2>
          <p className="mt-2 text-justify text-[14px] leading-relaxed [hyphens:auto]">
            This document presents the work of an undergraduate researcher exploring artificial intelligence, machine
            learning, computer vision, reinforcement learning and interdisciplinary engineering applications. We report{" "}
            {inWords(stats.published)} published papers and {inWords(stats.underReview)} under review, spanning
            physics-constrained learning for geotechnical risk, shortcut-robust medical imaging and reliable evaluation
            protocols. In parallel, we describe sustained contributions to mathematics education — from national olympiad
            coordination to serving as Deputy Leader of the Bangladesh team at the International Mathematical Olympiad 2026 —
            together with founder-led initiatives in research training and student opportunity.
          </p>
          <p className="mt-3 text-[13.5px]">
            <span className="font-bold italic">Keywords:</span> machine learning · computer vision · conformal uncertainty ·
            shortcut learning · mathematical olympiads · civil engineering
          </p>
        </section>

        <div className="mt-8 border-t border-[#1a1a1a]/20 pt-2 text-justify text-[14.5px] leading-[1.7] [hyphens:auto] lg:columns-2 lg:gap-10">
          <H2 n="1">Introduction</H2>
          <p>
            {profile.about[0]} His work sits where engineering problems meet statistical learning: models that respect
            physical constraints, report calibrated uncertainty and do not exploit spurious cues.
          </p>
          <figure className="my-5 break-inside-avoid">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.image} alt={`Portrait of ${profile.name}`} className="mx-auto aspect-square w-48 object-cover object-[50%_30%] grayscale-[30%]" />
            <figcaption className="mt-2 text-center text-[12.5px]">
              <span className="font-bold">Figure 1:</span> The author.
            </figcaption>
          </figure>
          <p>
            Beyond research, he has trained and led mathematics olympiad teams nationally and internationally, and founded
            initiatives including the {initiatives.map((i) => i.title).join(" and the ")}. The remainder of this document is organised as follows: Section 2 summarises education,
            Section 3 research, Section 4 international involvement and Section 5 leadership and service.
          </p>

          <H2 n="2">Education</H2>
          <p>The author is enrolled in {inWords(stats.degrees)} concurrent undergraduate programmes (Table 1).</p>
          <Table caption="Table 1: Degree programmes." head={["Institution", "Programme"]} rows={education.map((e) => [e.university, e.degree])} />

          <H2 n="3">Research</H2>
          <H3 n="3.1">Interests</H3>
          <p>{interests.join(", ")}.</p>
          <H3 n="3.2">Approach</H3>
          <p>A recurring theme is learning that generalises honestly. Formally, the work favours objectives of the form</p>
          <div className="my-3 flex items-center justify-center gap-6 break-inside-avoid italic">
            <span>
              min<sub>θ</sub> 𝔼<sub>(x,y)</sub>[ ℓ(f<sub>θ</sub>(x), y) ] + λ Ω(θ)
              <span className="not-italic"> s.t. </span>∂f<sub>θ</sub>/∂x<sub>k</sub> ≥ 0
            </span>
            <span className="not-italic">(1)</span>
          </div>
          <p>
            where Ω encodes domain structure and the constraint in Eq. (1) imposes physically motivated monotonicity, paired
            with group-disjoint validation and conformal prediction to quantify what the model does not know.
          </p>
          <H3 n="3.3">Publications</H3>
          <p>Table 2 lists published and submitted papers.</p>
          <Table
            caption="Table 2: Publications. Links open the published version where available."
            head={["Title", "Role", "Venue", "Status"]}
            rows={publications.map((p) => [
              p.link ? <a key="t" href={p.link} target="_blank" rel="noreferrer" className={a}>{p.title}</a> : p.title,
              nb(p.role),
              p.venue ? `${p.venue}${p.publisher ? ` (${p.publisher})` : ""}` : "—",
              <span key="s" className={p.status === "Published" ? "whitespace-nowrap font-semibold" : "whitespace-nowrap italic"}>{nb(p.status)}</span>,
            ])}
          />
          <p>
            Author profiles:{" "}
            {profile.researchProfiles.map((r, i) => (
              <span key={r.label}>
                <a href={r.href} target="_blank" rel="noreferrer" className={a}>{r.label === "ORCID" ? `ORCID ${r.display}` : r.label}</a>
                {i < profile.researchProfiles.length - 2 ? ", " : i === profile.researchProfiles.length - 2 ? " and " : "."}
              </span>
            ))}
          </p>

          <H2 n="4">International Involvement</H2>
          <p>
            International roles span olympiad leadership, training and competition results (Table 3). Press coverage of the
            IMO 2026 campaign appears in {imoRefs}.
          </p>
          <Table
            caption="Table 3: International roles and results."
            head={["Event", "Role / Result", "Location"]}
            rows={internationalActivities.map((r) => [
              r.link ? <a key="e" href={r.link} target="_blank" rel="noreferrer" className={a}>{r.title}</a> : r.title,
              r.role,
              r.location,
            ])}
          />

          <H2 n="5">Leadership and Service</H2>
          <H3 n="5.1">Initiatives</H3>
          <p>
            {initiatives.map((it) => (
              <span key={it.title}>
                <span className="italic">{it.title}</span> ({it.role}): {it.achievements.join(", ").toLowerCase()}.{" "}
              </span>
            ))}
          </p>
          <H3 n="5.2">Organisational roles</H3>
          <ul className="ml-5 list-disc">
            {committeeRoles.map((r) => (
              <li key={r.org}>
                <span className="italic">{r.org}</span> — {r.title}.
              </li>
            ))}
          </ul>
          <H3 n="5.3">Workshops, outreach and service</H3>
          <ul className="ml-5 list-disc">
            {outreach.map((o) => (
              <li key={o.title}>
                {o.role}, <a href={o.link} target="_blank" rel="noreferrer" className={a}>{o.title}</a>, {o.place} ({o.date}).
              </li>
            ))}
          </ul>

          <H2 n="6">Certifications and Skills</H2>
          <p>
            {courses.map((c) => `${c.name} (${c.organization})`).join("; ")}. {skillGroups.map((g) => `${g.title}: ${g.items.join(", ")}.`).join(" ")}
          </p>

          <H2 n="7">Media</H2>
          <p>
            Talks, interviews and project demonstrations are available as recordings [V1]–[V{stats.videos}], including the
            AgniShikha demonstration for NASA Space Apps 2026 [V1]. Popular-science writing appears in {articleRefs}.
          </p>

          {sortedLog.length > 0 && (
            <>
              <H2 n="8">Recent Activity</H2>
              <ul className="ml-5 list-disc">
                {sortedLog.slice(0, 10).map((e) => (
                  <li key={`${e.date}-${e.title}`}>
                    <span className="whitespace-nowrap font-mono text-[12.5px]">{e.date}</span> —{" "}
                    {e.link ? <a href={e.link} target="_blank" rel="noreferrer" className={a}>{e.title}</a> : e.title}
                    {e.note && `. ${e.note}`}
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2 className="mb-2 mt-7 text-[17px] font-bold [font-variant:small-caps]">Acknowledgements</h2>
          <p>
            The author thanks the teams, mentors and students he has worked with. For collaboration, write to{" "}
            <a href={`mailto:${profile.email}`} className={a}>{profile.email}</a> or connect on{" "}
            {profile.socials
              .filter((s) => s.id === "linkedin" || s.id === "github")
              .map((s, i) => (
                <span key={s.id}>
                  {i > 0 && " and "}
                  <a href={s.href} target="_blank" rel="noreferrer" className={a}>{s.label}</a>
                </span>
              ))}
            .
          </p>

          <h2 className="mb-2 mt-7 text-[17px] font-bold [font-variant:small-caps]">References</h2>
          <ol className="space-y-1.5 text-left text-[12.5px] leading-snug">
            {references.map((r, i) => (
              <li key={r.link} className="grid grid-cols-[2.2rem_1fr]">
                <span>[{i + 1}]</span>
                <a href={r.link} target="_blank" rel="noreferrer" className="hover:text-[#1f4e9c]">{r.text}</a>
              </li>
            ))}
            {videos.map((v, i) => (
              <li key={v.id} className="grid grid-cols-[2.2rem_1fr]">
                <span>[V{i + 1}]</span>
                <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer" className="break-all hover:text-[#1f4e9c]">
                  {v.title ? `${v.title}. ` : "Video recording, "}youtube.com/watch?v={v.id}
                </a>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-10 text-center text-[13px] text-[#666]">1</p>
      </article>
    </div>
  );
}
