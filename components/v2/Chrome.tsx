"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@/lib/content";
import type { V2 } from "@/lib/v2";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
}

const icon = "size-[17px] fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]";

/** En-tête fixe, menu flottant sur mobile et réglette de progression à droite. */
export default function Chrome({ c, t }: { c: Content; t: V2 }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pct, setPct] = useState(0);
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setScrolled(scrollY > 8);
      setPct(max > 0 ? Math.min(100, Math.round((scrollY / max) * 100)) : 0);
    };
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (e.ctrlKey || e.metaKey || e.altKey || tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "t" || e.key === "T") toggleTheme();
      if (e.key === "Escape") setOpen(false);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    document.addEventListener("keydown", onKey);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (open) sheet.current?.querySelector("a")?.focus();
  }, [open]);

  const nav = c.nav.filter((n) => n.href !== "#outils");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-[12px] transition-colors duration-300 [background:color-mix(in_srgb,var(--v-bg)_82%,transparent)] ${
          scrolled ? "v2-rule" : "border-transparent"
        }`}
      >
        <div className="v2-wrap flex h-16 items-center gap-6">
          <a href="#top" className="v2-head flex items-center gap-2.5 font-semibold" title={c.ui.home}>
            <span aria-hidden className="grid size-7 place-items-center rounded-[7px] bg-[var(--v-accent)] text-[0.7rem] font-bold text-[var(--v-on-accent)]">
              {c.person.initials}
            </span>
            {c.person.shortName}
          </a>
          <nav aria-label={c.ui.navLabel} className="ml-auto max-md:hidden">
            <ul className="flex gap-6 text-[0.9rem]">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="v2-muted transition-colors hover:text-[var(--v-text)]">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-1 max-md:ml-auto">
            <a
              href={t.switchHref}
              hrefLang={c.ui.switchLabel.toLowerCase()}
              lang={c.ui.switchLabel.toLowerCase()}
              aria-label={c.ui.switchAria}
              title={c.ui.switchAria}
              className="v2-mono grid h-9 min-w-9 place-items-center rounded-lg px-2 text-[0.78rem] font-medium hover:bg-[var(--v-surface-2)]"
            >
              {c.ui.switchLabel}
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              title={c.ui.themeTitle}
              aria-label={c.ui.theme}
              className="grid size-9 cursor-pointer place-items-center rounded-lg hover:bg-[var(--v-surface-2)]"
            >
              <svg viewBox="0 0 24 24" aria-hidden className={`${icon} [[data-theme=light]_&]:hidden`}>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
              <svg viewBox="0 0 24 24" aria-hidden className={`${icon} [[data-theme=dark]_&]:hidden`}>
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Réglette de progression (grands écrans) */}
      <div aria-hidden className="fixed top-1/2 right-5 z-40 hidden h-[46vh] -translate-y-1/2 lg:block">
        <div className="relative h-full w-8">
          {Array.from({ length: 41 }, (_, i) => (
            <span
              key={i}
              className="absolute right-0 h-px bg-[var(--v-faint)]"
              style={{ top: `${(i / 40) * 100}%`, width: i % 10 === 0 ? 14 : 7, opacity: i % 10 === 0 ? 0.9 : 0.45 }}
            />
          ))}
          {[0, 25, 50, 75, 100].map((v) => (
            <span key={v} className="v2-mono absolute right-5 -translate-y-1/2 text-[0.6rem] v2-faint" style={{ top: `${v}%` }}>
              {v}
            </span>
          ))}
          <span
            className="v2-mono absolute right-0 flex -translate-y-1/2 items-center gap-1 transition-[top] duration-150"
            style={{ top: `${pct}%` }}
          >
            <span className="rounded-full bg-[var(--v-accent)] px-1.5 py-0.5 text-[0.6rem] font-semibold text-[var(--v-on-accent)]">
              {String(pct).padStart(3, "0")}
            </span>
            <span className="h-[2px] w-5 bg-[var(--v-accent)]" />
          </span>
        </div>
      </div>

      {/* Menu flottant (mobile) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="v2-sheet"
        className="v2-panel fixed right-4 bottom-4 z-50 flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-[0.9rem] font-semibold shadow-lg md:hidden"
      >
        <svg viewBox="0 0 24 24" aria-hidden className={icon}>
          <path d="M5 8h14M5 12h14M5 16h9" />
        </svg>
        {t.ui.menu}
        <span className="v2-mono v2-faint text-[0.7rem]">{String(pct).padStart(3, "0")}</span>
      </button>
      <div
        id="v2-sheet"
        ref={sheet}
        role="dialog"
        aria-modal="true"
        aria-label={t.ui.menu}
        hidden={!open}
        className="fixed inset-0 z-[60] md:hidden"
      >
        <button type="button" aria-label={t.ui.close} onClick={() => setOpen(false)} className="absolute inset-0 bg-black/50" />
        <div className="v2-panel absolute inset-x-3 bottom-3 p-5">
          <ul className="grid gap-1">
            {[{ href: "#top", label: c.ui.home }, ...nav].map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="v2-head block rounded-lg px-3 py-2.5 text-[1.15rem] font-semibold hover:bg-[var(--v-surface-2)]">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-2 border-t pt-4 v2-rule">
            <a className="v2-btn v2-btn-primary flex-1 justify-center" href={c.hero.cvHref} download>
              {c.hero.ctaCv}
            </a>
            <button type="button" onClick={() => setOpen(false)} className="v2-btn cursor-pointer">
              {t.ui.close}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
