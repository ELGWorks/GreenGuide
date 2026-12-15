import type { ReactNode } from "react";

/**
 * Placeholder illustrations (inline SVG, no image files) for products that have no photo yet.
 * kind: "plant" | "terrarium" | "seed", variant 0 to 5. Drawn once on the server; zero JavaScript.
 * Replace by giving the item a real `image` in site.ts.
 */
export type ArtKind = "plant" | "terrarium" | "seed";

const W = 400;
const H = 500;

/** Small seeded random so every render (server and browser) draws the same picture */
function rng(seed: number) {
  let a = seed * 2654435761 + 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A leaf pointing up from (0,0), length l, half-width w */
const leafPath = (l: number, w: number) =>
  `M0 0C${w} ${-l * 0.28} ${w * 0.85} ${-l * 0.78} 0 ${-l}C${-w * 0.85} ${-l * 0.78} ${-w} ${-l * 0.28} 0 0Z`;

function Leaf({
  x, y, l, w, rot, fill, vein = true,
}: { x: number; y: number; l: number; w: number; rot: number; fill: string; vein?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={leafPath(l, w)} fill={fill} />
      {vein ? <path d={`M0 0L0 ${-l * 0.9}`} stroke="#000" strokeOpacity=".18" strokeWidth="1.6" /> : null}
    </g>
  );
}

const BG: Record<ArtKind, [string, string][]> = {
  plant: [
    ["#e9e1cf", "#d3c9b0"], ["#1f3a2a", "#12261b"], ["#f3d9c6", "#e2bfa6"],
    ["#c9dcc0", "#a9c49d"], ["#2a4a3b", "#16302a"], ["#efe6d8", "#d9ccb6"],
  ],
  terrarium: [
    ["#14281d", "#0a1610"], ["#dbe9d0", "#b9d1a8"], ["#203a31", "#122319"],
    ["#f1e4cf", "#dcc7a5"], ["#2b4337", "#16261f"], ["#d7e4cf", "#aec6a2"],
  ],
  seed: [
    ["#f4efe2", "#e3dac2"], ["#1d3526", "#10241a"], ["#e6f0c9", "#cde09c"],
    ["#2c4a3a", "#183026"], ["#f0dccb", "#e0c0a5"], ["#d9e5d0", "#b7ccab"],
  ],
};

/* ------------------------------ PLANTS ------------------------------ */

const POTS = ["#c5714b", "#f1ede4", "#2b2f2b", "#b98558", "#e7dcc6", "#6f8f7a"];

function Pot({ i, hanging = false }: { i: number; hanging?: boolean }) {
  const c = POTS[i % POTS.length];
  return (
    <g>
      <ellipse cx="200" cy="468" rx="92" ry="9" fill="#000" opacity=".16" />
      <path d="M118 380H282L266 462Q264 470 254 470H146Q136 470 134 462Z" fill={c} />
      <rect x="110" y="368" width="180" height="22" rx="5" fill={c} />
      <rect x="110" y="368" width="180" height="22" rx="5" fill="#fff" opacity=".12" />
      <path d="M122 392H278" stroke="#000" strokeOpacity=".12" strokeWidth="2" />
      {hanging ? null : <ellipse cx="200" cy="370" rx="86" ry="6" fill="#2a1d14" />}
    </g>
  );
}

function Plant({ v }: { v: number }) {
  const r = rng(v + 11);
  const out: ReactNode[] = [];

  if (v === 0) {
    // Monstera: big heart leaves on long stems
    const greens = ["#2f7d4a", "#27693f", "#3b9159", "#1f5a37"];
    const spots: [number, number, number, number][] = [
      [-56, 150, 150, 64], [-30, 110, 190, 78], [0, 85, 210, 86], [28, 112, 186, 76],
      [54, 150, 148, 62], [-80, 200, 110, 50], [78, 200, 110, 50],
    ];
    spots.forEach(([rot, , len, w], k) => {
      const rad = (rot * Math.PI) / 180;
      const sx = 200, sy = 372;
      const tipX = sx + Math.sin(rad) * (len * 0.75), tipY = sy - Math.cos(rad) * (len * 0.75);
      out.push(
        <path key={`s${k}`} d={`M${sx} ${sy}Q${sx + Math.sin(rad) * len * 0.3} ${sy - len * 0.55} ${tipX} ${tipY}`} stroke="#2a6a40" strokeWidth="4" fill="none" strokeLinecap="round" />,
      );
      out.push(
        <g key={`l${k}`} transform={`translate(${tipX} ${tipY}) rotate(${rot * 0.9 + 12 * (k % 2 ? 1 : -1)})`}>
          <path d={`M0 0C${w} ${-w * 0.2} ${w * 0.95} ${-w * 1.2} 0 ${-w * 1.35}C${-w * 0.95} ${-w * 1.2} ${-w} ${-w * 0.2} 0 0Z`} fill={greens[k % 4]} />
          <path d={`M0 0L0 ${-w * 1.2}`} stroke="#000" strokeOpacity=".2" strokeWidth="2" />
          <ellipse cx={w * 0.7} cy={-w * 0.55} rx="6" ry="14" fill="#fff" opacity="0" />
          <path d={`M${w * 0.72} ${-w * 0.5}L${w * 0.28} ${-w * 0.52}M${-w * 0.72} ${-w * 0.5}L${-w * 0.28} ${-w * 0.52}M${w * 0.55} ${-w * 0.85}L${w * 0.2} ${-w * 0.8}M${-w * 0.55} ${-w * 0.85}L${-w * 0.2} ${-w * 0.8}`} stroke="#000" strokeOpacity=".14" strokeWidth="2" />
        </g>,
      );
    });
  } else if (v === 1) {
    // Snake plant: tall pointed blades with a pale edge
    const blades: [number, number, number][] = [
      [-22, 250, 26], [-9, 300, 28], [4, 330, 30], [16, 280, 26], [28, 220, 24], [-34, 190, 22], [40, 175, 20],
    ];
    blades.forEach(([rot, len, w], k) => {
      out.push(
        <g key={k} transform={`translate(${200 + (k - 3) * 9} 376) rotate(${rot})`}>
          <path d={leafPath(len, w)} fill="#e1d98a" />
          <path d={leafPath(len, w - 5)} transform="translate(0 -1)" fill={k % 2 ? "#2d6a48" : "#3a7d4d"} />
          <path d={`M-${w * 0.35} ${-len * 0.25}Q0 ${-len * 0.3} ${w * 0.35} ${-len * 0.25}M-${w * 0.3} ${-len * 0.45}Q0 ${-len * 0.5} ${w * 0.3} ${-len * 0.45}M-${w * 0.22} ${-len * 0.65}Q0 ${-len * 0.7} ${w * 0.22} ${-len * 0.65}`} stroke="#bfe0a0" strokeOpacity=".5" strokeWidth="2.5" fill="none" />
        </g>,
      );
    });
  } else if (v === 2) {
    // Pothos: trailing vines spilling over the rim
    const vines: [number, number][] = [[-1, 0], [1, 0], [-1, 1], [1, 1], [-1, 2]];
    out.push(<path key="mound" d="M120 372Q150 330 200 322Q250 330 280 372Z" fill="#2c7a48" />);
    vines.forEach(([dir, k]) => {
      const x0 = 200 + dir * (50 + k * 22), y0 = 372;
      const xe = x0 + dir * (30 + r() * 30), ye = 440 + k * 22;
      out.push(<path key={`v${dir}${k}`} d={`M${x0} ${y0}Q${x0 + dir * 40} ${(y0 + ye) / 2 + 10} ${xe} ${ye}`} stroke="#2a6a40" strokeWidth="3" fill="none" />);
      for (let n = 0; n < 7; n++) {
        const t = (n + 1) / 8;
        const px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * (x0 + dir * 40) + t * t * xe;
        const py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * ((y0 + ye) / 2 + 10) + t * t * ye;
        out.push(<Leaf key={`p${dir}${k}${n}`} x={px} y={py} l={34 - n * 1.5} w={15 - n * 0.4} rot={180 + dir * (20 + r() * 30)} fill={n % 3 === 0 ? "#6fb062" : "#3d9158"} />);
      }
    });
    for (let n = 0; n < 9; n++) {
      out.push(<Leaf key={`t${n}`} x={150 + n * 12} y={345} l={50 + r() * 26} w={20} rot={-70 + n * 17 + r() * 8} fill={n % 2 ? "#3d9158" : "#2c7a48"} />);
    }
  } else if (v === 3) {
    // Boston fern: arching fronds made of small leaflets
    for (let f = 0; f < 11; f++) {
      const a = -78 + f * 15.6;
      const rad = (a * Math.PI) / 180;
      const len = 190 + r() * 40;
      const ex = 200 + Math.sin(rad) * len, ey = 372 - Math.cos(rad) * len * 0.82;
      const cx = 200 + Math.sin(rad) * len * 0.35, cy = 372 - Math.cos(rad) * len * 0.95;
      out.push(<path key={`f${f}`} d={`M200 372Q${cx} ${cy} ${ex} ${ey}`} stroke="#2d7048" strokeWidth="3" fill="none" />);
      for (let n = 1; n < 14; n++) {
        const t = n / 14;
        const px = (1 - t) * (1 - t) * 200 + 2 * (1 - t) * t * cx + t * t * ex;
        const py = (1 - t) * (1 - t) * 372 + 2 * (1 - t) * t * cy + t * t * ey;
        const sz = 26 * (1 - t * 0.6);
        const ang = a + 40 * t * Math.sign(a || 1);
        const col = n % 2 ? "#3f9a58" : "#2f8049";
        out.push(<Leaf key={`a${f}${n}`} x={px} y={py} l={sz} w={sz * 0.24} rot={ang + 70} fill={col} vein={false} />);
        out.push(<Leaf key={`b${f}${n}`} x={px} y={py} l={sz} w={sz * 0.24} rot={ang - 70} fill={col} vein={false} />);
      }
    }
  } else if (v === 4) {
    // Echeveria rosette
    const cols = ["#7fb7a4", "#6da898", "#8cc4ae", "#5f9a8c"];
    for (let ring = 4; ring >= 0; ring--) {
      const n = 6 + ring * 3;
      for (let k = 0; k < n; k++) {
        const a = (k / n) * 360 + ring * 17;
        out.push(
          <g key={`${ring}-${k}`} transform={`translate(200 316) rotate(${a}) translate(0 ${-6 - ring * 10}) rotate(${-ring * 6})`}>
            <path d={leafPath(34 + ring * 9, 13 + ring * 2.6)} fill={cols[(ring + k) % 4]} />
            <path d={leafPath(34 + ring * 9, 13 + ring * 2.6)} fill="none" stroke="#e8a3b5" strokeOpacity={ring > 2 ? 0.7 : 0.25} strokeWidth="2" />
          </g>,
        );
      }
    }
    out.push(<circle key="c" cx="200" cy="316" r="8" fill="#b9dccb" />);
    out.push(<ellipse key="pb" cx="200" cy="372" rx="80" ry="8" fill="#d6c6a4" />);
  } else {
    // Rubber plant: upright stem, glossy oval leaves
    out.push(<path key="st" d="M200 376C198 300 204 230 200 120" stroke="#6b4a3a" strokeWidth="9" fill="none" strokeLinecap="round" />);
    for (let n = 0; n < 9; n++) {
      const y = 350 - n * 28;
      const side = n % 2 ? 1 : -1;
      out.push(
        <g key={n} transform={`translate(200 ${y}) rotate(${side * (62 - n * 2)})`}>
          <path d={leafPath(96 - n * 4, 36 - n)} fill={n % 3 === 0 ? "#1f4d33" : "#276040"} />
          <path d={`M0 0L0 ${-(88 - n * 4)}`} stroke="#c97b6a" strokeOpacity=".75" strokeWidth="3" />
          <path d={leafPath(96 - n * 4, 36 - n)} fill="#fff" opacity=".06" transform="translate(-6 0) scale(.5 1)" />
        </g>,
      );
    }
    out.push(<Leaf key="top" x={200} y={130} l={70} w={24} rot={0} fill="#9a3f4f" />);
  }

  return (
    <g>
      {v === 2 ? <Pot i={v} /> : null}
      {out}
      {v === 2 ? null : <Pot i={v} />}
    </g>
  );
}

/* ---------------------------- TERRARIUMS ---------------------------- */

function Mounds({ x, y, w, seed, rich }: { x: number; y: number; w: number; seed: number; rich?: boolean }) {
  const r = rng(seed);
  const bits: ReactNode[] = [];
  // soil + pebbles
  bits.push(<rect key="soil" x={x} y={y} width={w} height="46" fill="#4b3526" />);
  bits.push(<rect key="soil2" x={x} y={y + 22} width={w} height="26" fill="#2f2118" />);
  for (let n = 0; n < Math.floor(w / 16); n++) {
    bits.push(<ellipse key={`p${n}`} cx={x + 8 + n * 16 + r() * 4} cy={y + 40 + r() * 8} rx={6 + r() * 4} ry={4 + r() * 2} fill={["#d9d4c7", "#b8b2a2", "#e8e3d6"][n % 3]} />);
  }
  // moss mat
  bits.push(<path key="moss" d={`M${x} ${y + 4}Q${x + w * 0.2} ${y - 26} ${x + w * 0.4} ${y - 6}Q${x + w * 0.6} ${y - 30} ${x + w * 0.8} ${y - 8}Q${x + w * 0.92} ${y - 18} ${x + w} ${y}V${y + 12}H${x}Z`} fill="#4f8f3a" />);
  bits.push(<path key="moss2" d={`M${x} ${y + 8}Q${x + w * 0.3} ${y - 8} ${x + w * 0.55} ${y + 4}T${x + w} ${y + 6}V${y + 14}H${x}Z`} fill="#6bb04a" />);
  // little ferns and leaves
  const n = rich ? 5 : 3;
  for (let k = 0; k < n; k++) {
    const px = x + w * (0.16 + (k / (n - 1 || 1)) * 0.68);
    for (let j = 0; j < 5; j++) {
      bits.push(<Leaf key={`l${k}${j}`} x={px} y={y} l={44 + r() * 38} w={9} rot={-48 + j * 24 + r() * 10} fill={j % 2 ? "#3f9a58" : "#2f7e49"} vein={false} />);
    }
  }
  // mushroom
  bits.push(
    <g key="mush">
      <rect x={x + w * 0.74} y={y - 22} width="5" height="22" fill="#f1e6d0" />
      <path d={`M${x + w * 0.74 - 10} ${y - 20}Q${x + w * 0.74 + 2.5} ${y - 42} ${x + w * 0.74 + 15} ${y - 20}Z`} fill="#d8503f" />
      <circle cx={x + w * 0.74 - 2} cy={y - 28} r="2" fill="#fff" />
      <circle cx={x + w * 0.74 + 8} cy={y - 26} r="1.6" fill="#fff" />
    </g>,
  );
  return <>{bits}</>;
}

function Terrarium({ v }: { v: number }) {
  const id = `tc${v}`;
  const glass = (d: string) => (
    <>
      <path d={d} fill="#bfe3dc" opacity=".16" />
      <path d={d} fill="none" stroke="#e8fbf6" strokeOpacity=".7" strokeWidth="3" />
    </>
  );
  const shine = (d: string) => <path d={d} stroke="#fff" strokeOpacity=".55" strokeWidth="7" strokeLinecap="round" fill="none" />;

  if (v === 0) {
    // classic cork jar
    const d = "M118 150H282V170Q300 190 300 230V420Q300 450 270 450H130Q100 450 100 420V230Q100 190 118 170Z";
    return (
      <g>
        <ellipse cx="200" cy="456" rx="120" ry="10" fill="#000" opacity=".25" />
        <clipPath id={id}><path d={d} /></clipPath>
        <g clipPath={`url(#${id})`}><Mounds x={100} y={360} w={200} seed={1} rich /></g>
        {glass(d)}
        {shine("M122 215V395")}
        <rect x="112" y="108" width="176" height="46" rx="8" fill="#b98a58" />
        <path d="M120 126H280M120 140H280" stroke="#8d6538" strokeOpacity=".5" strokeWidth="2" />
      </g>
    );
  }
  if (v === 1) {
    // globe on a wooden stand
    return (
      <g>
        <ellipse cx="200" cy="466" rx="104" ry="9" fill="#000" opacity=".2" />
        <clipPath id={id}><circle cx="200" cy="290" r="130" /></clipPath>
        <g clipPath={`url(#${id})`}><Mounds x={70} y={340} w={260} seed={2} rich /></g>
        {glass("M200 160a130 130 0 1 0 0.01 0Z")}
        {shine("M110 230Q96 290 118 350")}
        <path d="M150 420L128 468M250 420L272 468M142 430H258" stroke="#8a5c36" strokeWidth="11" strokeLinecap="round" />
        <path d="M150 156Q200 140 250 156L246 168Q200 156 154 168Z" fill="#b98a58" />
      </g>
    );
  }
  if (v === 2) {
    // tall cylinder
    const d = "M140 70H260Q270 70 270 82V430Q270 450 250 450H150Q130 450 130 430V82Q130 70 140 70Z";
    return (
      <g>
        <ellipse cx="200" cy="456" rx="94" ry="9" fill="#000" opacity=".25" />
        <clipPath id={id}><path d={d} /></clipPath>
        <g clipPath={`url(#${id})`}>
          <rect x="130" y="330" width="140" height="130" fill="#d9d1bf" />
          <Mounds x={130} y={350} w={140} seed={3} />
          {[0, 1, 2, 3].map((k) => (
            <Leaf key={k} x={200} y={352} l={150 - k * 12} w={13} rot={-26 + k * 17} fill={k % 2 ? "#3f9a58" : "#2c7a48"} />
          ))}
        </g>
        {glass(d)}
        {shine("M146 100V400")}
        <rect x="136" y="56" width="128" height="22" rx="5" fill="#2b2f2b" />
      </g>
    );
  }
  if (v === 3) {
    // wide open bowl
    const d = "M70 250H330Q330 330 290 400Q250 440 200 440Q150 440 110 400Q70 330 70 250Z";
    return (
      <g>
        <ellipse cx="200" cy="452" rx="100" ry="9" fill="#000" opacity=".22" />
        <clipPath id={id}><path d={d} /></clipPath>
        <g clipPath={`url(#${id})`}><Mounds x={70} y={350} w={260} seed={4} rich /></g>
        <path d="M70 250Q200 232 330 250" fill="none" stroke="#e8fbf6" strokeOpacity=".7" strokeWidth="3" />
        {glass(d)}
        {shine("M92 285Q100 345 130 385")}
        <path d="M170 440H230L238 462H162Z" fill="#8a5c36" />
      </g>
    );
  }
  if (v === 4) {
    // hanging orb
    return (
      <g>
        <path d="M200 20V150M200 40L150 150M200 40L250 150" stroke="#c9ae83" strokeWidth="4" fill="none" />
        <circle cx="200" cy="36" r="8" fill="none" stroke="#c9ae83" strokeWidth="4" />
        <clipPath id={id}><circle cx="200" cy="290" r="118" /></clipPath>
        <g clipPath={`url(#${id})`}><Mounds x={82} y={346} w={236} seed={5} rich /></g>
        {glass("M200 172a118 118 0 1 0 0.01 0Z")}
        {shine("M118 240Q108 292 126 340")}
        <rect x="170" y="150" width="60" height="30" rx="6" fill="#2b2f2b" />
        <path d="M186 410Q200 470 214 410" stroke="#e8fbf6" strokeOpacity="0" fill="none" />
      </g>
    );
  }
  // apothecary jar with foot, wide neck lid
  const d = "M110 190H290Q320 220 320 270V380Q320 420 280 420H120Q80 420 80 380V270Q80 220 110 190Z";
  return (
    <g>
      <ellipse cx="200" cy="462" rx="118" ry="9" fill="#000" opacity=".22" />
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}><Mounds x={80} y={340} w={240} seed={6} rich /></g>
      {glass(d)}
      {shine("M104 250V380")}
      <path d="M130 420H270L284 452H116Z" fill="#cfc6b2" />
      <path d="M100 170H300V190H100Z" fill="#cfc6b2" />
      <path d="M170 150Q200 120 230 150V170H170Z" fill="#cfc6b2" />
      <circle cx="200" cy="126" r="11" fill="#b98a58" />
    </g>
  );
}

