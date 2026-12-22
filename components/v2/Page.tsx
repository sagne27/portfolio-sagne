import CopyMail from "@/components/CopyMail";
import Roadmap from "@/components/Roadmap";
import { MvcDiagram, PmFlow, ProfileDiagram, ProjectSchema, ToolSchema } from "@/components/Sections";
import Year from "@/components/Year";
import Chrome from "@/components/v2/Chrome";
import Expertise from "@/components/v2/Expertise";
import { BdtIllus, GimpayIllus, TimeflowIllus } from "@/components/v2/Illustrations";
import HeroPointer from "@/components/v2/HeroPointer";
import Motion from "@/components/v2/Motion";
import type { Content } from "@/lib/content";
import type { V2 } from "@/lib/v2";

export type Variant = "v2" | "v3";

function Label({ children }: { children: React.ReactNode }) {
  return <p className="v2-label pt-2">{children}</p>;
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((x) => (
        <li key={x} className="v2-tag">
          {x}
        </li>
      ))}
    </ul>
  );
}

function Dashes({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((pt) => (
        <li
          key={pt}
          className="relative pl-6 leading-relaxed v2-muted before:absolute before:top-[0.75em] before:left-0 before:h-px before:w-3 before:bg-[var(--v-accent)]"
        >
          {pt}
        </li>
      ))}
    </ul>
  );
}

const Download = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" />
  </svg>
);

/* Fond de l'accueil (v2) : un circuit discret dont les nœuds portent la pile technique. */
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
        <g key={nodes[k]} data-node className={k === 2 ? "on" : ""}>
          <rect className="box" x={x - 22} y={y - 11} width="44" height="22" rx="6" />
          <rect className={k === 2 ? "fill-a" : "fill-f"} x={x - 12} y={y - 2} width="24" height="4" rx="2" />
          <text className="tl" x={x + 30} y={y + 4}>{nodes[k]}</text>
        </g>
      ))}
    </svg>
  );
}

