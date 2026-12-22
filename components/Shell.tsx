import type { Metadata } from "next";
import { Sora, Inter, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE_URL, type Content } from "@/lib/content";
import "@/app/globals.css";

// next/font héberge les polices sur le site et les précharge (plus d'appel à Google au chargement).
export const sora = Sora({ subsets: ["latin"], variable: "--font-sora", weight: ["500", "600", "700"] });
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const plexMono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-plex-mono", weight: ["400", "500"] });
export const fontClasses = `${sora.variable} ${inter.variable} ${plexMono.variable}`;

// Applique le thème enregistré avant le premier affichage (évite un flash de thème).
export const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t;}catch(e){}})();`;

const alternates = { fr: "/", en: "/en", "x-default": "/" };

export function buildMetadata(c: Content): Metadata {
  const title = `${c.person.fullName} - ${c.person.role}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: c.person.description,
    alternates: { canonical: c.path, languages: alternates },
    openGraph: {
      type: "profile",
      siteName: c.person.shortName,
      locale: c.ogLocale,
      alternateLocale: c.locale === "fr" ? ["en_US"] : ["fr_FR"],
      url: c.path,
      title,
      description: c.person.shareDescription,
      firstName: c.person.givenName,
      lastName: c.person.familyName,
      images: [{ url: c.ogImage, type: "image/png", width: 1200, height: 630, alt: c.person.ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: c.person.shareDescription,
      images: [{ url: c.ogImage, alt: c.person.ogAlt }],
    },
  };
}

function jsonLd(c: Content) {
  const url = `${SITE_URL}${c.path === "/" ? "/" : c.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    name: `${c.person.fullName} - ${c.person.role}`,
    inLanguage: c.locale,
    mainEntity: {
      "@type": "Person",
      name: c.person.fullName,
      givenName: c.person.givenName,
      familyName: c.person.familyName,
      jobTitle: c.person.role,
      description: c.person.ldDescription,
      url,
      image: `${SITE_URL}${c.ogImage}`,
      email: `mailto:${c.person.email}`,
      worksFor: { "@type": "Organization", name: "IT Centrex" },
      address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" },
      alumniOf: [{ "@type": "EducationalOrganization", name: "Groupe Cefiat" }],
      knowsAbout: Array.from(new Set(c.skills.flatMap((s) => s.items))),
      knowsLanguage: ["fr", "en"],
      sameAs: [c.person.linkedin, c.person.github],
    },
  };
}

/** Document HTML commun aux deux langues (chaque langue a sa propre mise en page racine). */
export default function Shell({ c, children }: { c: Content; children: React.ReactNode }) {
  return (
    <html lang={c.locale} data-theme="dark" suppressHydrationWarning className={fontClasses}>
      {/* Shell est la mise en page racine de chaque langue : <head> y est attendu. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(c)).replace(/</g, "\\u003c") }}
        />
        <SmoothScroll>{children}</SmoothScroll>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
