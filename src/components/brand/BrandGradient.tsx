import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import "./brand-gradient.css";

/* CVAT brand gradient: the seeded generator from docs/brand/creative-color-system.html.
   One family leads; at most one neighbour joins through blended mid-tones. Light arrives as painted washes, never
   from a centre. Everything comes from the seed, so the same seed always renders the same image (server and client). */

export type GradientPalette =
  | "Ember"
  | "Ember → Peach"
  | "Peach"
  | "Terracotta"
  | "Peach → Ocean"
  | "Ocean → Peach"
  | "Ocean"
  | "Ocean Mist"
  | "Ocean → Ink"
  | "Ink"
  | "Ink → Ember"
  | "Ink → Peach"
  | "Ink → Ocean";
export type GradientComposition = "sweep" | "fold" | "haze";

const PALETTES: Record<GradientPalette, { ramp: readonly string[]; dark: boolean }> = {
  Ember: { ramp: ["#f4e4c4", "#f6d491", "#f8bd5c", "#f9a03c", "#f5792c", "#e65a0a"], dark: false },
  "Ember → Peach": { ramp: ["#f6d491", "#f8bd5c", "#f9a03c", "#f8a86d", "#f68b5b", "#e07a4e"], dark: false },
  Peach: { ramp: ["#fbe7d8", "#f8c9a6", "#f9b98d", "#f8a86d", "#f68b5b", "#e07a4e"], dark: false },
  Terracotta: { ramp: ["#f8c9a6", "#f9b98d", "#e07a4e", "#c17956", "#a35e41", "#8f4e33"], dark: false },
  "Peach → Ocean": { ramp: ["#f8a86d", "#f68b5b", "#c99a8e", "#a88aa3", "#8a8db7", "#2248bd"], dark: false },
  "Ocean → Peach": { ramp: ["#143099", "#2248bd", "#8a8db7", "#a88aa3", "#c99a8e", "#f68b5b"], dark: true },
  Ocean: { ramp: ["#bac7dd", "#798ebf", "#2248bd", "#1838ab", "#10267e", "#0b1a57"], dark: true },
  "Ocean Mist": { ramp: ["#ffffff", "#e3e9f4", "#bac7dd", "#a3b2d2", "#798ebf", "#5d73ad"], dark: false },
  "Ocean → Ink": { ramp: ["#798ebf", "#2248bd", "#143099", "#0b1a57", "#111522", "#161616"], dark: true },
  Ink: { ramp: ["#3a3836", "#2b2a29", "#222120", "#1a1a1a", "#141414", "#0d0d0d"], dark: true },
  // Ink and neutrals passing into a family's light values (50 to 400). For dark heroes: keep the ink side under the copy.
  "Ink → Ember": { ramp: ["#161616", "#1f1e1d", "#3a3836", "#8c8578", "#f4e4c4", "#f6d491", "#f8bd5c", "#f9a03c"], dark: true },
  "Ink → Peach": { ramp: ["#161616", "#1f1e1d", "#3a3836", "#8f857f", "#fbe7d8", "#f8c9a6", "#f9b98d", "#f8a86d"], dark: true },
  "Ink → Ocean": { ramp: ["#161616", "#1b1c20", "#33363e", "#7d8596", "#e3e9f4", "#bac7dd", "#798ebf", "#2248bd"], dark: true },
};
const WEIGHTED: readonly GradientPalette[] = ["Ember", "Ember", "Ember → Peach", "Ember → Peach", "Peach", "Peach", "Terracotta", "Peach → Ocean", "Ocean → Peach", "Ocean", "Ocean Mist", "Ocean → Ink", "Ink"];
const COMPS: readonly GradientComposition[] = ["sweep", "sweep", "fold", "haze"];
const CFG: Record<GradientComposition, { count: [number, number]; width: [number, number]; curve: number; blur: number; disp: number; op: [number, number] }> = {
  sweep: { count: [3, 5], width: [16, 30], curve: 22, blur: 5, disp: 18, op: [0.6, 0.95] },
  fold: { count: [2, 4], width: [22, 40], curve: 55, blur: 6, disp: 24, op: [0.65, 0.95] },
  haze: { count: [3, 4], width: [34, 60], curve: 30, blur: 9, disp: 30, op: [0.5, 0.8] },
};

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n: number) => n.toFixed(2);
const shade = (hex: string, k: number) =>
  "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");

