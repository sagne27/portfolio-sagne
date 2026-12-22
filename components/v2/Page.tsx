import CopyMail from "@/components/CopyMail";
import Year from "@/components/Year";
import Chrome from "@/components/v2/Chrome";
import Expertise from "@/components/v2/Expertise";
import { BdtIllus, GimpayIllus, TimeflowIllus } from "@/components/v2/Illustrations";
import Motion from "@/components/v2/Motion";
import type { Content } from "@/lib/content";
import type { V2 } from "@/lib/v2";

function Label({ children }: { children: React.ReactNode }) {
  return <p className="v2-label pt-2">{children}</p>;
}

/* Fond de l'accueil : un circuit discret dont les nœuds portent la pile technique. */
function HeroCircuit({ nodes }: { nodes: string[] }) {
  const pts: [number, number][] = [
    [120, 90],
    [430, 60],
    [300, 250],
    [560, 210],
    [180, 420],
    [520, 440],
  ];
  return (
    <svg data-h="bg" viewBox="0 0 640 520" className="vd pointer-events-none absolute top-24 right-16 h-auto w-[34%] max-w-[520px] opacity-55 max-lg:hidden" aria-hidden>
      <path className="ln" d="M120 90 H300 V250 H560 V210" />
      <path className="ln" d="M430 60 V150 H300" />
      <path className="ln-a" d="M300 250 V420 H180" />
      <path className="ln" d="M560 210 V440 H520" />
      <path className="ln" d="M40 300 H300" />
      {[
        [300, 150],
        [300, 420],
        [560, 330],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} className="box" x={x - 4} y={y - 4} width="8" height="8" />
      ))}
      {pts.map(([x, y], k) => (
        <g key={nodes[k]} className={k === 2 ? "on" : ""}>
          <rect className="box" x={x - 22} y={y - 11} width="44" height="22" rx="6" />
          <rect className={k === 2 ? "fill-a" : "fill-f"} x={x - 12} y={y - 2} width="24" height="4" rx="2" />
          <text className="tl" x={x + 30} y={y + 4}>{nodes[k]}</text>
        </g>
      ))}
    </svg>
  );
}

