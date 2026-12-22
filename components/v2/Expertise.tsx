"use client";

import { useState } from "react";
import type { V2 } from "@/lib/v2";

type E = V2["expertise"];

const LEFT = [
  { id: "web", y: 76 },
  { id: "api", y: 151 },
  { id: "identity", y: 226 },
];
const RIGHT = [
  { id: "db", y: 76 },
  { id: "notif", y: 151 },
  { id: "partners", y: 226 },
];
// Sommets de l'hexagone intérieur reliés à chaque adaptateur
const LINK: Record<string, [number, number]> = {
  web: [239, 121],
  api: [208, 175],
  identity: [239, 229],
  db: [301, 121],
  notif: [332, 175],
  partners: [301, 229],
};

/** Compétences : une liste à gauche, l'architecture à droite ; la compétence choisie s'allume dans le schéma. */
export default function Expertise({ e }: { e: E }) {
  const [sel, setSel] = useState(e.domains[0].id);
  const active = new Set(e.domains.find((d) => d.id === sel)?.nodes ?? []);
  const on = (id: string) => (active.has(id) ? "on" : "");

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
      <ul className="grid">
        {e.domains.map((d) => {
          const isOn = d.id === sel;
          return (
            <li key={d.id} className="border-b v2-rule">
              <button
                type="button"
                aria-pressed={isOn}
                onClick={() => setSel(d.id)}
                className="group w-full cursor-pointer py-4.5 text-left"
              >
                <span className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className={`size-2 rotate-45 border transition-colors ${isOn ? "border-[var(--v-accent)] bg-[var(--v-accent)]" : "border-[var(--v-faint)]"}`}
                  />
                  <span className={`v2-head text-[1.12rem] font-semibold transition-colors ${isOn ? "v2-accent" : "group-hover:text-[var(--v-accent)]"}`}>
                    {d.t}
                  </span>
                </span>
                <span className="mt-1 block pl-5 text-[0.92rem] v2-muted">{d.d}</span>
                <span className="mt-3 flex flex-wrap gap-1.5 pl-5">
                  {d.tags.map((tg) => (
                    <span key={tg} className="v2-tag">
                      {tg}
                    </span>
                  ))}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <figure className="v2-blueprint p-3 max-lg:order-first lg:sticky lg:top-24">
        <svg viewBox="0 0 546 380" className="vd block w-full" role="img" aria-label={e.diagramTitle}>
          <text className="tl" x="16" y="40">{e.inbound}</text>
          <text className="tl" x="530" y="40" style={{ textAnchor: "end" }}>{e.outbound}</text>

          <polygon className="hex-o" points="182,175 226,99 314,99 358,175 314,251 226,251" />
          {[...LEFT, ...RIGHT].map((n) => {
            const left = LEFT.includes(n);
            const [x2, y2] = LINK[n.id];
            const x1 = left ? 166 : 362;
            const y1 = n.y + 24;
            const mx = (x1 + x2) / 2;
            return (
              <path key={`l-${n.id}`} className={active.has(n.id) ? "ln-a" : "ln dash"} d={`M${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`} />
            );
          })}
          <g className={on("core")}>
            <polygon className="hex-i" points="208,175 239,121 301,121 332,175 301,229 239,229" />
            <text className="t1" x="270" y="173" style={{ fontSize: 15 }}>{e.core[0]}</text>
            <text className="t2" x="270" y="191">{e.core[1]}</text>
          </g>
          <text className="t2" x="270" y="282">{e.ports}</text>

          {LEFT.map((n) => (
            <g key={n.id} className={on(n.id)}>
              <rect className="box" x="16" y={n.y} width="150" height="48" rx="10" />
              <text className="t1" x="91" y={n.y + 21}>{e.nodes[n.id][0]}</text>
              <text className="t2" x="91" y={n.y + 37}>{e.nodes[n.id][1]}</text>
            </g>
          ))}
          {RIGHT.map((n) => (
            <g key={n.id} className={on(n.id)}>
              <rect className="box" x="362" y={n.y} width="168" height="48" rx="10" />
              <text className="t1" x="446" y={n.y + 21}>{e.nodes[n.id][0]}</text>
              <text className="t2" x="446" y={n.y + 37}>{e.nodes[n.id][1]}</text>
            </g>
          ))}

          <g className={`grp-delivery ${on("delivery")}`}>
            <rect className="box" x="16" y="318" width="514" height="40" rx="10" />
            <text className="t2" x="273" y="342">{e.delivery}</text>
          </g>
        </svg>
        <figcaption className="v2-label mt-2 px-1">{e.diagramTitle}</figcaption>
      </figure>
    </div>
  );
}