/* ------------------------------- SEEDS ------------------------------- */

const PACKETS = ["#7ec26a", "#f2a93b", "#f5d547", "#e2563f", "#a7d36f", "#9b86c9"];
const PACKET_ICON = ["basil", "flower", "sunflower", "chili", "lettuce", "lavender"] as const;

function Seed({ v, label }: { v: number; label?: string }) {
  const c = PACKETS[v % PACKETS.length];
  const icon = PACKET_ICON[v % PACKET_ICON.length];
  const r = rng(v + 40);
  const seeds: ReactNode[] = [];
  for (let n = 0; n < 16; n++) {
    seeds.push(
      <ellipse key={n} cx={90 + r() * 220} cy={438 + r() * 26} rx="6" ry="3.4" transform={`rotate(${r() * 180} 200 450)`} fill={["#3b2a1e", "#6b4a2e", "#c9a96b", "#2b2f2b"][n % 4]} />,
    );
  }
  let art: ReactNode;
  if (icon === "basil" || icon === "lettuce") {
    art = [0, 1, 2, 3, 4].map((k) => <Leaf key={k} x={200} y={308} l={70 + (k % 2) * 14} w={24} rot={-64 + k * 32} fill={k % 2 ? "#2e7a43" : "#1f6a38"} />);
  } else if (icon === "flower" || icon === "sunflower") {
    const pet = icon === "flower" ? "#fff3d1" : "#ffe36b";
    art = (
      <>
        {Array.from({ length: 12 }).map((_, k) => <Leaf key={k} x={200} y={250} l={52} w={11} rot={k * 30} fill={pet} vein={false} />)}
        <circle cx="200" cy="250" r="20" fill={icon === "flower" ? "#d9761d" : "#5a3a1b"} />
        <path d="M200 270V330" stroke="#2e7a43" strokeWidth="6" />
      </>
    );
  } else if (icon === "chili") {
    art = (
      <>
        <path d="M180 220Q140 260 160 320Q168 336 180 316Q200 276 214 230Z" fill="#c33a2b" />
        <path d="M214 230Q226 214 214 204L204 214Z" fill="#2e7a43" />
        <path d="M222 250Q250 280 236 320Q230 332 222 318Q214 288 218 258Z" fill="#e2563f" />
      </>
    );
  } else {
    art = (
      <>
        {[-24, -12, 0, 12, 24].map((o, k) => (
          <g key={k}>
            <path d={`M200 330Q${200 + o} 280 ${200 + o * 1.4} 230`} stroke="#4c7a3e" strokeWidth="3" fill="none" />
            {[0, 1, 2, 3, 4].map((n) => <ellipse key={n} cx={200 + o * 1.4 + (n % 2 ? 3 : -3)} cy={226 + n * 9} rx="5" ry="8" fill="#8a6bc6" />)}
          </g>
        ))}
      </>
    );
  }
  return (
    <g>
      <ellipse cx="200" cy="436" rx="116" ry="10" fill="#000" opacity=".18" />
      <path d="M96 64L108 52L120 64L132 52L144 64L156 52L168 64L180 52L192 64L204 52L216 64L228 52L240 64L252 52L264 64L276 52L288 64L300 52L304 64V420H96Z" fill={c} />
      <path d="M96 64H304V84H96Z" fill="#000" opacity=".12" />
      <rect x="116" y="108" width="168" height="290" rx="12" fill="#fff" opacity=".9" />
      <circle cx="200" cy="262" r="92" fill={c} opacity=".28" />
      {art}
      <text x="200" y="150" textAnchor="middle" fontSize="30" fontWeight="800" fill="#1b2a1f" fontFamily="system-ui, sans-serif">{label ?? ""}</text>
      <text x="200" y="378" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1b2a1f" opacity=".6" fontFamily="system-ui, sans-serif">GreenGuide seeds</text>
      {seeds}
    </g>
  );
}

/* ------------------------------ EXPORT ------------------------------ */

export function MockArt({
  kind,
  variant = 0,
  label,
  className,
}: {
  kind: ArtKind;
  variant?: number;
  /** Short word printed on seed packets */
  label?: string;
  className?: string;
}) {
  const v = ((variant % 6) + 6) % 6;
  const [top, bottom] = BG[kind][v];
  const gid = `bg-${kind}-${v}`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-hidden="true" className={className} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${gid})`} />
      {kind === "plant" ? <Plant v={v} /> : kind === "terrarium" ? <Terrarium v={v} /> : <Seed v={v} label={label} />}
    </svg>
  );
}