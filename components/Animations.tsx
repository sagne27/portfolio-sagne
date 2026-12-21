"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Toutes les animations de la page, pilotées par GSAP :
 * - entrée de l'accueil (timeline) ;
 * - apparition des blocs [data-reveal] au défilement (ScrollTrigger.batch) ;
 * - compteurs [data-count] ;
 * - barre de progression de lecture [data-progress] ;
 * - flux animés des schémas SVG.
 * Rien n'est masqué si JavaScript est absent, et tout est coupé avec prefers-reduced-motion.
 */
export default function Animations() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Accueil
      gsap
        .timeline({ defaults: { ease: "power3.out", duration: 0.9 } })
        .from("[data-hero='eyebrow']", { y: 16, autoAlpha: 0, duration: 0.6 })
        .from("[data-hero='id'] > *", { y: 16, autoAlpha: 0, stagger: 0.08 }, "-=0.3")
        .from("[data-hero='title']", { y: 40, autoAlpha: 0, duration: 1.1 }, "-=0.5")
        .from("[data-hero='lead']", { y: 24, autoAlpha: 0 }, "-=0.7")
        .from("[data-hero='cta'] > *", { y: 18, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, "-=0.6")
        .from("[data-hero='loc']", { autoAlpha: 0, duration: 0.6 }, "-=0.3")
        .from("[data-hero='visual']", { x: 40, autoAlpha: 0, duration: 1.2 }, 0.4);

      // Blocs qui apparaissent au défilement, par lots
      gsap.set("[data-reveal]", { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true }),
      });

      // Compteurs
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const obj = { v: 0 };
        el.textContent = "0";
        gsap.to(obj, {
          v: end,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
        });
      });

      // Flux des schémas
      gsap.to(".diagram .flow", { strokeDashoffset: -22, duration: 1.6, ease: "none", repeat: -1 });
      gsap.to(".diagram .port circle", {
        scale: 1.35,
        transformOrigin: "50% 50%",
        duration: 1.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: { each: 0.2, from: "random" },
      });

      // Légère parallaxe de la grille de fond de l'accueil
      gsap.to("[data-hero='grid']", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
      });
    });

    // Barre de progression de lecture (utile même sans animation)
    gsap.to("[data-progress]", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });
  });

  return null;
}
