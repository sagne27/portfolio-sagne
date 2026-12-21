"use client";

import { useEffect, useState } from "react";
import { nav, person } from "@/lib/content";

const iconProps = {
  viewBox: "0 0 24 24",
  "aria-hidden": true,
  className: "size-[18px] fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:1.8]",
} as const;

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  // Thème clair / sombre (bouton et touche T)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (e.ctrlKey || e.metaKey || e.altKey || tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "t" || e.key === "T") toggleTheme();
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Bordure de l'en-tête et section active
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const spy = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(`#${en.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ href }) => {
      const s = document.querySelector(href);
      if (s) spy.observe(s);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      spy.disconnect();
    };
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[60] h-0.5" aria-hidden>
        <span
          data-progress
          className="block h-full origin-left scale-x-0 bg-gradient-to-r from-accent to-warm"
        />
      </div>

      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-[14px] transition-colors duration-300 [background:color-mix(in_srgb,var(--bg)_78%,transparent)] ${
          scrolled ? "border-line" : "border-transparent"
        }`}
      >
        <div className="container-site flex h-[68px] items-center gap-6">
          <a href="#top" className="flex items-center gap-2.5 font-head font-semibold" aria-label="Retour en haut">
            <span className="grid size-8 place-items-center rounded-[9px] bg-accent text-[0.78rem] font-bold tracking-wide text-on-accent">
              {person.initials}
            </span>
            <span>{person.shortName}</span>
          </a>

          <nav
            aria-label="Navigation principale"
            className={`max-md:fixed max-md:inset-x-0 max-md:top-[68px] max-md:-z-10 max-md:border-b max-md:border-line max-md:bg-bg max-md:transition-transform max-md:duration-300 md:ml-auto ${
              open ? "max-md:translate-y-0" : "max-md:-translate-y-[120%]"
            }`}
          >
            <ul id="nav-list" className="flex gap-1 max-md:flex-col max-md:px-6 max-md:pt-3 max-md:pb-5">
              {nav.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors max-md:rounded-none max-md:px-0 max-md:py-3 max-md:text-[1.05rem] ${
                      active === href ? "bg-surface-2 text-text max-md:bg-transparent" : "text-muted hover:text-text"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex gap-1.5 max-md:ml-auto">
            <button
              type="button"
              onClick={toggleTheme}
              title="Thème clair ou sombre (T)"
              aria-label="Passer en thème clair ou sombre"
              className="grid size-[38px] cursor-pointer place-items-center rounded-[10px] border border-line text-muted transition-colors hover:border-faint hover:text-text"
            >
              <svg {...iconProps} className={`${iconProps.className} [[data-theme=light]_&]:hidden`}>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
              <svg {...iconProps} className={`${iconProps.className} [[data-theme=dark]_&]:hidden`}>
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="nav-list"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="grid size-[38px] cursor-pointer place-items-center rounded-[10px] border border-line text-muted transition-colors hover:border-faint hover:text-text md:hidden"
            >
              <svg {...iconProps}>
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