export function gradientSpec(
  seed: number,
  palette?: GradientPalette,
  comp?: GradientComposition,
  grainOverride?: number,
  dir?: { angle?: number; reverse?: boolean },
) {
  const r = rng(seed);
  const name = palette ?? WEIGHTED[Math.floor(r() * WEIGHTED.length)];
  const pal = PALETTES[name];
  const c = comp ?? COMPS[Math.floor(r() * COMPS.length)];
  const flip = r() < 0.5;
  const ramp = (dir?.reverse ?? flip) ? [...pal.ramp].reverse() : [...pal.ramp];
  const rolled = Math.round(-55 + r() * 110 + (r() < 0.25 ? 90 : 0));
  // a fixed angle still gets a little seeded drift so pieces don't look identical
  const angle = dir?.angle !== undefined ? Math.round(dir.angle + (r() - 0.5) * 16) : rolled;
  const grain = grainOverride ?? Math.round((0.06 + r() * 0.16) * 100) / 100;
  const n = ramp.length;
  const cfg = CFG[c];

  const stops: { offset: string; color: string }[] = [];
  let t = 0;
  ramp.forEach((color) => {
    stops.push({ offset: f(Math.min(1, t)), color });
    t += (1 / (n - 1)) * (0.6 + r() * 0.8);
  });

  const bands: { d: string; color: string; width: string; opacity: string }[] = [];
  const count = cfg.count[0] + Math.floor(r() * (cfg.count[1] - cfg.count[0] + 1));
  for (let k = 0; k < count; k++) {
    const pos = (k + 0.3 + r() * 0.4) / count;
    const y = -20 + pos * 140;
    const ci = Math.max(0, Math.min(n - 1, Math.round(pos * (n - 1) + (r() - 0.5) * 2)));
    const w = cfg.width[0] + r() * (cfg.width[1] - cfg.width[0]);
    const a = (r() - 0.5) * 2 * cfg.curve;
    const b = (r() - 0.5) * 2 * cfg.curve;
    const op = cfg.op[0] + r() * (cfg.op[1] - cfg.op[0]);
    bands.push({ d: `M -60 ${f(y)} C 10 ${f(y + a)}, 90 ${f(y + b)}, 160 ${f(y + (a - b) / 2)}`, color: ramp[ci], width: f(w), opacity: f(op) });
  }
  // depth: one deeper wash pushed into the dark end
  const y1 = 105 + r() * 25, y2 = 95 + r() * 30, y3 = 100 + r() * 30, y4 = 110 + r() * 25;
  bands.push({ d: `M -60 ${f(y1)} C 10 ${f(y2)}, 90 ${f(y3)}, 160 ${f(y4)}`, color: shade(ramp[n - 1], pal.dark ? 0.75 : 0.82), width: f(30 + r() * 25), opacity: f(0.55 + r() * 0.35) });

  return {
    name,
    comp: c,
    angle,
    dark: pal.dark,
    grain,
    stops,
    bands,
    noise: (0.02 + r() * 0.03).toFixed(3),
    gx: `${Math.round(r() * 100)}%`,
    gy: `${Math.round(r() * 100)}%`,
    cfg,
  };
}

export function BrandGradient({
  seed,
  palette,
  composition,
  grain,
  angle,
  reverse,
  className,
  style,
  children,
}: {
  seed: number;
  palette?: GradientPalette;
  composition?: GradientComposition;
  /** 0 to switch grain off; otherwise the seed picks 0.06 to 0.22. */
  grain?: number;
  /** Direction of the ramp: -90 runs first value on the left to last on the right; 0 runs top to bottom. */
  angle?: number;
  reverse?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: ReactNode;
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const s = gradientSpec(seed, palette, composition, grain, { angle, reverse });
  return (
    <div
      className={cn("brand-gradient", s.grain > 0 && "brand-gradient-grain", className)}
      style={
        {
          "--bg-grain": s.dark ? (s.grain * 0.55).toFixed(3) : String(s.grain),
          "--bg-blend": s.dark ? "screen" : "multiply",
          "--bg-gx": s.gx,
          "--bg-gy": s.gy,
          ...style,
        } as React.CSSProperties
      }
    >
      <svg className="brand-gradient-wash" viewBox="0 0 100 62.5" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1">
            {s.stops.map((st, i) => (
              <stop key={i} offset={st.offset} stopColor={st.color} />
            ))}
          </linearGradient>
          <filter id={`${id}f`} x="-50%" y="-50%" width="200%" height="200%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency={s.noise} numOctaves={2} seed={seed % 997} result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale={s.cfg.disp} xChannelSelector="R" yChannelSelector="G" result="d" />
            <feGaussianBlur in="d" stdDeviation={s.cfg.blur} />
          </filter>
        </defs>
        <g transform={`rotate(${s.angle} 50 31.25)`}>
          <rect x="-80" y="-80" width="260" height="222" fill={`url(#${id}l)`} />
          <g filter={`url(#${id}f)`}>
            {s.bands.map((b, i) => (
              <path key={i} d={b.d} stroke={b.color} strokeWidth={b.width} strokeLinecap="round" fill="none" opacity={b.opacity} />
            ))}
          </g>
        </g>
      </svg>
      {children}
    </div>
  );
}
