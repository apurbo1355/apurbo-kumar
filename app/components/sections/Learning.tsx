import { Code2, Telescope } from "lucide-react";
import { courses, skillGroups } from "../../data/portfolio";
import { Eyebrow, Reveal, SectionHeading } from "../ui";

export function Courses() {
  return (
    <section id="courses" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="Courses & Certifications" icon={<Code2 size={18} />} />
      <ul className="grid gap-6 md:grid-cols-2">
        {courses.map((course, index) => (
          <Reveal as="li" key={course.name} delay={index * 0.05} className="card rounded-3xl">
            <div className="relative h-44 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" decoding="async" src={course.image} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-canvas via-transparent to-transparent" />
            </div>
            <div className="p-6">
              <Eyebrow className="text-accent!">{course.organization}</Eyebrow>
              <h3 className="mt-2 text-xl font-bold leading-snug text-fg">{course.name}</h3>
              <p className="mt-4 border-t border-line pt-4 text-sm text-fg-subtle">Certificate · Professional learning</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section-shell scroll-mt-20 py-14 md:py-20">
      <SectionHeading title="Technical Skills" icon={<Telescope size={18} />} />
      <ul className="grid gap-6 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal as="li" key={group.title} delay={index * 0.05} className="card rounded-3xl p-6">
            <span aria-hidden="true" className="mb-5 block h-1 w-14 rounded-full bg-linear-to-r from-sky-500 to-indigo-500" />
            <h3 className="text-xl font-bold text-fg">{group.title}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-lg border border-line bg-tint px-3 py-1.5 text-sm font-medium text-fg-muted">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
