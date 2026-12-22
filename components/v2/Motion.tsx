"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Animations de la version 2 : entrée de l'accueil et apparition des blocs [data-v] au défilement. */
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power3.out", duration: 0.9 } })
        .from("[data-h='id'] > *", { y: 14, autoAlpha: 0, stagger: 0.08 })
        .from("[data-h='title']", { y: 34, duration: 1.1 }, "-=0.5")
        .from("[data-h='lead']", { y: 20 }, "-=0.8")
        .from("[data-h='cta'] > *", { y: 16, autoAlpha: 0, stagger: 0.08, duration: 0.6 }, "-=0.6")
        .from("[data-h='bg']", { autoAlpha: 0, duration: 1.6 }, 0.2);

      gsap.set("[data-v]", { autoAlpha: 0, y: 26 });
      ScrollTrigger.batch("[data-v]", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, overwrite: true }),
      });
    });
  });
  return null;
}
