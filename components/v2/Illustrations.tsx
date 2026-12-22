import type { V2 } from "@/lib/v2";

type I = V2["projects"]["illus"];

function Arrow({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 10 5 0 10z" className="fill-a" />
      </marker>
    </defs>
  );
}

/** GIMpay : l'usager paie, le programme de 35 plateformes traite, les banques règlent. */
export function GimpayIllus({ i }: { i: I }) {
  const mine = new Set([3, 9, 12, 17, 23, 30]);
  return (
    <svg viewBox="0 0 520 300" className="vd block w-full" aria-hidden>
      <Arrow id="v2-arr-gim" />
      <rect className="box" x="36" y="54" width="92" height="172" rx="16" />
      <rect className="fill-s" x="58" y="64" width="48" height="5" rx="2.5" />
      <rect className="fill-f" x="50" y="92" width="64" height="7" rx="3.5" />
      <rect className="fill-f" x="50" y="108" width="44" height="7" rx="3.5" />
      <rect className="fill-f" x="50" y="124" width="56" height="7" rx="3.5" />
      <rect className="fill-a" x="50" y="186" width="64" height="22" rx="6" />
      <text className="tl" x="82" y="250" style={{ textAnchor: "middle" }}>{i.user}</text>

      <path className="ln-a" d="M134 140 L176 140" markerEnd="url(#v2-arr-gim)" />
      {Array.from({ length: 35 }, (_, k) => {
        const x = 186 + (k % 7) * 30;
        const y = 70 + Math.floor(k / 7) * 30;
        return <rect key={k} className={mine.has(k) ? "box box-accent" : "box"} x={x} y={y} width="22" height="22" rx="5" />;
      })}
      <text className="tl" x="285" y="238" style={{ textAnchor: "middle" }}>{i.platforms}</text>
      <rect className="fill-a" x="246" y="252" width="10" height="10" rx="2.5" />
      <text className="tl" x="262" y="261">{i.mine}</text>

      <path className="ln-a" d="M394 140 L428 140" markerEnd="url(#v2-arr-gim)" />
      <path className="box" d="M436 108 L468 88 L500 108 Z" />
      {[442, 458, 474, 490].map((x) => (
        <rect key={x} className="box" x={x - 3} y="114" width="8" height="44" rx="2" />
      ))}
      <rect className="box" x="432" y="160" width="72" height="10" rx="2" />
      <text className="tl" x="468" y="196" style={{ textAnchor: "middle" }}>{i.banks}</text>
    </svg>
  );
}

/** Suite TimeFlow : planning Gantt, licences Licentia et identité Keycloak. */
export function TimeflowIllus({ i }: { i: I }) {
  const bars = [
    [0, 70],
    [50, 80],
    [110, 120],
    [200, 50],
    [235, 35],
  ];
  return (
    <svg viewBox="0 0 520 300" className="vd block w-full" aria-hidden>
      <Arrow id="v2-arr-tf" />
      {i.gantt.map((g, k) => {
        const y = 62 + k * 40;
        const [s, w] = bars[k];
        return (
          <g key={g}>
            <text className="tl" x="34" y={y + 14}>{g}</text>
            <rect className="fill-s" x="104" y={y + 3} width="270" height="16" rx="8" />
            <rect className={k === 2 ? "fill-a" : "box box-accent"} x={104 + s} y={y + 3} width={w} height="16" rx="8" />
          </g>
        );
      })}
      <path className="ln dash" d="M262 46 L262 266" />
      <rect className="box" x="398" y="56" width="96" height="72" rx="10" />
      <rect className="fill-f" x="412" y="72" width="54" height="6" rx="3" />
      <rect className="fill-f" x="412" y="86" width="40" height="6" rx="3" />
      <circle className="box box-accent" cx="474" cy="108" r="9" />
      <text className="tl" x="446" y="148" style={{ textAnchor: "middle" }}>{i.licences}</text>
      <path className="box box-accent" d="M446 172 L474 182 L474 204 C474 222 461 232 446 238 C431 232 418 222 418 204 L418 182 Z" />
      <path className="ln" d="M435 204 L443 212 L458 196" style={{ stroke: "var(--v-accent)", opacity: 1, strokeWidth: 2 }} />
      <text className="tl" x="446" y="262" style={{ textAnchor: "middle" }}>{i.identity}</text>
      <path className="ln-a" d="M384 92 L392 92" markerEnd="url(#v2-arr-tf)" />
      <path className="ln-a" d="M384 206 L410 206" markerEnd="url(#v2-arr-tf)" />
    </svg>
  );
}

/** BDT Finance : le Trésor émet, l'application gère les titres, l'investisseur souscrit. */
export function BdtIllus({ i }: { i: I }) {
  const rates = [38, 52, 70, 92];
  return (
    <svg viewBox="0 0 520 300" className="vd block w-full" aria-hidden>
      <Arrow id="v2-arr-bdt" />
      <path className="box" d="M34 118 L76 94 L118 118 Z" />
      {[46, 66, 86, 106].map((x) => (
        <rect key={x} className="box" x={x - 4} y="124" width="9" height="40" rx="2" />
      ))}
      <rect className="box" x="30" y="166" width="92" height="10" rx="2" />
      <text className="tl" x="76" y="200" style={{ textAnchor: "middle" }}>{i.treasury}</text>

      <path className="ln-a" d="M128 140 L168 140" markerEnd="url(#v2-arr-bdt)" />
      <text className="tl" x="148" y="128" style={{ textAnchor: "middle" }}>{i.emission}</text>

      <rect className="box" x="176" y="50" width="196" height="200" rx="12" />
      <rect className="fill-s" x="192" y="66" width="90" height="8" rx="4" />
      {i.bills.map((b, k) => {
        const y = 94 + k * 38;
        return (
          <g key={b}>
            <text className="tl" x="192" y={y + 12}>{b}</text>
            <rect className="fill-s" x="300" y={y + 3} width="58" height="12" rx="6" />
            <rect className={k === 3 ? "fill-a" : "box box-accent"} x="300" y={y + 3} width={(58 * rates[k]) / 100} height="12" rx="6" />
          </g>
        );
      })}

      <path className="ln-a" d="M378 140 L420 140" markerEnd="url(#v2-arr-bdt)" />
      <text className="tl" x="400" y="128" style={{ textAnchor: "middle" }}>{i.subscription}</text>
      <circle className="box box-accent" cx="460" cy="118" r="16" />
      <path className="box" d="M430 176 C430 152 446 140 460 140 C474 140 490 152 490 176 Z" />
      <text className="tl" x="460" y="200" style={{ textAnchor: "middle" }}>{i.investor}</text>
    </svg>
  );
}
