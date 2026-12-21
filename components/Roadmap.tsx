"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { roadmapSteps } from "@/lib/content";
import { useReducedMotion } from "@/lib/hooks";

/** Carte « feuille de route » : les étapes d'un projet avancent en boucle. */
export default function Roadmap() {
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  const bar = useRef<HTMLSpanElement>(null);
  const total = roadmapSteps.length;
  // Sans animation, la feuille de route est affichée terminée.
  const step = reduce ? total : tick;
  const pct = Math.round((step / total) * 100);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setTick((s) => (s >= total ? 0 : s + 1)), 1400);
    return () => clearInterval(id);
  }, [reduce, total]);

  useEffect(() => {
    if (bar.current) gsap.to(bar.current, { width: `${pct}%`, duration: 0.6, ease: "power2.out" });
  }, [pct]);

  return (
    <div className="card relative w-full max-w-[380px] px-6 py-5.5 shadow-card">
      <div className="mb-2.5 flex justify-between font-mono text-[0.8rem]">
        <span className="text-faint">sprint.plan</span>
        <span className="text-accent">{pct} %</span>
      </div>
      <ol>
        {roadmapSteps.map((label, i) => {
          const state = i < step ? "done" : i === step ? "current" : "todo";
          return (
            <li
              key={label}
              data-state={state}
              className={`flex items-center gap-2.5 py-1.5 text-[0.88rem] transition-colors duration-400 ${
                state === "todo" ? "text-faint" : "text-text"
              }`}
            >
              <span className="font-mono text-[0.8rem] text-faint">{String(i + 1).padStart(2, "0")}</span>
              {label}
              <span className="step-dot" />
            </li>
          );
        })}
      </ol>
      <div className="mt-3 h-1 overflow-hidden rounded bg-surface-2">
        <span ref={bar} className="block h-full w-0 bg-gradient-to-r from-accent to-warm" />
      </div>
    </div>
  );
}
