import Image from "next/image";
import type { CSSProperties } from "react";
import { ChevronDown, Info, X } from "lucide-react";
import { DemoCursor } from "./cursor";
import type { SceneState } from "./timeline";

/** Source image is 954×528. All geometry below is in image pixels. */
const W = 954;
const H = 528;
const DIAG = Math.hypot(W, H) / Math.SQRT2;

type Mask = {
  id: string;
  d: string;
  /** Flood origin. */
  origin: [number, number];
  bbox: [number, number, number, number];
};

const rects = (list: [number, number, number, number][]) =>
  list.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h${-w}z`).join(" ");

const poly = (pts: [number, number][]) => `M${pts.map((p) => p.join(" ")).join("L")}z`;

const P1_POINTS: [number, number][] = [
  [641.7, 190.7],
  [660.7, 190.7],
  [660.7, 235],
  [678.3, 235],
  [678.3, 318.3],
  [641.7, 318.3],
  [641.7, 303.3],
  [623.3, 303.3],
  [623.3, 221.7],
  [641.7, 221.7],
];

const MASKS: Mask[] = [
  { id: "p1", d: poly(P1_POINTS), origin: [652, 262], bbox: [623, 190, 679, 319] },
  {
    id: "p2",
    d: rects([
      [596, 324.5, 30, 12],
      [609, 337, 28, 12],
      [620, 350, 28, 12.5],
    ]),
    origin: [622, 343],
    bbox: [596, 324, 648, 363],
  },
  {
    id: "p3",
    d: rects([
      [544.5, 324.5, 27.5, 12.5],
      [531, 337, 28.5, 12.5],
      [517.5, 349.5, 26.5, 11.5],
    ]),
    origin: [545, 343],
    bbox: [517, 324, 572, 361],
  },
  {
    id: "p4",
    d: poly([
      [892.7, 181.7],
      [906, 181.7],
      [906.7, 328.3],
      [894.3, 328.3],
      [894.3, 316.7],
      [881.7, 316.7],
      [881.7, 303.3],
      [870.7, 303.3],
      [870.7, 201.7],
      [881.7, 201.7],
      [881.7, 199.3],
      [892.7, 199.3],
    ]),
    origin: [889, 255],
    bbox: [870, 181, 907, 329],
  },
  {
    id: "p5",
    d: rects([
      [835, 326, 28.3, 13.3],
      [751.7, 339.3, 126.6, 12.4],
    ]),
    origin: [815, 342],
    bbox: [751, 326, 879, 352],
  },
  {
    id: "p6",
    d: rects([[740, 351.7, 148.3, 12.3]]),
    origin: [814, 358],
    bbox: [740, 351, 889, 364],
  },
];

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

function floodStyle(m: Mask): CSSProperties {
  const [ox, oy] = m.origin;
  const [x0, y0, x1, y1] = m.bbox;
  const far = Math.max(
    Math.hypot(x0 - ox, y0 - oy),
    Math.hypot(x1 - ox, y0 - oy),
    Math.hypot(x0 - ox, y1 - oy),
    Math.hypot(x1 - ox, y1 - oy),
  );
  return {
    "--cx": pct(ox, W),
    "--cy": pct(oy, H),
    "--r": `${((far + 6) / DIAG) * 100}%`,
  } as CSSProperties;
}

export function ImageScene({ state }: { state: SceneState }) {
  const { spawned, cursor } = state;
  const p1Selected = state.selected === "p1";

  return (
    <div className="absolute inset-0 overflow-hidden bg-sunken [container-type:size]">
      {/* Frame positioned (via container units) so a crop of the image covers the canvas. */}
      <div className="hero-img-frame">
        <Image
          src="/assets/hero/roofs_solar_hero_home.webp"
          alt=""
          fill
          preload
          sizes="(min-width: 1440px) 1800px, (min-width: 768px) 1400px, 700px"
          className="hero-media object-cover"
        />

        {MASKS.map((m) => (
          <svg
            key={m.id}
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            data-on={spawned.has(m.id)}
            className="hero-mask absolute inset-0 h-full w-full"
            style={floodStyle(m)}
          >
            <path
              d={m.d}
              className="hero-mask-shape"
              data-selected={state.selected === m.id}
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        ))}

        {/* Positive click point */}
        <span
          data-on={spawned.has("p1")}
          className="hero-point absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-orange"
          style={{ left: pct(652, W), top: pct(262, H) }}
        />

        {/* Selection handles on p1 */}
        {P1_POINTS.map(([x, y]) => (
          <span
            key={`${x}-${y}`}
            data-on={p1Selected}
            className="hero-handle absolute size-[6px] -translate-x-1/2 -translate-y-1/2 border-[1.5px] border-orange bg-white"
            style={{ left: pct(x, W), top: pct(y, H) }}
          />
        ))}

        {/* Label chip */}
        <span
          data-on={spawned.has("chip-p1")}
          className="hero-chip absolute flex items-center gap-1 rounded-[4px] bg-orange px-1.5 py-[2px] text-[11px] leading-[14px] font-semibold text-[#0b0b0b]"
          style={{ left: pct(641.7, W), top: pct(190.7, H) }}
        >
          solar_panel
          <span className="font-medium opacity-60">0.97</span>
        </span>

        <DemoCursor
          visible={cursor.visible}
          ai={state.tool === "ai"}
          clicks={state.clicks}
          className="hero-cursor-glide"
          style={{ left: pct(cursor.x, W), top: pct(cursor.y, H) }}
        />
      </div>

      {/* Vignette keeps the edges quiet */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_55%,rgba(0,0,0,0.45))]" />

      <AiToolsPanel open={state.panel === "sam"} />
    </div>
  );
}

function AiToolsPanel({ open }: { open: boolean }) {
  return (
    <div
      data-on={open}
      className="hero-popover absolute top-3 left-3 w-[236px] max-md:hidden overflow-hidden rounded-lg border border-surface/10 bg-white/95 text-[12px] leading-4 shadow-[0_12px_32px_rgba(26,26,26,0.22)] backdrop-blur-md"
    >
      <div className="flex items-center justify-between border-b border-surface/10 px-3 py-2">
        <span className="font-medium text-ink">AI Tools</span>
        <X className="size-3 text-ink-faint" />
      </div>
      <div className="flex gap-1 border-b border-surface/10 px-2 py-1.5 text-[11px]">
        <span className="rounded-[5px] bg-surface/[0.07] px-2 py-1 text-ink">Interactors</span>
        <span className="px-2 py-1 text-ink-faint">Detectors</span>
        <span className="px-2 py-1 text-ink-faint">Trackers</span>
      </div>
      <div className="space-y-2 px-3 py-2.5">
        <PanelField label="Model" value="Segment Anything" />
        <PanelField label="Label" value="solar_panel" swatch />
        <p className="flex items-start gap-1.5 pt-0.5 text-[11px] leading-[15px] text-ink-faint">
          <Info className="mt-px size-3 shrink-0" />
          Click inside an object to add a positive point
        </p>
      </div>
    </div>
  );
}

function PanelField({ label, value, swatch }: { label: string; value: string; swatch?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-ink-faint">{label}</span>
      <span className="flex h-6 min-w-0 flex-1 items-center justify-between gap-1.5 rounded-[5px] border border-surface/10 bg-white px-2 text-ink">
        <span className="flex min-w-0 items-center gap-1.5 truncate">
          {swatch && <span className="size-2 shrink-0 rounded-[2px] bg-orange" />}
          {value}
        </span>
        <ChevronDown className="size-3 shrink-0 text-ink-faint" />
      </span>
    </div>
  );
}
