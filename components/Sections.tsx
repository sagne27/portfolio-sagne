import CopyMail from "@/components/CopyMail";
import Year from "@/components/Year";
import type { Content } from "@/lib/content";

function SectionHead({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div data-reveal className="mb-13 max-w-[680px]">
      <p className="kicker">{kicker}</p>
      <h2 className="h2">{title}</h2>
      {children && <p className="text-[1.04rem] text-muted">{children}</p>}
    </div>
  );
}

/* ===== Chiffres ===== */
export function Stats({ c }: { c: Content }) {
  return (
    <section aria-label={c.ui.statsLabel} className="border-y border-line bg-bg-alt">
      <div className="container-site grid grid-cols-2 lg:grid-cols-4">
        {c.stats.map((s, i) => (
          <div
            key={s.value + i}
            data-reveal
            className={`px-6 py-7.5 ${i % 2 === 0 ? "pl-0" : "border-l border-line"} ${i >= 2 ? "max-lg:border-t max-lg:border-line" : ""} ${
              i === 2 ? "lg:border-l lg:border-line lg:pl-6" : ""
            }`}
          >
            <strong
              {...(s.count ? { "data-count": s.count } : {})}
              className="mb-1.5 block font-head text-[2rem] leading-[1.1] font-bold tracking-[-0.02em]"
            >
              {s.value}
            </strong>
            <span className="block text-[0.88rem] leading-snug text-muted">
              {s.label.map((l, k) => (
                <span key={l} className="block">
                  {l}
                  {k < s.label.length - 1 ? "" : null}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ===== Profil ===== */
export function Profile({ c }: { c: Content }) {
  const d = c.profile.diagram;
  return (
    <section id="profil" className="py-28 max-md:py-20">
      <div className="container-site grid items-center gap-16 lg:grid-cols-2">
        <div data-reveal>
          <p className="kicker">{c.profile.kicker}</p>
          <h2 className="h2">{c.profile.title}</h2>
          <p className="text-[1.04rem] text-muted">{c.profile.p1}</p>
          <p className="mt-3.5 text-[1.04rem] text-muted">{c.profile.p2}</p>
          <ul className="mt-7.5 grid gap-3">
            {c.values.map((v) => (
              <li key={v.title} className="rounded-r-xl border-l-2 border-accent bg-surface px-4.5 py-3.5 text-[0.95rem] text-muted">
                <strong className="block font-head font-semibold text-text">{v.title}</strong>
                {v.text}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="card p-5 shadow-card" aria-label={c.profile.diagramLabel}>
          <svg viewBox="0 0 420 340" className="diagram w-full" aria-hidden>
            <defs>
              <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0 0 10 5 0 10z" className="arrowhead" />
              </marker>
            </defs>
            <path className="flow" d="M118 92 C 160 92, 160 150, 182 160" markerEnd="url(#arr)" />
            <path className="flow" d="M302 92 C 260 92, 260 150, 238 160" markerEnd="url(#arr)" />
            <path className="flow flow-alt" d="M210 214 L 210 262" markerEnd="url(#arr)" />
            <g className="node"><rect x="20" y="66" width="104" height="52" rx="12" /><text className="t-main" x="72" y="90">{d.client[0]}</text><text className="t-sub" x="72" y="106">{d.client[1]}</text></g>
            <g className="node"><rect x="296" y="66" width="104" height="52" rx="12" /><text className="t-main" x="348" y="90">{d.team[0]}</text><text className="t-sub" x="348" y="106">{d.team[1]}</text></g>
            <g className="node node-core"><rect x="140" y="158" width="140" height="56" rx="14" /><text className="t-main" x="210" y="183">{d.pm[0]}</text><text className="t-sub" x="210" y="200">{d.pm[1]}</text></g>
            <g className="node node-out"><rect x="120" y="266" width="180" height="48" rx="12" /><text className="t-main" x="210" y="288">{d.out[0]}</text><text className="t-sub" x="210" y="303">{d.out[1]}</text></g>
            <text className="t-sub" x="210" y="34" style={{ fontSize: 12 }}>{d.top}</text>
          </svg>
        </div>
      </div>
    </section>
  );
}

/* ===== Compétences ===== */
export function Skills({ c }: { c: Content }) {
  const [lead, ...rest] = c.skills;
  const h = c.skillsHead;
  return (
    <section id="competences" className="bg-bg-alt py-28 max-md:py-20">
      <div className="container-site">
        <SectionHead kicker={h.kicker} title={h.title}>
          {h.lead}
        </SectionHead>

        <div className="grid gap-4.5 md:grid-cols-2 lg:grid-cols-3">
          <article
            data-reveal
            className="card p-6 transition duration-250 hover:-translate-y-0.75 hover:border-accent md:col-span-2 lg:col-span-1 lg:row-span-2 [background:linear-gradient(160deg,var(--accent-soft),transparent_60%),var(--surface)]"
          >
            <h3 className="mb-4 flex items-baseline gap-2.5 font-head text-[1.06rem] font-semibold">
              <span className="font-mono text-[0.8rem] text-accent">01</span> {lead.title}
            </h3>
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {lead.items.map((it) => (
                <li key={it} className="rounded-full border border-line bg-surface-2 px-3 py-1.5 text-[0.86rem] text-text">
                  {it}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-line bg-bg/40 px-3 py-4">
              <PmFlow steps={c.pmFlow} loop={h.pmLoop} />
            </div>
          </article>
          {rest.map((s, i) => (
            <article
              key={s.title}
              data-reveal
              className={`card p-6 transition duration-250 hover:-translate-y-0.75 hover:border-accent ${s.kind === "arch" ? "lg:col-span-2" : ""}`}
            >
              <h3 className="mb-4 flex items-baseline gap-2.5 font-head text-[1.06rem] font-semibold">
                <span className="font-mono text-[0.8rem] text-accent">{String(i + 2).padStart(2, "0")}</span> {s.title}
              </h3>
              {s.schema && <ProjectSchema id={`skill-${i}`} nodes={s.schema} />}
              {s.kind === "arch" && (
                <div className="mb-5 grid gap-4 lg:grid-cols-[1.25fr_1fr]">
                  <figure className="rounded-xl border border-line bg-bg/40 px-3 py-3.5 max-md:-mx-3 max-md:px-1.5">
                    <figcaption className="mb-2 font-mono text-[0.74rem] tracking-[0.08em] text-accent uppercase">{h.arch.hexTitle}</figcaption>
                    <HexDiagram a={h.arch} />
                  </figure>
                  <figure className="rounded-xl border border-line bg-bg/40 px-3 py-3.5 max-md:-mx-3 max-md:px-1.5">
                    <figcaption className="mb-2 font-mono text-[0.74rem] tracking-[0.08em] text-accent uppercase">{h.arch.mvcTitle}</figcaption>
                    <MvcDiagram a={h.arch} />
                  </figure>
                </div>
              )}
              <ul className="flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <li key={it} className="rounded-full border border-line bg-surface-2 px-3 py-1.5 text-[0.86rem] text-muted">
                    {it}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div data-reveal className="card mt-7 grid items-center gap-8 p-9 max-md:p-6 lg:grid-cols-2">
          <div>
            <p className="kicker">{h.craftKicker}</p>
            <h3 className="mb-3 font-head text-[1.45rem] leading-tight font-semibold">{h.craftTitle}</h3>
            <p className="text-[1.04rem] text-muted">{h.craftText}</p>
          </div>
          <svg viewBox="0 0 360 300" className="diagram w-full max-w-[380px] justify-self-center overflow-visible" aria-hidden>
            <polygon className="hex hex-outer" points="180,14 330,98 330,202 180,286 30,202 30,98" />
            <polygon className="hex hex-inner" points="180,84 250,122 250,178 180,216 110,178 110,122" />
            <text className="hex-label" x="180" y="146">{h.hexLabel}</text>
            <text className="t-sub" x="180" y="164">{h.hexSub}</text>
            <g className="port"><circle cx="30" cy="98" r="5" /><text x="22" y="80" style={{ textAnchor: "start" }}>JSF</text></g>
            <g className="port"><circle cx="180" cy="14" r="5" /><text x="194" y="10" style={{ textAnchor: "start" }}>API REST</text></g>
            <g className="port"><circle cx="330" cy="98" r="5" /><text x="338" y="80" style={{ textAnchor: "end" }}>Keycloak</text></g>
            <g className="port"><circle cx="330" cy="202" r="5" /><text x="338" y="228" style={{ textAnchor: "end" }}>{h.hexSms}</text></g>
            <g className="port"><circle cx="180" cy="286" r="5" /><text x="194" y="297" style={{ textAnchor: "start" }}>PostgreSQL</text></g>
            <g className="port"><circle cx="30" cy="202" r="5" /><text x="22" y="228" style={{ textAnchor: "start" }}>Oracle</text></g>
          </svg>
        </div>
      </div>
    </section>
  );
}

/* Architecture hexagonale détaillée : domaine, ports, adaptateurs et monde extérieur */
type Arch = Content["skillsHead"]["arch"];
type Box = { t: string; s: string };

function SvgNode({ x, y, w, h = 44, n, cls = "node" }: { x: number; y: number; w: number; h?: number; n: Box; cls?: string }) {
  return (
    <g className={cls}>
      <rect x={x} y={y} width={w} height={h} rx="10" />
      <text className="t-main" x={x + w / 2} y={y + 19}>{n.t}</text>
      <text className="t-sub" x={x + w / 2} y={y + 35}>{n.s}</text>
    </g>
  );
}

function HexDiagram({ a }: { a: Arch }) {
  const m = "url(#arr-hex)";
  return (
    <svg viewBox="0 0 440 300" className="diagram mx-auto block w-full max-w-[440px]" role="img" aria-label={a.hexLabel}>
      <defs>
        <marker id="arr-hex" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" className="arrowhead" />
        </marker>
      </defs>
      <polygon className="hex hex-outer" points="110,150 165,50 275,50 330,150 275,250 165,250" />
      <polygon className="hex hex-inner" points="155,150 188,96 252,96 285,150 252,204 188,204" />
      <text className="t-main" x="220" y="76">{a.ring}</text>
      <text className="t-sub" x="220" y="232">{a.ringSub}</text>
      <text className="hex-label" x="220" y="146">{a.domain}</text>
      <text className="t-sub" x="220" y="163">{a.domainSub}</text>
      <g className="node node-core">
        <rect x="118" y="139" width="56" height="22" rx="11" />
        <text className="t-sub" x="146" y="154">{a.portIn}</text>
      </g>
      <g className="node node-core">
        <rect x="266" y="139" width="56" height="22" rx="11" />
        <text className="t-sub" x="294" y="154">{a.portOut}</text>
      </g>
      <SvgNode x={0} y={52} w={100} n={a.left[0]} />
      <SvgNode x={0} y={204} w={100} n={a.left[1]} />
      <SvgNode x={340} y={52} w={100} n={a.right[0]} cls="node node-out" />
      <SvgNode x={340} y={204} w={100} n={a.right[1]} cls="node node-out" />
      <path className="flow" d="M101 74 C 114 74, 104 150, 115 150" markerEnd={m} />
      <path className="flow" d="M101 226 C 114 226, 104 150, 115 150" markerEnd={m} />
      <path className="flow flow-alt" d="M323 150 C 334 150, 326 74, 337 74" markerEnd={m} />
      <path className="flow flow-alt" d="M323 150 C 334 150, 326 226, 337 226" markerEnd={m} />
    </svg>
  );
}

/* MVC : utilisateur → vue → contrôleur → modèle → vue */
function MvcDiagram({ a }: { a: Arch }) {
  const v = a.mvc;
  const m = "url(#arr-mvc)";
  return (
    <svg viewBox="0 0 360 220" className="diagram mx-auto block w-full max-w-[400px]" role="img" aria-label={a.mvcLabel}>
      <defs>
        <marker id="arr-mvc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" className="arrowhead" />
        </marker>
      </defs>
      <SvgNode x={0} y={8} w={100} h={46} n={v.user} />
      <SvgNode x={130} y={8} w={120} h={46} n={v.ctrl} cls="node node-core" />
      <SvgNode x={0} y={166} w={110} h={46} n={v.view} />
      <SvgNode x={238} y={166} w={122} h={46} n={v.model} cls="node node-out" />
      <path className="flow" d="M50 56 L50 162" markerEnd={m} />
      <text className="t-sub" x="58" y="113" style={{ textAnchor: "start" }}>{v.click}</text>
      <path className="flow" d="M100 166 L162 58" markerEnd={m} />
      <text className="t-sub" x="140" y="118" style={{ textAnchor: "start" }}>{v.action}</text>
      <path className="flow" d="M222 56 L280 162" markerEnd={m} />
      <text className="t-sub" x="260" y="104" style={{ textAnchor: "start" }}>{v.update}</text>
      <path className="flow flow-alt" d="M236 189 L114 189" markerEnd={m} />
      <text className="t-sub" x="175" y="181">{v.data}</text>
    </svg>
  );
}

/* Cycle d'un projet : étapes verticales et boucle de suivi */
function PmFlow({ steps, loop }: { steps: { t: string; s: string }[]; loop: string }) {
  const mid = "arr-pm-flow";
  const h = 50;
  const gap = 22;
  const total = steps.length * h + (steps.length - 1) * gap;
  return (
    <svg
      viewBox={`0 0 306 ${total + 8}`}
      className="diagram mx-auto block w-full max-w-[340px]"
      role="img"
      aria-label={steps.map((st) => st.t).join(" → ")}
    >
      <defs>
        <marker id={mid} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" className="arrowhead" />
        </marker>
      </defs>
      {steps.map((st, i) => {
        const y = 4 + i * (h + gap);
        const cls = i === steps.length - 1 ? "node node-out" : i === 0 ? "node node-core" : "node";
        return (
          <g key={st.t}>
            {i > 0 && <path className="flow" d={`M120 ${y - gap + 2} L120 ${y - 3}`} markerEnd={`url(#${mid})`} />}
            <g className={cls}>
              <rect x="4" y={y} width="232" height={h} rx="11" />
              <text className="t-sub" x="22" y={y + 22} style={{ textAnchor: "start", fill: "var(--accent)" }}>
                {String(i + 1).padStart(2, "0")}
              </text>
              <text className="t-main" x="132" y={y + 22}>{st.t}</text>
              <text className="t-sub" x="132" y={y + 38}>{st.s}</text>
            </g>
          </g>
        );
      })}
      <path
        className="flow flow-alt"
        d={`M238 ${total - h / 2 + 4} C 286 ${total - h / 2 + 4}, 286 ${h / 2 + 4}, 240 ${h / 2 + 4}`}
        markerEnd={`url(#${mid})`}
      />
      <text className="t-sub" transform={`translate(290 ${total / 2 + 4}) rotate(90)`}>{loop}</text>
    </svg>
  );
}

/* ===== Parcours ===== */
export function Timeline({ c }: { c: Content }) {
  return (
    <section id="parcours" className="py-28 max-md:py-20">
      <div className="container-site">
        <SectionHead kicker={c.timelineHead.kicker} title={c.timelineHead.title} />
        <ol className="relative grid gap-4.5 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-line md:before:left-[210px]">
          {c.experiences.map((x) => (
            <li key={x.title} data-reveal className={`grid md:grid-cols-[210px_1fr] ${x.current ? "tl-current" : ""}`}>
              <div className="flex items-center gap-2 pb-2.5 pl-7.5 md:flex-col md:items-start md:pt-5.5 md:pr-7 md:pb-0 md:pl-0">
                <span className="font-mono text-[0.8rem] text-muted">{x.period}</span>
                {x.badge && (
                  <span className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[0.72rem] text-faint">
                    {x.badge}
                  </span>
                )}
              </div>
              <div
                className={`tl-body relative ml-7.5 rounded-2xl border bg-surface px-6.5 py-5.5 md:ml-9 ${
                  x.current ? "[border-color:color-mix(in_srgb,var(--accent)_55%,var(--line))]" : "border-line"
                }`}
              >
                <h3 className="font-head text-[1.18rem] font-semibold">{x.title}</h3>
                <p className="mt-0.5 mb-3 text-[0.9rem] font-medium text-accent">{x.org}</p>
                <ul className="grid gap-2">
                  {x.points.map((p) => (
                    <li key={p} className="relative pl-5 text-[0.96rem] text-muted before:absolute before:top-[0.72em] before:left-0 before:h-[1.5px] before:w-2.25 before:bg-accent">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ===== Projets ===== */
export function Projects({ c }: { c: Content }) {
  return (
    <section id="projets" className="bg-bg-alt py-28 max-md:py-20">
      <div className="container-site">
        <SectionHead kicker={c.projectsHead.kicker} title={c.projectsHead.title}>
          {c.projectsHead.lead}
        </SectionHead>
        <div className="grid grid-flow-dense gap-4.5 md:grid-cols-2 lg:grid-cols-3">
          {c.projects.map((p) => (
            <article
              key={p.name}
              data-reveal
              className={`card flex flex-col p-6.5 transition duration-250 hover:-translate-y-1 hover:border-accent hover:shadow-card ${
                p.featured
                  ? "md:col-span-2 [background:radial-gradient(120%_120%_at_100%_0%,var(--accent-soft),transparent_55%),var(--surface)]"
                  : ""
              }`}
            >
              <div className="mb-4.5 flex items-center justify-between">
                <span className="rounded-md bg-accent-soft px-2.5 py-1 font-mono text-[0.75rem] font-medium tracking-[0.08em] text-accent uppercase">
                  {p.tag}
                </span>
                <span className="font-mono text-[0.8rem] text-faint">{p.meta}</span>
              </div>
              <ProjectSchema id={p.name} nodes={p.schema} />
              <h3 className={`mb-2 font-head font-bold tracking-[-0.01em] ${p.featured ? "text-[2rem]" : "text-[1.5rem]"}`}>{p.name}</h3>
              <p className="mb-5 text-[0.97rem] text-muted">{p.text}</p>
              <p className="mb-5 text-[0.88rem] text-muted">
                <span className="font-mono text-[0.74rem] tracking-[0.08em] text-accent uppercase">{c.ui.role}</span> {p.role}
              </p>
              <ul className="mt-auto flex flex-wrap gap-1.5">
                {p.stack.map((t) => (
                  <li key={t} className="rounded-md border border-dashed border-line px-2 py-0.5 font-mono text-[0.76rem] text-faint">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Petit schéma de flux d'un projet : entrée → cœur → sortie */
type SchemaNode = { t: string; s: string };
function ProjectSchema({ id, nodes }: { id: string; nodes: SchemaNode[] }) {
  const mid = `arr-${id.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const boxes = [
    { x: 0, w: 100 },
    { x: 124, w: 112 },
    { x: 260, w: 100 },
  ];
  return (
    <div className="mb-5 rounded-xl border border-line bg-bg/40 px-3 py-3.5">
      <svg viewBox="0 0 360 64" className="diagram mx-auto block w-full max-w-[400px]" role="img" aria-label={nodes.map((n) => n.t).join(" → ")}>
        <defs>
          <marker id={mid} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" className="arrowhead" />
          </marker>
        </defs>
        <path className="flow" d="M101 32 L121 32" markerEnd={`url(#${mid})`} />
        <path className="flow" d="M237 32 L257 32" markerEnd={`url(#${mid})`} />
        {nodes.map((n, i) => (
          <g key={n.t} className={i === 1 ? "node node-core" : "node"}>
            <rect x={boxes[i].x + 0.8} y={6} width={boxes[i].w - 1.6} height={52} rx={11} />
            <text className="t-main" x={boxes[i].x + boxes[i].w / 2} y={29}>
              {n.t}
            </text>
            <text className="t-sub" x={boxes[i].x + boxes[i].w / 2} y={46}>
              {n.s}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ===== Outils créés ===== */
type Step = { t: string; s: string };
type ToolSchemaData = { top: Step; core: string; steps: Step[]; bottom: Step; back: string };

function ToolSchema({ id, d }: { id: string; d: ToolSchemaData }) {
  const mid = `arr-tool-${id.toLowerCase()}`;
  const marker = `url(#${mid})`;
  return (
    <svg
      viewBox="0 0 380 452"
      className="diagram mx-auto block w-full max-w-[400px]"
      role="img"
      aria-label={`${d.top.t} → ${d.core} (${d.steps.map((x) => x.t).join(", ")}) → ${d.bottom.t}`}
    >
      <defs>
        <marker id={mid} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" className="arrowhead" />
        </marker>
      </defs>
      <g className="node">
        <rect x="40" y="4" width="260" height="52" rx="12" />
        <text className="t-main" x="170" y="27">{d.top.t}</text>
        <text className="t-sub" x="170" y="44">{d.top.s}</text>
      </g>
      <path className="flow" d="M170 58 L170 84" markerEnd={marker} />
      <g className="node node-core">
        <rect x="10" y="88" width="320" height="270" rx="16" />
      </g>
      <text className="t-main" x="170" y="116" style={{ fontSize: 16 }}>{d.core}</text>
      {d.steps.map((st, i) => {
        const y = 132 + i * 74;
        return (
          <g key={st.t}>
            {i > 0 && <path className="flow" d={`M170 ${y - 20} L170 ${y - 4}`} markerEnd={marker} />}
            <g className="node">
              <rect x="30" y={y} width="280" height="54" rx="11" />
              <text className="t-sub" x="50" y={y + 22} style={{ textAnchor: "start", fill: "var(--accent)" }}>
                {String(i + 1).padStart(2, "0")}
              </text>
              <text className="t-main" x="185" y={y + 24}>{st.t}</text>
              <text className="t-sub" x="185" y={y + 41}>{st.s}</text>
            </g>
          </g>
        );
      })}
      <path className="flow" d="M170 360 L170 386" markerEnd={marker} />
      <g className="node node-out">
        <rect x="40" y="390" width="260" height="52" rx="12" />
        <text className="t-main" x="170" y="413">{d.bottom.t}</text>
        <text className="t-sub" x="170" y="430">{d.bottom.s}</text>
      </g>
      <path className="flow flow-alt" d="M302 416 C 362 416, 362 30, 304 30" markerEnd={marker} />
      <text className="t-sub" transform="translate(368 223) rotate(90)">{d.back}</text>
    </svg>
  );
}

export function Tools({ c }: { c: Content }) {
  return (
    <section id="outils" className="py-28 max-md:py-20">
      <div className="container-site">
        <SectionHead kicker={c.toolsHead.kicker} title={c.toolsHead.title}>
          {c.toolsHead.lead}
        </SectionHead>
        <div className="grid gap-6">
          {c.tools.map((t) => (
            <article
              key={t.name}
              data-reveal
              className="card grid items-center gap-10 p-8 max-md:gap-7 max-md:p-4.5 lg:grid-cols-[1fr_400px] [background:radial-gradient(110%_110%_at_100%_0%,var(--accent-soft),transparent_55%),var(--surface)]"
            >
              <div>
                <div className="mb-4.5 flex items-center gap-3">
                  <span className="rounded-md bg-accent-soft px-2.5 py-1 font-mono text-[0.75rem] font-medium tracking-[0.08em] text-accent uppercase">
                    {t.tag}
                  </span>
                  <span className="font-mono text-[0.8rem] text-faint">{t.meta}</span>
                </div>
                <h3 className="mb-2 font-head text-[2rem] font-bold tracking-[-0.01em]">{t.name}</h3>
                <p className="mb-4 text-[0.98rem] text-muted">{t.text}</p>
                <p className="mb-5 text-[0.88rem] text-muted">
                  <span className="font-mono text-[0.74rem] tracking-[0.08em] text-accent uppercase">{c.ui.role}</span> {t.role}
                </p>
                <ul className="mb-6 grid gap-2">
                  {t.features.map((f) => (
                    <li key={f} className="relative pl-5 text-[0.93rem] text-muted before:absolute before:top-[0.6em] before:left-0 before:size-1.5 before:rounded-full before:bg-accent">
                      {f}
                    </li>
                  ))}
                </ul>
                <ul className="flex flex-wrap gap-1.5">
                  {t.stack.map((x) => (
                    <li key={x} className="rounded-md border border-dashed border-line px-2 py-0.5 font-mono text-[0.76rem] text-faint">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-line bg-bg/40 p-4 max-md:-mx-1.5 max-md:border-0 max-md:bg-transparent max-md:p-0">
                <ToolSchema id={t.name} d={t.schema} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ===== Formation ===== */
export function Education({ c }: { c: Content }) {
  return (
    <section id="formation" className="py-28 max-md:py-20">
      <div className="container-site">
        <SectionHead kicker={c.educationHead.kicker} title={c.educationHead.title} />
        <div className="grid gap-4.5 lg:grid-cols-3">
          {c.education.map((e) => (
            <article key={e.title} data-reveal className="card p-6">
              <span className="font-mono text-[0.8rem] text-accent">{e.period}</span>
              <h3 className="mt-2.5 mb-1 font-head text-[1.15rem] font-semibold">{e.title}</h3>
              <p className="text-[0.93rem] text-muted">{e.school}</p>
            </article>
          ))}
        </div>
        <p data-reveal className="mt-7 text-[0.95rem] text-muted">
          <span className="mr-1.5 font-mono text-[0.8rem] text-faint">{c.ui.languages}</span> {c.extras.languages} &nbsp;·&nbsp;{" "}
          <span className="mr-1.5 font-mono text-[0.8rem] text-faint">{c.ui.hobbies}</span> {c.extras.hobbies}
        </p>
      </div>
    </section>
  );
}

/* ===== Contact ===== */
export function Contact({ c }: { c: Content }) {
  const person = c.person;
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-28 max-md:py-20">
      <div aria-hidden className="grid-bg [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,#000_0%,transparent_75%)]" />
      <div data-reveal className="container-site relative max-w-[860px] text-center">
        <p className="kicker">{c.contact.kicker}</p>
        <h2 className="mb-10 font-head font-bold tracking-[-0.025em] [font-size:clamp(2rem,4.6vw,3.4rem)] leading-[1.12]">
          {c.contact.titleA}
          <em className="text-accent not-italic">{c.contact.titleEm}</em>
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          <a className="btn btn-primary px-6 py-4 text-base max-md:w-full max-md:justify-center" href={`mailto:${person.email}`}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            {person.email}
          </a>
          <CopyMail email={person.email} label={c.ui.copy} copied={c.ui.copied} />
          <a
            className="btn btn-ghost px-6 py-4 text-base max-md:w-full max-md:justify-center"
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
            </svg>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

/* ===== Pied de page ===== */
export function Footer({ c }: { c: Content }) {
  const person = c.person;
  return (
    <footer className="border-t border-line py-7 text-[0.88rem] text-faint">
      <div className="container-site flex flex-wrap justify-between gap-4">
        <p>
          © <Year /> {person.fullName} · {person.role}
        </p>
        <div className="flex gap-5">
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
            LinkedIn
          </a>
          <a href="#top" className="hover:text-accent">
            {c.ui.top}
          </a>
        </div>
      </div>
    </footer>
  );
}
