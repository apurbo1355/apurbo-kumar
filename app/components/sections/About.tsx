import { GraduationCap, Sparkles } from "lucide-react";
import Image from "next/image";
import { education, profile, stats } from "../../data/portfolio";
import { Eyebrow, Reveal, SectionHeading } from "../ui";

/** All values come from data/portfolio.ts, so they stay correct as entries are added. */
const statItems = [
  { value: stats.published, label: "Published papers", href: "#publications" },
  { value: stats.underReview, label: "Papers under review", href: "#publications" },
  { value: stats.international, label: "International roles & awards", href: "#international" },
  { value: stats.initiatives, label: "Initiatives founded", href: "#leadership" },
  { value: stats.press, label: "Newspaper features", href: "#press" },
  { value: stats.degrees, label: "Degree programmes", href: "#education" },
];

export function About() {
  return (
    <section id="about" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="Professional Summary" icon={<Sparkles size={18} />} />
      <Reveal className="card rounded-3xl p-7 md:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-5">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="text-base leading-7 text-fg-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <ul aria-label="Portfolio at a glance" className="grid grid-cols-2 gap-3 self-start">
            {statItems.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="group block h-full rounded-2xl border border-line bg-tint p-4 transition-colors hover:border-line-strong">
                  <span className="block text-3xl font-bold tabular-nums text-fg">{item.value}</span>
                  <span className="mt-1 block text-xs leading-5 text-fg-subtle group-hover:text-fg-muted">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="Education" icon={<GraduationCap size={18} />} description="Three concurrent undergraduate programmes across engineering, data science and computer science." />
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {education.map((item, index) => (
          <Reveal as="li" key={item.id} delay={index * 0.06} className="card flex flex-col rounded-3xl p-6">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-2 ring-1 ring-line">
                <Image src={item.logo} alt={`${item.mark} logo`} width={48} height={48} className="h-full w-full object-contain" />
              </div>
              <div className="min-w-0">
                <Eyebrow>University</Eyebrow>
                <h3 className="mt-1.5 text-lg font-bold leading-snug text-fg">{item.university}</h3>
              </div>
            </div>
            <div className="mt-auto rounded-2xl border border-line bg-tint p-4">
              <Eyebrow>Degree</Eyebrow>
              <p className="mt-1.5 font-semibold leading-snug text-fg">{item.degree}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
