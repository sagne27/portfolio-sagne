import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";

// Plan du site : les deux langues, chacune déclarée comme traduction de l'autre.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { fr: `${SITE_URL}/`, en: `${SITE_URL}/en` };
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${SITE_URL}/en`, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
  ];
}
