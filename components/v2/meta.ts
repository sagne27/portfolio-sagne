import type { Metadata } from "next";
import type { Content } from "@/lib/content";
import type { V2 } from "@/lib/v2";

/** Version 2 : publiée en parallèle de la version classique, sans indexation par les moteurs de recherche. */
export function v2Metadata(c: Content, t: V2): Metadata {
  return {
    title: `${c.person.fullName} - ${c.person.role} (v2)`,
    alternates: { canonical: t.path, languages: { fr: "/v2", en: "/en/v2" } },
    robots: { index: false, follow: true },
  };
}
