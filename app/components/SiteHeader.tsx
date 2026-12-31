"use client";

import { ChevronDown, FileText, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { sortedLog } from "../data/portfolio";

type NavLink = { label: string; id: string };
type NavGroup = { label: string; id: string; children?: NavLink[] };

/** Section ids must match the ids rendered in app/page.tsx. */
export const NAV: NavGroup[] = [
  { label: "About", id: "about", children: [{ label: "Summary", id: "about" }, { label: "Education", id: "education" }] },
  { label: "Research", id: "research", children: [{ label: "Research interests", id: "research" }, { label: "Publications", id: "publications" }] },
  {
    label: "Achievements",
    id: "international",
    children: [
      { label: "International involvement", id: "international" },
      { label: "Leadership & initiatives", id: "leadership" },
      { label: "Committee roles", id: "committee" },
    ],
  },
  { label: "Learning", id: "courses", children: [{ label: "Courses & certifications", id: "courses" }, { label: "Technical skills", id: "skills" }] },
  {
    label: "Media",
    id: "media",
    children: [
      { label: "Talks & videos", id: "media" },
      { label: "Newspaper features", id: "press" },
      { label: "Articles", id: "articles" },
      // Shown once the Daily Log has entries (always shown during local development).
      ...(sortedLog.length > 0 || process.env.NODE_ENV === "development" ? [{ label: "Daily log", id: "daily-log" }] : []),
    ],
  },
  { label: "Contact", id: "contact" },
];

const ALL_IDS = ["home", ...new Set(NAV.flatMap((g) => [g.id, ...(g.children?.map((c) => c.id) ?? [])]))];
const groupOf = (id: string) => NAV.find((g) => g.id === id || g.children?.some((c) => c.id === id))?.label;

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const els = ALL_IDS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return active;
}

function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    // Read what the inline script in layout.tsx already applied.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
  }, []);
  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      const root = document.documentElement;
      root.classList.remove("dark", "light");
      root.classList.add(next);
      try {
        localStorage.setItem("theme", next);
      } catch {}
      return next;
    });
  }, []);
  return { theme, toggle };
}

function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div ref={bar} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-linear-to-r from-sky-500 to-indigo-500" />;
}

function Dropdown({ group, active, activeGroup }: { group: NavGroup; active: string; activeGroup?: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const isActive = activeGroup === group.label;
  const menuId = `nav-menu-${group.id}`;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  return (
    <div
      ref={wrap}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={(e) => setOpen((o) => (e.detail === 0 ? !o : true))}
        className={`relative inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive ? "text-fg" : "text-fg-muted hover:text-fg"}`}
      >
        {group.label}
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        {isActive && <span aria-hidden="true" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent" />}
      </button>
      <div id={menuId} hidden={!open} className="absolute left-0 top-full z-50 pt-2">
        <ul className="card min-w-56 rounded-xl p-1.5">
          {group.children!.map((child) => (
            <li key={child.id + child.label}>
              <a
                href={`#${child.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === child.id ? "location" : undefined}
                className={`block rounded-lg px-3 py-2 text-sm transition-colors ${active === child.id ? "bg-tint font-semibold text-fg" : "text-fg-muted hover:bg-tint hover:text-fg"}`}
              >
                {child.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();
  const activeGroup = groupOf(active);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const themeLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="section-shell flex items-center justify-between gap-4 py-3">
        <a href="#home" className="text-lg font-bold tracking-tight text-fg">
          Apurbo<span className="text-accent"> Kumar</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map((group) =>
            group.children ? (
              <Dropdown key={group.label} group={group} active={active} activeGroup={activeGroup} />
            ) : (
              <a
                key={group.label}
                href={`#${group.id}`}
                aria-current={active === group.id ? "location" : undefined}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active === group.id ? "text-fg" : "text-fg-muted hover:text-fg"}`}
              >
                {group.label}
                {active === group.id && <span aria-hidden="true" className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent" />}
              </a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/paper" className="hidden items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold text-fg-muted transition-colors hover:border-line-strong hover:text-fg sm:inline-flex">
            <FileText size={14} aria-hidden="true" /> Paper edition
          </Link>
          <button type="button" onClick={toggle} aria-label={themeLabel} title={themeLabel} className="rounded-full border border-line p-2 text-fg-muted transition-colors hover:border-line-strong hover:text-fg">
            {theme === "dark" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
            className="rounded-full border border-line p-2 text-fg-muted transition-colors hover:text-fg lg:hidden"
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" aria-label="Mobile" hidden={!menuOpen} className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-line lg:hidden">
        <div className="section-shell grid gap-5 py-5 sm:grid-cols-2">
          {NAV.map((group) => (
            <div key={group.label}>
              <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-fg-subtle">{group.label}</p>
              <ul>
                {(group.children ?? [{ label: group.label, id: group.id }]).map((child) => (
                  <li key={child.id + child.label}>
                    <a
                      href={`#${child.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active === child.id ? "location" : undefined}
                      className={`block rounded-lg px-3 py-2.5 text-sm transition-colors ${active === child.id ? "bg-tint font-semibold text-fg" : "text-fg-muted hover:bg-tint hover:text-fg"}`}
                    >
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link href="/paper" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-accent hover:bg-tint sm:hidden">
            <FileText size={16} aria-hidden="true" /> Paper edition
          </Link>
        </div>
      </nav>

      <ScrollProgress />
    </header>
  );
}
