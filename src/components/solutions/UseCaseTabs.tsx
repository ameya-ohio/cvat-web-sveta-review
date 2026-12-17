"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { USE_CASE_TRACES } from "./use-case-traces";
import "./use-case-traces.css";

/** `swatch` is a Tailwind background class, e.g. "bg-[#ff7300]". */
type Annotation = { label: string; swatch: string };

export type UseCase = {
  label: string;
  title: string;
  description: string;
  image: { src: string; width: number; height: number; alt: string };
  /** Rows for the small CVAT objects panel floated over the photo. */
  annotations: readonly Annotation[];
};

type Props = { eyebrow: string; heading: string; items: readonly UseCase[] };

/** Centered heading and pill tabs; the active tab shows a square photo beside its title and one line. */
export function UseCaseTabs({ eyebrow, heading, items }: Props) {
  const [active, setActive] = useState(0);
  const id = useId();

  return (
    <section aria-labelledby={`${id}-title`} className="bg-[#fafafa] px-gutter py-[clamp(72px,8.6vw,124px)] text-surface">
      <div className="text-center">
        <p className="text-[11px] leading-none tracking-[0.05em] text-[#525252] uppercase">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-4 text-[clamp(32px,3.33vw,48px)] leading-[1.1] font-normal tracking-[-0.05em] text-balance">
          {heading}
        </h2>
      </div>

      <div
        role="tablist"
        aria-label={heading}
        className="-mx-gutter mt-8 flex gap-3 overflow-x-auto px-gutter [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0"
        onKeyDown={(e) => {
          const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
          if (!step) return;
          e.preventDefault();
          const next = (active + step + items.length) % items.length;
          setActive(next);
          document.getElementById(`${id}-tab-${next}`)?.focus();
        }}
      >
        {items.map((item, i) => (
          <button
            key={item.label}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`flex-none rounded-full border px-6 py-[11px] text-[15px] leading-[1.1] font-medium tracking-[-0.03em] whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange/40 ${
              i === active ? "border-surface bg-surface text-white" : "border-surface/10 bg-white text-surface hover:border-surface/30"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Every panel stays mounted so switching tabs never waits on an image load. */}
      <div className="mt-[clamp(40px,6vw,90px)] grid">
        {items.map((item, i) => (
          <div
            key={item.label}
            id={`${id}-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${i}`}
            hidden={i !== active}
            className="col-start-1 row-start-1 grid gap-8 md:grid-cols-2 md:items-center md:gap-16"
          >
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                loading="eager"
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0" data-on={i === active}>
                <Traces src={item.image.src} rows={item.annotations} />
                <ObjectsPanel rows={tracedRows(item)} />
              </div>
            </div>

            <div>
              <h3 className="max-w-[18ch] text-[clamp(24px,2.22vw,32px)] leading-[1.1] font-medium tracking-[-0.03em] text-balance">
                {item.title}
              </h3>
              <p className="mt-4 max-w-[40ch] text-[16px] leading-[1.5] text-[#838383]">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const hex = (swatch: string) => swatch.match(/#[0-9a-f]{6}/i)?.[0] ?? "#ff7300";

/** Panel rows limited to the labels actually drawn on the photo. */
export function tracedRows(item: UseCase) {
  const t = USE_CASE_TRACES[item.image.src];
  if (!t) return item.annotations;
  const drawn = new Set(t.shapes.map((s) => s.label));
  return item.annotations.filter((a) => drawn.has(a.label));
}

/** The photo's annotations (SAM 3 masks and boxes) drawn in CVAT's style: thin outline, light fill in the label colour.
    The SVG uses the photo's own pixel space and slices like object-cover, so shapes stay on their objects. */
export function Traces({ src, rows }: { src: string; rows: readonly Annotation[] }) {
  const t = USE_CASE_TRACES[src];
  if (!t) return null;
  const color = new Map(rows.map((r) => [r.label, hex(r.swatch)]));
  return (
    <svg aria-hidden viewBox={`0 0 ${t.w} ${t.h}`} preserveAspectRatio="xMidYMid slice" className="uc-traces absolute inset-0 size-full">
      {t.shapes.map((s, k) => {
        const c = color.get(s.label) ?? "#ff7300";
        return (
          <polygon
            key={k}
            points={s.pts.join(",")}
            fill={c}
            fillOpacity={0.22}
            stroke={c}
            strokeWidth={2}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            style={{ "--k": k } as React.CSSProperties}
          />
        );
      })}
    </svg>
  );
}

/** A small frosted-glass objects list floated over the photo, like a product UI card. */
export function ObjectsPanel({ rows }: { rows: readonly Annotation[] }) {
  return (
    <div
      aria-hidden
      className="absolute bottom-[6%] left-[6%] w-[min(200px,50%)] rounded-lg border border-white/20 bg-black/25 p-2.5 text-[11px] text-white shadow-[0_12px_32px_rgba(0,0,0,0.18)] backdrop-blur-md backdrop-saturate-150"
    >
      <p className="border-b border-white/20 pb-1.5 font-medium">Objects</p>
      <ul className="mt-1 flex flex-col">
        {rows.map((row) => (
          <li key={row.label} className="flex items-center gap-2 py-1">
            <span className={`size-2 flex-none rounded-[2px] ${row.swatch}`} />
            <span className="truncate font-mono text-[10.5px] text-white/90">{row.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