export default function V2Page({ c, t }: { c: Content; t: V2 }) {
  const p = c.person;
  return (
    <>
      <a
        href="#contenu"
        className="fixed -top-15 left-4 z-[100] rounded-lg bg-[var(--v-accent)] px-4 py-2.5 font-semibold text-[var(--v-on-accent)] transition-[top] focus:top-4"
      >
        {c.ui.skip}
      </a>
      <Chrome c={c} t={t} />

      <main id="contenu">
        {/* ===== Accueil ===== */}
        <section id="top" className="relative isolate flex min-h-[88svh] items-center overflow-hidden pt-28 pb-20">
          <HeroCircuit nodes={t.hero.nodes} />
          <div className="v2-wrap relative">
            <div data-h="id">
              <p className="v2-head text-[1.05rem] font-semibold">{p.fullName}</p>
              <p className="mt-1 text-[0.95rem] v2-muted">
                {p.role} <span className="v2-faint">/</span> {p.subRole}
              </p>
            </div>
            <h1 data-h="title" className="v2-head mt-8 max-w-[13em] font-semibold leading-[1.06] tracking-[-0.03em] [font-size:clamp(2.3rem,5.6vw,4.4rem)]">
              {t.hero.title}
            </h1>
            <p data-h="lead" className="mt-7 max-w-[40em] text-[1.08rem] leading-relaxed v2-muted">
              {t.hero.lead}
            </p>
            <div data-h="cta" className="mt-9 flex flex-wrap items-center gap-3">
              <a className="v2-btn v2-btn-primary" href="#projets">
                {t.hero.cta}
              </a>
              <a className="v2-btn" href={c.hero.cvHref} download>
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" />
                </svg>
                {c.hero.ctaCv}
              </a>
              <a className="v2-btn border-transparent" href="#contact">
                {c.hero.ctaContact}
              </a>
            </div>
          </div>
        </section>

        {/* ===== Manifeste ===== */}
        <section id="manifeste" className="v2-section">
          <div className="v2-wrap v2-grid">
            <Label>{t.manifesto.kicker}</Label>
            <div>
              <h2 data-v className="v2-h2">
                {t.manifesto.titleA}
                <br />
                <span className="v2-muted">{t.manifesto.titleB}</span>
              </h2>
              <ol className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {t.manifesto.items.map((m, k) => (
                  <li key={m.t} data-v className="flex gap-4">
                    <svg viewBox="0 0 32 32" className="vd mt-0.5 size-8 shrink-0" aria-hidden>
                      <polygon className="hex-i" points="16,2 28,9 28,23 16,30 4,23 4,9" />
                      <text className="t2" x="16" y="20" style={{ fill: "var(--v-accent)" }}>{k + 1}</text>
                    </svg>
                    <div>
                      <h3 className="v2-head font-semibold">{m.t}</h3>
                      <p className="mt-2 text-[0.94rem] leading-relaxed v2-muted">{m.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ===== Profil ===== */}
        <section id="profil" className="v2-section">
          <div className="v2-wrap v2-grid">
            <Label>{t.profile.kicker}</Label>
            <h2 data-v className="v2-h2 max-w-[16em]">{t.profile.title}</h2>
          </div>
          <div className="v2-wrap v2-grid mt-14">
            <dl className="grid grid-cols-2 gap-px self-start lg:grid-cols-1">
              {t.profile.stats.map((s) => (
                <div key={s.l} data-v className="border-t py-4 v2-rule">
                  <dt className="v2-head text-[2rem] font-semibold">{s.v}</dt>
                  <dd className="mt-1 text-[0.8rem] v2-faint">{s.l}</dd>
                </div>
              ))}
            </dl>
            <div>
              <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
                {t.profile.cards.map((cd) => (
                  <div key={cd.t} data-v className="border-t pt-5 v2-rule">
                    <h3 className="v2-head text-[1.08rem] font-semibold">{cd.t}</h3>
                    <p className="mt-2.5 leading-relaxed v2-muted">{cd.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="v2-wrap v2-grid mt-20">
            <h3 data-v className="v2-head text-[1.15rem] font-semibold">{t.profile.approachTitle}</h3>
            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {t.profile.steps.map((s, k) => (
                <li key={s.t} data-v>
                  <span className="flex items-center gap-3">
                    <span className="v2-mono grid size-7 place-items-center rounded-full border text-[0.72rem] v2-accent [border-color:var(--v-accent)]">
                      {k + 1}
                    </span>
                    <span className="h-px flex-1 bg-[var(--v-rule)]" />
                  </span>
                  <h4 className="v2-head mt-4 font-semibold">{s.t}</h4>
                  <p className="mt-2 text-[0.9rem] leading-relaxed v2-muted">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== Compétences ===== */}
        <section id="competences" className="v2-section">
          <div className="v2-wrap v2-grid">
            <Label>{t.expertise.kicker}</Label>
            <div data-v>
              <h2 className="v2-h2 max-w-[15em]">{t.expertise.title}</h2>
              <p className="mt-6 max-w-[38em] v2-muted">{t.expertise.lead}</p>
            </div>
          </div>
          <div className="v2-wrap mt-14">
            <Expertise e={t.expertise} />
          </div>
        </section>

        {/* ===== Parcours ===== */}
        <section id="parcours" className="v2-section">
          <div className="v2-wrap v2-grid">
            <Label>{t.experience.kicker}</Label>
            <h2 data-v className="v2-h2 max-w-[14em]">{t.experience.title}</h2>
          </div>
          <ol className="v2-wrap mt-14">
            {c.experiences.map((x) => (
              <li key={x.title} data-v className="v2-grid border-t py-10 v2-rule">
                <div>
                  <p className="v2-mono flex items-center gap-2 text-[0.8rem]">
                    {x.current && <span className="size-1.5 rounded-full bg-[var(--v-accent)]" />}
                    {x.period}
                  </p>
                  <p className="v2-head mt-2 font-semibold">{x.org.split(" · ")[0]}</p>
                  <p className="v2-label mt-1">
                    {x.org.split(" · ")[1]}
                    {x.badge ? ` · ${x.badge}` : ""}
                  </p>
                </div>
                <div>
                  <h3 className="v2-head text-[1.45rem] font-semibold">{x.title}</h3>
                  <ul className="mt-5 grid gap-2.5">
                    {x.points.map((pt) => (
                      <li key={pt} className="relative pl-6 leading-relaxed v2-muted before:absolute before:top-[0.75em] before:left-0 before:h-px before:w-3 before:bg-[var(--v-accent)]">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ===== Projets ===== */}
        <section id="projets" className="v2-section">
          <div className="v2-wrap v2-grid">
            <Label>{t.projects.kicker}</Label>
            <div data-v>
              <h2 className="v2-h2 max-w-[14em]">{t.projects.title}</h2>
              <p className="mt-6 max-w-[38em] v2-muted">{t.projects.lead}</p>
            </div>
          </div>
          <div className="v2-wrap mt-16 grid gap-20">
            {t.projects.featured.map((f, k) => (
              <article key={f.name} data-v className="grid items-center gap-10 lg:grid-cols-2">
                <div className={`v2-blueprint p-4 ${k % 2 ? "lg:order-2" : ""}`}>
                  {f.illus === "gimpay" && <GimpayIllus i={t.projects.illus} />}
                  {f.illus === "timeflow" && <TimeflowIllus i={t.projects.illus} />}
                  {f.illus === "bdt" && <BdtIllus i={t.projects.illus} />}
                </div>
                <div>
                  <p className="v2-label">{f.tag}</p>
                  <h3 className="v2-head mt-3 text-[2.3rem] font-semibold leading-tight">{f.name}</h3>
                  <p className="mt-1 font-medium">{f.subtitle}</p>
                  <p className="mt-5 leading-relaxed v2-muted">{f.text}</p>
                  <dl className="mt-7 grid grid-cols-2 gap-6 border-t pt-5 v2-rule">
                    <div>
                      <dt className="v2-label">{t.ui.role}</dt>
                      <dd className="mt-1.5 text-[0.9rem] font-medium">{f.role}</dd>
                    </div>
                    <div>
                      <dt className="v2-label">{t.ui.context}</dt>
                      <dd className="mt-1.5 text-[0.9rem] font-medium">{f.context}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
          <div className="v2-wrap mt-24">
            <h3 data-v className="v2-head text-[1.3rem] font-semibold">{t.projects.othersTitle}</h3>
            <ul className="mt-6">
              {t.projects.others.map((o) => (
                <li key={o.name} data-v className="grid gap-1 border-t py-4.5 v2-rule md:grid-cols-[220px_1fr_260px] md:items-center md:gap-6">
                  <span className="v2-head font-semibold">{o.name}</span>
                  <span className="text-[0.94rem] v2-muted">{o.d}</span>
                  <span className="v2-label md:text-right">{o.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===== Formation ===== */}
        <section id="formation" className="v2-section">
          <div className="v2-wrap v2-grid">
            <Label>{t.education.kicker}</Label>
            <h2 data-v className="v2-head text-[1.9rem] font-semibold">{t.education.title}</h2>
          </div>
          <ul className="v2-wrap mt-10">
            {c.education.map((e, k) => (
              <li key={e.title} data-v className="grid gap-1 border-t py-5 v2-rule md:grid-cols-[220px_1fr_1fr_90px] md:items-center md:gap-6">
                <span className="v2-mono text-[0.8rem] v2-faint">{e.period}</span>
                <span className="v2-head font-semibold">{e.title}</span>
                <span className="v2-muted">{e.school}</span>
                <span className="v2-label md:text-right">{t.education.levels[k]}</span>
              </li>
            ))}
          </ul>
          <div className="v2-wrap mt-14 grid gap-8 sm:grid-cols-2 lg:pl-[268px]">
            <div data-v>
              <h3 className="v2-label">{t.education.languages}</h3>
              <p className="mt-2 font-medium">{c.extras.languages}</p>
            </div>
            <div data-v>
              <h3 className="v2-label">{t.education.hobbies}</h3>
              <p className="mt-2 font-medium">{c.extras.hobbies}</p>
            </div>
          </div>
        </section>

        {/* ===== Contact ===== */}
        <section id="contact" className="v2-section">
          <div className="v2-wrap v2-grid">
            <Label>{t.contact.kicker}</Label>
            <div data-v>
              <h2 className="v2-head max-w-[14em] font-semibold leading-[1.06] tracking-[-0.03em] [font-size:clamp(2.2rem,5vw,4rem)]">
                {c.contact.titleA}
                <span className="v2-accent">{c.contact.titleEm}</span>
              </h2>
              <div className="mt-10 flex flex-wrap gap-3">
                <a className="v2-btn v2-btn-primary" href={`mailto:${p.email}`}>
                  {t.ui.write}
                </a>
                <CopyMail email={p.email} label={c.ui.copy} copied={c.ui.copied} className="v2-btn cursor-pointer" />
                <a className="v2-btn" href={c.hero.cvHref} download>
                  <svg viewBox="0 0 24 24" aria-hidden>
                    <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" />
                  </svg>
                  {c.hero.ctaCv}
                </a>
              </div>
              <dl className="mt-14 grid gap-8 border-t pt-6 v2-rule sm:grid-cols-3">
                <div>
                  <dt className="v2-label">{t.ui.email}</dt>
                  <dd className="mt-1.5 font-medium break-all">
                    <a href={`mailto:${p.email}`} className="hover:text-[var(--v-accent)]">{p.email}</a>
                  </dd>
                </div>
                <div>
                  <dt className="v2-label">{t.ui.location}</dt>
                  <dd className="mt-1.5 font-medium">{p.location}</dd>
                </div>
                <div>
                  <dt className="v2-label">{t.ui.networks}</dt>
                  <dd className="mt-1.5 flex gap-4 font-medium">
                    <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--v-accent)]">LinkedIn</a>
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--v-accent)]">GitHub</a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-10 border-t py-8 pb-24 text-[0.86rem] v2-rule v2-muted md:pb-8">
        <div className="v2-wrap flex flex-wrap items-center justify-between gap-4">
          <p>
            © <Year /> {p.fullName} · {p.role}
          </p>
          <div className="flex gap-5">
            <a href={t.classicHref} className="hover:text-[var(--v-accent)]">{t.ui.classic}</a>
            <a href="#top" className="hover:text-[var(--v-accent)]">{t.ui.top} ↑</a>
          </div>
        </div>
      </footer>
      <Motion />
    </>
  );
}
