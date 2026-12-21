import type { Metadata, Viewport } from "next";
import { Sora, Inter, IBM_Plex_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE_URL, person, skills } from "@/lib/content";
import "./globals.css";

// next/font héberge les polices sur le site et les précharge (plus d'appel à Google au chargement).
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", weight: ["500", "600", "700"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-plex-mono", weight: ["400", "500"] });

const title = `${person.fullName} - ${person.role}`;
const ogAlt = `${person.shortName}, chef de projet informatique et développeur Java / Spring Boot à Abidjan`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description: person.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    siteName: person.shortName,
    locale: "fr_FR",
    url: "/",
    title,
    description: person.shareDescription,
    firstName: person.givenName,
    lastName: person.familyName,
    images: [{ url: "/og-image.png", type: "image/png", width: 1200, height: 630, alt: ogAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: person.shareDescription,
    images: [{ url: "/og-image.png", alt: ogAlt }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0f14",
};

// Applique le thème enregistré avant le premier affichage (évite un flash de thème).
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t;}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/`,
  name: title,
  inLanguage: "fr",
  mainEntity: {
    "@type": "Person",
    name: person.fullName,
    givenName: person.givenName,
    familyName: person.familyName,
    jobTitle: person.role,
    description:
      "Chef de projet informatique et développeur Java / Spring Boot : plateformes fintech et applications bancaires en architecture hexagonale.",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/og-image.png`,
    email: `mailto:${person.email}`,
    worksFor: { "@type": "Organization", name: "IT Centrex" },
    address: { "@type": "PostalAddress", addressLocality: "Abidjan", addressCountry: "CI" },
    alumniOf: [{ "@type": "EducationalOrganization", name: "Groupe Cefiat" }],
    knowsAbout: Array.from(new Set(skills.flatMap((s) => s.items))),
    knowsLanguage: ["fr", "en"],
    sameAs: [person.linkedin, person.github],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      data-theme="dark"
      suppressHydrationWarning
      className={`${sora.variable} ${inter.variable} ${plexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
