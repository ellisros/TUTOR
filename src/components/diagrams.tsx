import type { DiagramId } from "@/lib/content/types";

// Hand-built SVG diagrams. Label text comes from the lesson so each language gets its own labels.

type Labels = Record<string, string>;
type Pin = { key: string; x: number; y: number; ly: number };

const INK = "#1d1b18";
const SOFT = "#5b564e";

function Pins({ pins, labels, at = 330 }: { pins: Pin[]; labels: Labels; at?: number }) {
  return (
    <g fontSize="13" fontWeight={600} fill={INK}>
      {pins.map((p) => (
        <g key={p.key}>
          <path d={`M${p.x} ${p.y} L${at - 18} ${p.ly} L${at - 6} ${p.ly}`} stroke={SOFT} strokeWidth="1.2" fill="none" />
          <circle cx={p.x} cy={p.y} r="2.5" fill={INK} />
          <text x={at} y={p.ly + 4.5}>
            {labels[p.key]}
          </text>
        </g>
      ))}
    </g>
  );
}

// Fixed pseudo-random scatter so server and client render the same picture.
function scatter(n: number, x0: number, y0: number, w: number, h: number, seed: number) {
  const out: [number, number][] = [];
  let s = seed;
  const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) out.push([x0 + rand() * w, y0 + rand() * h]);
  return out;
}

const Mito = ({ x, y, r = 0 }: { x: number; y: number; r?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <ellipse rx="17" ry="8" fill="#f2c14e" stroke="#a9781a" strokeWidth="1.5" />
    <path d="M-12 0 q3 -6 6 0 t6 0 t6 0 t6 0" fill="none" stroke="#a9781a" strokeWidth="1.2" />
  </g>
);

function AnimalCell({ labels }: { labels: Labels }) {
  const dots = scatter(16, 70, 70, 190, 120, 7);
  return (
    <>
      <path d="M40 130 C40 55 120 28 185 35 C265 42 300 85 292 140 C285 200 230 232 160 226 C85 220 40 190 40 130 Z" fill="#fce7da" stroke="#c85a22" strokeWidth="2.5" />
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.2" fill="#7a3b16" />
      ))}
      <circle cx="150" cy="125" r="40" fill="#f4c3a5" stroke="#8a3f17" strokeWidth="2" />
      <circle cx="158" cy="118" r="11" fill="#d98a5f" />
      <Mito x={235} y={95} r={-25} />
      <Mito x={225} y={180} r={20} />
      <Pins
        labels={labels}
        pins={[
          { key: "membrane", x: 270, y: 62, ly: 40 },
          { key: "mitochondrion", x: 245, y: 90, ly: 85 },
          { key: "ribosome", x: 215, y: 135, ly: 130 },
          { key: "nucleus", x: 186, y: 140, ly: 175 },
          { key: "cytoplasm", x: 110, y: 195, ly: 215 },
        ]}
      />
    </>
  );
}

function PlantCell({ labels }: { labels: Labels }) {
  const chloro: [number, number][] = [[62, 60], [62, 120], [62, 180], [120, 214], [200, 214], [270, 214], [270, 40], [150, 40]];
  return (
    <>
      <rect x="35" y="20" width="260" height="220" rx="10" fill="#e5f1d8" stroke="#3f6b22" strokeWidth="6" />
      <rect x="44" y="29" width="242" height="202" rx="6" fill="#f3f8ec" stroke="#6b8f3e" strokeWidth="1.5" />
      <rect x="90" y="60" width="160" height="130" rx="22" fill="#d6ecf5" stroke="#4d8aa6" strokeWidth="2" />
      {chloro.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse rx="13" ry="8" fill="#4f9a3a" stroke="#2c6320" strokeWidth="1.2" />
          <path d="M-7 -2 h14 M-7 2 h14" stroke="#2c6320" strokeWidth="1" />
        </g>
      ))}
      <circle cx="268" cy="125" r="20" fill="#c9d9b5" stroke="#3f6b22" strokeWidth="2" />
      <Mito x={232} y={203} />
      <Pins
        labels={labels}
        pins={[
          { key: "wall", x: 292, y: 30, ly: 22 },
          { key: "membrane", x: 284, y: 60, ly: 52 },
          { key: "chloroplast", x: 270, y: 40, ly: 82 },
          { key: "nucleus", x: 280, y: 118, ly: 115 },
          { key: "vacuole", x: 240, y: 160, ly: 150 },
          { key: "cytoplasm", x: 268, y: 160, ly: 185 },
          { key: "mitochondrion", x: 245, y: 203, ly: 222 },
        ]}
      />
    </>
  );
}

