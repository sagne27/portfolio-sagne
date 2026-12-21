"use client";

import { useCurrentYear } from "@/lib/hooks";

/** Année courante, calculée dans le navigateur (la page est générée une fois au build). */
export default function Year() {
  return <span>{useCurrentYear("2026")}</span>;
}
