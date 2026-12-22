"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * Effet de l'accueil au déplacement de la souris :
 * - un viseur hexagonal suit le pointeur, avec ses coordonnées ;
 * - la grille du fond s'éclaire autour du pointeur ;
 * - les nœuds du circuit proches du pointeur s'allument.
 * Coupé sur écran tactile et si le visiteur demande moins d'animations ; le curseur normal reste visible.
 */
export default function HeroPointer() {
  const root = useRef<HTMLDivElement>(null);
  const reticle = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const layer = root.current;
    const hero = layer?.parentElement;
    if (!layer || !hero || !reticle.current || !label.current) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const xTo = gsap.quickTo(reticle.current, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(reticle.current, "y", { duration: 0.35, ease: "power3.out" });
    const nodes = [...hero.querySelectorAll<SVGGElement>("[data-node]")];
    const text = label.current;

    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      xTo(x);
      yTo(y);
      layer.style.setProperty("--mx", `${x}px`);
      layer.style.setProperty("--my", `${y}px`);
      text.textContent = `x ${String(Math.round(x)).padStart(4, "0")} · y ${String(Math.round(y)).padStart(4, "0")}`;
      for (const n of nodes) {
        const b = n.getBoundingClientRect();
        const d = Math.hypot(b.left + b.width / 2 - e.clientX, b.top + b.height / 2 - e.clientY);
        n.classList.toggle("near", d < 140);
      }
    };
    const enter = (e: PointerEvent) => {
      gsap.set(reticle.current, { x: e.clientX - hero.getBoundingClientRect().left, y: e.clientY - hero.getBoundingClientRect().top });
      layer.dataset.active = "true";
    };
    const leave = () => {
      layer.dataset.active = "false";
      nodes.forEach((n) => n.classList.remove("near"));
    };

    hero.addEventListener("pointerenter", enter);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      hero.removeEventListener("pointerenter", enter);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={root} aria-hidden data-active="false" className="v2-pointer pointer-events-none absolute inset-0">
      <div className="v2-pointer-grid absolute inset-0 -z-10" />
      <div ref={reticle} className="v2-pointer-reticle absolute top-0 left-0 z-20">
        <svg viewBox="0 0 40 40" className="absolute -top-5 -left-5 size-10">
          <polygon points="20,3 35,11.5 35,28.5 20,37 5,28.5 5,11.5" />
          <path d="M20 14v12M14 20h12" />
        </svg>
        <span ref={label} className="v2-mono absolute top-5 left-6 text-[0.68rem] whitespace-nowrap" />
      </div>
    </div>
  );
}
