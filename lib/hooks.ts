"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Vrai si le visiteur demande moins d'animations ; suit les changements du réglage système. */
export function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** Année courante côté navigateur ; valeur fixe pendant la génération statique. */
export function useCurrentYear(fallback: string) {
  return useSyncExternalStore(noop, () => String(new Date().getFullYear()), () => fallback);
}