export default function V2Page({ c, t, variant = "v2" }: { c: Content; t: V2; variant?: Variant }) {
  const p = c.person;
  const v3 = variant === "v3";
  // Habillage des blocs : filet fin en v2, carte en v3
  const block = v3 ? "v3-card p-6" : "border-t pt-5 v2-rule";
  const figure = v3 ? "v3-card p-4" : "v2-blueprint p-4";
  const featuredStack = (illus: string) =>
    c.projects.find((x) => x.featured && x.name.toLowerCase().includes(illus))?.stack ?? [];
  const others = c.projects.filter((x) => !x.featured);
  const arch = c.skillsHead.arch;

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
          <HeroPointer />
          {!v3 && <HeroCircuit nodes={t.hero.nodes} />}
          <div className={`v2-wrap relative ${v3 ? "grid items-center gap-14 lg:grid-cols-[1.35fr_1fr]" : ""}`}>
            <div>
              <div data-h="id">
                <p className="mb-7 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.82rem] v2-rule v2-muted">
                  <span className="dot-pulse size-2 rounded-full bg-green-500" />
                  {c.hero.available}
                </p>
                <p className="v2-head text-[1.05rem] font-semibold">{p.fullName}</p>
                <p className="mt-1 text-[0.95rem] v2-muted">
                  {p.role} <span className="v2-faint">/</span> {p.subRole}
                </p>
              </div>
              <h1
                data-h="title"
                className={`v2-head mt-8 font-semibold leading-[1.06] tracking-[-0.03em] ${
                  v3 ? "max-w-[14em] [font-size:clamp(2.2rem,4.8vw,3.8rem)]" : "max-w-[13em] [font-size:clamp(2.3rem,5.6vw,4.4rem)]"
                }`}
              >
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
                  <Download />
                  {c.hero.ctaCv}
                </a>
                <a className="v2-btn border-transparent" href="#contact">
                  {c.hero.ctaContact}
                </a>
              </div>
              <p className="v2-mono mt-8 flex items-center gap-2 text-[0.82rem] v2-faint">
                <svg viewBox="0 0 24 24" aria-hidden className="size-4 fill-none stroke-current [stroke-width:1.8]">
                  <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                {p.location}
              </p>
            </div>
            {v3 && (
              <div data-h="bg" aria-hidden className="hidden justify-items-center lg:grid">
                <Roadmap steps={c.roadmapSteps} />
              </div>
            )}
          </div>
        </section>

        {/* ===== Chiffres (v3) ===== */}
        {v3 && (
          <section aria-label={c.ui.statsLabel} className="border-t v2-rule">
            <dl className="v2-wrap grid grid-cols-2 lg:grid-cols-4">
              {c.stats.map((s, i) => (
                <div
                  key={s.value}
                  data-v
                  className={`py-8 v2-rule ${i % 2 ? "border-l pl-6" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""} ${i >= 2 ? "max-lg:border-t" : ""}`}
                >
                  <dt className="v2-head text-[2rem] font-semibold">{s.value}</dt>
                  <dd className="mt-1 text-[0.86rem] leading-snug v2-muted">{s.label.join(" ")}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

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
              <ol className={`mt-16 grid sm:grid-cols-2 lg:grid-cols-3 ${v3 ? "gap-4" : "gap-x-10 gap-y-12"}`}>
                {t.manifesto.items.map((m, k) => (
                  <li key={m.t} data-v className={`flex gap-4 ${v3 ? "v3-card p-6" : ""}`}>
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
            <h2 data-v className="v2-h2 max-w-[16em]">{v3 ? c.profile.title : t.profile.title}</h2>
          </div>
          {v3 ? (
            <div className="v2-wrap v2-grid mt-14">
              <span />
              <div className="grid items-center gap-10 lg:grid-cols-2">
                <div data-v>
                  <p className="text-[1.04rem] leading-relaxed v2-muted">{c.profile.p1}</p>
                  <p className="mt-4 text-[1.04rem] leading-relaxed v2-muted">{c.profile.p2}</p>
                  <ul className="mt-7 grid gap-3">
                    {c.values.map((v) => (
                      <li key={v.title} className="rounded-r-xl border-l-2 border-[var(--v-accent)] bg-[var(--v-surface)] px-4.5 py-3.5 text-[0.95rem] v2-muted">
                        <strong className="v2-head block font-semibold text-[var(--v-text)]">{v.title}</strong>
                        {v.text}
                      </li>
                    ))}
                  </ul>
                </div>
                <figure data-v className={figure} aria-label={c.profile.diagramLabel}>
                  <ProfileDiagram d={c.profile.diagram} />
                </figure>
              </div>
            </div>
          ) : (
            <div className="v2-wrap v2-grid mt-14">
              <dl className="grid grid-cols-2 gap-px self-start lg:grid-cols-1">
                {t.profile.stats.map((s) => (
                  <div key={s.l} data-v className="border-t py-4 v2-rule">
                    <dt className="v2-head text-[2rem] font-semibold">{s.v}</dt>
                    <dd className="mt-1 text-[0.8rem] v2-faint">{s.l}</dd>
                  </div>
                ))}
              </dl>
              <div className="grid items-start gap-10 xl:grid-cols-[1fr_420px]">
                <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
                  {t.profile.cards.map((cd) => (
                    <div key={cd.t} data-v className={block}>
                      <h3 className="v2-head text-[1.08rem] font-semibold">{cd.t}</h3>
                      <p className="mt-2.5 leading-relaxed v2-muted">{cd.d}</p>
                    </div>
                  ))}
                </div>
                <figure data-v className={figure} aria-label={c.profile.diagramLabel}>
                  <ProfileDiagram d={c.profile.diagram} />
                </figure>
              </div>
            </div>
          )}
          <div className="v2-wrap v2-grid mt-20">
            <h3 data-v className="v2-head text-[1.15rem] font-semibold">{t.profile.approachTitle}</h3>
            <ol className={`grid sm:grid-cols-2 lg:grid-cols-4 ${v3 ? "gap-4" : "gap-8"}`}>
              {t.profile.steps.map((s, k) => (
                <li key={s.t} data-v className={v3 ? "v3-card p-5" : ""}>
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
          <div className="v2-wrap v2-grid mt-20">
            <h3 data-v className="v2-head text-[1.15rem] font-semibold">{t.expertise.moreTitle}</h3>
            <div>
              <div data-v className="max-w-[40em]">
                <p className="v2-head text-[1.25rem] font-semibold">{c.skillsHead.craftTitle}</p>
                <p className="mt-3 leading-relaxed v2-muted">{c.skillsHead.craftText}</p>
              </div>
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                <figure data-v className={figure}>
                  <figcaption className="v2-label mb-3">{arch.mvcTitle}</figcaption>
                  <MvcDiagram a={arch} />
                </figure>
                <figure data-v className={figure}>
                  <figcaption className="v2-label mb-3">{t.expertise.cycleTitle}</figcaption>
                  <PmFlow steps={c.pmFlow} loop={c.skillsHead.pmLoop} />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Parcours ===== */}
        <section id="parcours" className="v2-section">
          <div className="v2-wrap v2-grid">
            <Label>{t.experience.kicker}</Label>
            <h2 data-v className="v2-h2 max-w-[14em]">{t.experience.title}</h2>
          </div>
          <ol className={`v2-wrap mt-14 ${v3 ? "grid gap-4" : ""}`}>
            {c.experiences.map((x) => (
              <li key={x.title} data-v className={`v2-grid ${v3 ? "" : "border-t py-10 v2-rule"}`}>
                <div className={v3 ? "lg:pt-6" : ""}>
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
                <div
                  className={
                    v3 ? `v3-card p-6 lg:p-7 ${x.current ? "v3-glow [border-color:color-mix(in_srgb,var(--v-accent)_55%,var(--v-rule))]" : ""}` : ""
                  }
                >
                  <h3 className="v2-head mb-5 text-[1.45rem] font-semibold">{x.title}</h3>
                  <Dashes items={x.points} />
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
          <div className={`v2-wrap mt-16 grid ${v3 ? "gap-6" : "gap-20"}`}>
            {t.projects.featured.map((f, k) => (
              <article key={f.name} data-v className={`grid items-center gap-10 lg:grid-cols-2 ${v3 ? "v3-card v3-glow p-6 lg:p-9" : ""}`}>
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
                  <div className="mt-6">
                    <Tags items={featuredStack(f.illus)} />
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="v2-wrap mt-24">
            <h3 data-v className="v2-head text-[1.3rem] font-semibold">{t.projects.othersTitle}</h3>
            <div className={`mt-6 grid md:grid-cols-2 lg:grid-cols-3 ${v3 ? "gap-4" : "gap-x-8 gap-y-12"}`}>
              {others.map((o) => (
                <article key={o.name} data-v className={`flex flex-col ${v3 ? "v3-card p-6" : "border-t pt-6 v2-rule"}`}>
                  <p className="v2-label mb-4">
                    {o.tag} · {o.meta}
                  </p>
                  <ProjectSchema id={`v-${o.name}`} nodes={o.schema} />
                  <h4 className="v2-head text-[1.35rem] font-semibold">{o.name}</h4>
                  <p className="mt-2 text-[0.95rem] leading-relaxed v2-muted">{o.text}</p>
                  <p className="mt-4 mb-5 text-[0.88rem]">
                    <span className="v2-label">{t.ui.role}</span> {o.role}
                  </p>
                  <div className="mt-auto">
                    <Tags items={o.stack} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Outils ===== */}
        <section id="outils" className="v2-section">
          <div className="v2-wrap v2-grid">
            <Label>{c.toolsHead.kicker}</Label>
            <div data-v>
              <h2 className="v2-h2 max-w-[15em]">{c.toolsHead.title}</h2>
              <p className="mt-6 max-w-[38em] v2-muted">{c.toolsHead.lead}</p>
            </div>
          </div>
          <div className={`v2-wrap mt-16 grid ${v3 ? "gap-6" : "gap-20"}`}>
            {c.tools.map((tool, k) => (
              <article
                key={tool.name}
                data-v
                className={`grid items-center gap-10 lg:grid-cols-[1fr_420px] ${v3 ? "v3-card v3-glow p-6 lg:p-9" : ""}`}
              >
                <div className={!v3 && k % 2 ? "lg:order-2" : ""}>
                  <p className="v2-label">
                    {tool.tag} · {tool.meta}
                  </p>
                  <h3 className="v2-head mt-3 text-[2.3rem] font-semibold leading-tight">{tool.name}</h3>
                  <p className="mt-5 leading-relaxed v2-muted">{tool.text}</p>
                  <p className="v2-label mt-7 mb-3">{t.ui.features}</p>
                  <Dashes items={tool.features} />
                  <dl className="mt-7 grid gap-6 border-t pt-5 sm:grid-cols-2 v2-rule">
                    <div>
                      <dt className="v2-label">{t.ui.role}</dt>
                      <dd className="mt-1.5 text-[0.9rem] font-medium">{tool.role}</dd>
                    </div>
                    <div>
                      <dt className="v2-label mb-2">{t.ui.stack}</dt>
                      <dd>
                        <Tags items={tool.stack} />
                      </dd>
                    </div>
                  </dl>
                </div>
                <div className="v2-blueprint p-4 max-md:-mx-2 max-md:p-2">
                  <ToolSchema id={`v-${tool.name}`} d={tool.schema} />
                </div>
              </article>
            ))}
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
                  <Download />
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

      <footer className="mt-10 border-t py-8 pb-24 text-[0.86rem] v2-rule v2-muted lg:pb-8">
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