function BacterialCell({ labels }: { labels: Labels }) {
  return (
    <>
      <rect x="30" y="70" width="270" height="120" rx="60" fill="#dcefe8" stroke="#0a4237" strokeWidth="6" />
      <rect x="39" y="79" width="252" height="102" rx="51" fill="#eef7f3" stroke="#0f5c4d" strokeWidth="1.5" />
      <path
        d="M95 130 C95 100 130 100 145 112 C160 125 175 98 200 104 C230 112 235 140 210 152 C190 162 175 140 150 150 C125 160 95 160 95 130 Z"
        fill="none"
        stroke="#c85a22"
        strokeWidth="2.5"
      />
      <circle cx="250" cy="110" r="9" fill="none" stroke="#b4372f" strokeWidth="2.5" />
      <circle cx="255" cy="150" r="7" fill="none" stroke="#b4372f" strokeWidth="2.5" />
      <Pins
        labels={labels}
        pins={[
          { key: "wall", x: 240, y: 72, ly: 40 },
          { key: "membrane", x: 285, y: 105, ly: 80 },
          { key: "plasmid", x: 259, y: 110, ly: 120 },
          { key: "dna", x: 220, y: 140, ly: 160 },
          { key: "cytoplasm", x: 200, y: 172, ly: 210 },
        ]}
      />
    </>
  );
}

function Diffusion({ labels }: { labels: Labels }) {
  const left = scatter(34, 30, 50, 180, 140, 3);
  const right = scatter(9, 250, 50, 180, 140, 11);
  return (
    <>
      <rect x="20" y="40" width="420" height="160" rx="16" fill="#f7f4ee" stroke="#e4ded3" strokeWidth="2" />
      <line x1="230" y1="40" x2="230" y2="200" stroke="#0f5c4d" strokeWidth="4" strokeDasharray="10 8" />
      {[...left, ...right].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" fill="#c85a22" />
      ))}
      <g fontSize="13" fontWeight={700} fill={INK} textAnchor="middle">
        <text x="120" y="28">{labels.high}</text>
        <text x="340" y="28">{labels.low}</text>
        <text x="230" y="222" fill="#0f5c4d">{labels.membrane}</text>
      </g>
      <g transform="translate(150 250)">
        <path d="M0 0 H150" stroke={INK} strokeWidth="3" />
        <path d="M150 0 l-12 -7 v14 z" fill={INK} />
        <text x="75" y="22" fontSize="13" fontWeight={600} textAnchor="middle" fill={INK}>
          {labels.net}
        </text>
      </g>
    </>
  );
}

function Osmosis({ labels }: { labels: Labels }) {
  const waterL = scatter(36, 30, 55, 180, 130, 5);
  const waterR = scatter(16, 250, 55, 180, 130, 9);
  const sugarL = scatter(3, 40, 60, 160, 120, 21);
  const sugarR = scatter(10, 260, 60, 160, 120, 31);
  return (
    <>
      <rect x="20" y="40" width="420" height="160" rx="16" fill="#f7f4ee" stroke="#e4ded3" strokeWidth="2" />
      <line x1="230" y1="40" x2="230" y2="200" stroke="#0f5c4d" strokeWidth="4" strokeDasharray="5 6" />
      {[...waterL, ...waterR].map(([x, y], i) => (
        <circle key={`w${i}`} cx={x} cy={y} r="4" fill="#4d8aa6" />
      ))}
      {[...sugarL, ...sugarR].map(([x, y], i) => (
        <circle key={`s${i}`} cx={x} cy={y} r="11" fill="#f2c14e" stroke="#a9781a" strokeWidth="1.5" />
      ))}
      <g fontSize="13" fontWeight={700} fill={INK} textAnchor="middle">
        <text x="120" y="28">{labels.dilute}</text>
        <text x="340" y="28">{labels.concentrated}</text>
        <text x="230" y="222" fill="#0f5c4d">{labels.membrane}</text>
      </g>
      <g fontSize="12" fill={INK}>
        <circle cx="30" cy="262" r="4" fill="#4d8aa6" />
        <text x="40" y="266">{labels.water}</text>
        <circle cx="30" cy="284" r="8" fill="#f2c14e" stroke="#a9781a" />
        <text x="44" y="288">{labels.solute}</text>
      </g>
      <g transform="translate(170 262)">
        <path d="M0 0 H130" stroke="#4d8aa6" strokeWidth="3" />
        <path d="M130 0 l-12 -7 v14 z" fill="#4d8aa6" />
        <text x="65" y="22" fontSize="13" fontWeight={600} textAnchor="middle" fill={INK}>
          {labels.net}
        </text>
      </g>
    </>
  );
}

const DIAGRAMS: Record<DiagramId, { view: string; Draw: (p: { labels: Labels }) => React.ReactNode }> = {
  "animal-cell": { view: "0 0 470 250", Draw: AnimalCell },
  "plant-cell": { view: "0 0 470 250", Draw: PlantCell },
  "bacterial-cell": { view: "0 0 470 240", Draw: BacterialCell },
  diffusion: { view: "0 0 460 285", Draw: Diffusion },
  osmosis: { view: "0 0 460 300", Draw: Osmosis },
};

export function Diagram({ id, caption, labels }: { id: DiagramId; caption: string; labels: Labels }) {
  const { view, Draw } = DIAGRAMS[id];
  return (
    <figure className="card my-8 overflow-hidden">
      <div className="bg-[radial-gradient(circle_at_1px_1px,#e4ded3_1px,transparent_0)] bg-[size:18px_18px] p-4 sm:p-6">
        <svg viewBox={view} role="img" aria-label={caption} className="mx-auto h-auto w-full max-w-xl">
          <Draw labels={labels} />
        </svg>
      </div>
      <figcaption className="border-t border-line px-5 py-3 text-sm text-ink-soft">{caption}</figcaption>
    </figure>
  );
}
