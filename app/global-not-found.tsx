import type { Metadata } from "next";
import Link from "next/link";
import { fontClasses, themeScript } from "@/components/Shell";
import { fr } from "@/lib/content";
import { en } from "@/lib/content-en";
import "./globals.css";

export const metadata: Metadata = {
  title: `404 · ${fr.notFound.title} / ${en.notFound.title}`,
  description: `${fr.notFound.text} ${en.notFound.text}`,
};

/** Page 404 commune aux deux langues (le site a une mise en page racine par langue). */
export default function GlobalNotFound() {
  return (
    <html lang="fr" data-theme="dark" suppressHydrationWarning className={fontClasses}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <main className="relative grid min-h-dvh place-items-center overflow-hidden px-6">
          <div aria-hidden className="grid-bg [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_0%,transparent_75%)]" />
          <div className="relative max-w-[560px] text-center">
            <p className="font-mono text-[0.85rem] tracking-[0.12em] text-accent">404</p>
            <svg viewBox="0 0 360 64" className="diagram mx-auto my-7 block w-full max-w-[360px]" aria-hidden>
              <g className="node"><rect x="1" y="6" width="98" height="52" rx="11" /><text className="t-main" x="50" y="29">/</text><text className="t-sub" x="50" y="46">accueil · home</text></g>
              <path className="flow" d="M101 32 L121 32" />
              <g className="node node-out"><rect x="125" y="6" width="110" height="52" rx="11" /><text className="t-main" x="180" y="29">?</text><text className="t-sub" x="180" y="46">introuvable</text></g>
              <path className="flow flow-alt" d="M237 32 L257 32" />
              <g className="node"><rect x="261" y="6" width="98" height="52" rx="11" /><text className="t-main" x="310" y="29">/en</text><text className="t-sub" x="310" y="46">english</text></g>
            </svg>
            <h1 className="mb-3 font-head text-[2rem] font-bold tracking-[-0.02em]">{fr.notFound.title}</h1>
            <p className="mb-8 text-muted">{fr.notFound.text}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link className="btn btn-primary" href="/">
                {fr.notFound.back}
              </Link>
              <Link className="btn btn-ghost" href="/en" hrefLang="en" lang="en">
                {en.notFound.back}
              </Link>
            </div>
            <p lang="en" className="mt-6 text-[0.9rem] text-faint">
              {en.notFound.title} · {en.notFound.text}
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
