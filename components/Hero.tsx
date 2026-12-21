import Roadmap from "@/components/Roadmap";
import { person } from "@/lib/content";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-18 pb-24 max-md:pt-10 max-md:pb-22">
      <div
        data-hero="grid"
        aria-hidden
        className="grid-bg [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,#000_0%,transparent_75%)]"
      />
      <div className="container-site relative grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p
            data-hero="eyebrow"
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[0.82rem] text-muted"
          >
            <span className="dot-pulse size-2 rounded-full bg-green-500" />
            Disponible pour échanger
          </p>

          <div data-hero="id">
            <p className="font-head text-[1.05rem] font-semibold">{person.fullName}</p>
            <p className="mt-1 mb-5.5 text-[0.95rem] text-muted">
              {person.role} <span className="mx-1 text-faint">/</span> {person.subRole}
            </p>
          </div>

          {/* Le titre est l'élément le plus grand de l'écran (LCP) : il ne dépend d'aucune image. */}
          <h1
            data-hero="title"
            className="mb-6 font-head font-bold tracking-[-0.025em] [font-size:clamp(2.2rem,4.6vw,3.5rem)] leading-[1.08]"
          >
            Du besoin client à la <em className="text-accent not-italic">mise en production</em>, sans perdre le
            fil.
          </h1>

          <p data-hero="lead" className="max-w-[38em] text-[1.08rem] text-muted">
            Plus de cinq ans chez IT Centrex : stagiaire, développeur Java / Spring Boot, puis chef de projet depuis
            mars 2025. Je coordonne l&apos;équipe, je traduis les besoins en solutions techniques et je veille aux
            délais et au budget, sur des plateformes fintech et des applications bancaires.
          </p>

          <div data-hero="cta" className="my-8.5 flex flex-wrap items-center gap-3">
            <a className="btn btn-primary" href="#projets">
              Voir mes projets
            </a>
            <a className="btn btn-ghost" href="/cv.pdf" download>
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" />
              </svg>
              Télécharger mon CV
            </a>
            <a className="btn btn-link" href="#contact">
              Me contacter
            </a>
          </div>

          <p data-hero="loc" className="flex items-center gap-2 font-mono text-[0.85rem] text-faint">
            <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-none stroke-current [stroke-width:1.8]">
              <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            {person.location}
          </p>
        </div>

        <div data-hero="visual" aria-hidden className="hidden justify-items-center lg:grid">
          <Roadmap />
        </div>
      </div>

      <a
        href="#profil"
        aria-label="Aller au profil"
        className="absolute bottom-6.5 left-1/2 h-[38px] w-6 -translate-x-1/2 rounded-[14px] border-[1.5px] border-line"
      >
        <span className="absolute top-2 left-1/2 h-[7px] w-[3px] -translate-x-1/2 animate-bounce rounded-sm bg-accent" />
      </a>
    </section>
  );
}
