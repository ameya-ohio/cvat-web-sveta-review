"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { Code2, HardDrive } from "lucide-react";
import { AnimatedBeamPath } from "@/components/enterprise/AnimatedBeamPath";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

/* "Works with the stack you already run": four bento cells (storage, models, frameworks, open source), each a
   diagram plus one line. */

const TILE = "grid place-items-center rounded-xl border border-surface/12 bg-white text-surface shadow-[0_8px_20px_-10px_rgba(26,26,26,0.25)]";
const logo = (n: string) => `/assets/platform/sdk/logos/${n}.svg`;

function CvatTile({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={cn(TILE, "h-14 w-[108px]", className)} style={style}>
      <Image src="/images/cvat-logo-black.svg" alt="" width={72} height={14} className="h-3.5 w-auto" />
    </div>
  );
}

/* --- Data storage: four sources beam into CVAT --- */

const SOURCES: readonly { name: string; logo?: string; icon?: ReactNode }[] = [
  { name: "Amazon S3", logo: "amazons3" },
  { name: "Google Cloud", logo: "googlecloudstorage" },
  { name: "Azure Blob", icon: <span className="text-[11px] font-semibold">Az</span> },
  { name: "Local", icon: <HardDrive className="size-4" strokeWidth={1.75} /> },
];
const ROW = 46;
const SRC_W = 132;

export function StorageVisual() {
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  const [ref, visible] = useInView<HTMLDivElement>({ once: false, threshold: 0.1 });
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const H = ROW * SOURCES.length;
  const mid = H / 2;
  const end = w - 116;
  return (
    <div ref={ref} aria-hidden className="w-full max-w-[540px] px-8">
      <div ref={wrap} className="relative text-orange" style={{ height: H }}>
        {w > 0
          ? SOURCES.map((_, i) => {
              const y = ROW * i + ROW / 2;
              const x0 = SRC_W + 4;
              const bend = x0 + (end - x0) * 0.55;
              const d = `M ${x0} ${y} H ${bend - 14} Q ${bend} ${y} ${bend} ${y + Math.sign(mid - y) * 14} V ${mid - Math.sign(mid - y) * 14} Q ${bend} ${mid} ${bend + 14} ${mid} H ${end}`;
              return <AnimatedBeamPath key={i} d={d} width={w} height={H} playing={visible && !reduced} duration={2.4 + i * 0.35} className="absolute inset-0" />;
            })
          : null}
        {SOURCES.map((s, i) => (
          <div key={s.name} className="absolute left-0 flex items-center gap-2" style={{ top: ROW * i + 5, width: SRC_W }}>
            <span className={cn(TILE, "size-9 flex-none")}>{s.logo ? <Image src={logo(s.logo)} alt="" width={16} height={16} className="size-4 opacity-80" /> : s.icon}</span>
            <span className="truncate text-[12px] text-surface/65">{s.name}</span>
          </div>
        ))}
        <CvatTile className="absolute right-0 -translate-y-1/2" style={{ top: mid }} />
      </div>
    </div>
  );
}

/* --- Model agnostic: a row of model sources; the highlight moves across them --- */

const MODELS: readonly { name: string; logo?: string; mark?: ReactNode }[] = [
  { name: "Hugging Face", logo: "huggingface" },
  { name: "Roboflow", logo: "roboflow" },
  { name: "Ultralytics", mark: <span className="text-[12px] font-semibold tracking-[-0.02em]">YOLO</span> },
  { name: "Your model", mark: <Code2 className="size-5" strokeWidth={1.75} /> },
];

function ModelsVisual() {
  const reduced = useReducedMotion();
  const [ref, on] = useInView<HTMLDivElement>({ threshold: 0.5, once: false });
  const [active, setActive] = useState(MODELS.length - 1);
  useEffect(() => {
    if (!on || reduced) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % MODELS.length), 1600);
    return () => window.clearInterval(id);
  }, [on, reduced]);
  return (
    <div ref={ref} aria-hidden className="flex items-start gap-3 sm:gap-4">
      {MODELS.map((m, i) => {
        const lit = i === active;
        return (
          <div key={m.name} className="flex w-[64px] flex-col items-center sm:w-[72px]">
            <span
              className={cn(
                TILE,
                "size-14 transition-all duration-500 sm:size-16",
                lit && "-translate-y-1.5 border-orange/40 shadow-[0_0_0_4px_rgba(255,115,0,0.10),0_14px_30px_-12px_rgba(255,115,0,0.45)]",
              )}
            >
              {m.logo ? <Image src={logo(m.logo)} alt="" width={22} height={22} className="size-[22px]" /> : m.mark}
            </span>
            <span className={cn("mt-2.5 rounded-full px-2 py-0.5 text-[11px] whitespace-nowrap transition-all duration-500", lit ? "bg-orange/10 text-[#c2410c]" : "text-transparent")}>
              {m.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* --- Framework free: how each framework gets the data --- */

const FRAMEWORKS = [
  { fw: "PyTorch", logo: "pytorch", via: "cvat_sdk.pytorch", how: "native" },
  { fw: "TensorFlow", via: "COCO 1.0", how: "export" },
  { fw: "Keras", via: "Pascal VOC 1.1", how: "export" },
  { fw: "JAX", via: "Datumaro 1.0", how: "export" },
] as const;

function FrameworksVisual() {
  const [ref, on] = useInView<HTMLDivElement>({ threshold: 0.5 });
  const reduced = useReducedMotion();
  return (
    <div ref={ref} aria-hidden className="w-full px-8 font-mono text-[12.5px]">
      {FRAMEWORKS.map((f, i) => (
        <div
          key={f.fw}
          className={cn("grid grid-cols-[104px_1fr_auto] items-center gap-3 border-b border-surface/10 py-3 transition-all duration-500 last:border-b-0", on || reduced ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0")}
          style={{ transitionDelay: `${i * 110}ms` }}
        >
          <span className="flex items-center gap-2 font-sans text-[13.5px] font-medium text-surface">
            {"logo" in f ? <Image src={logo(f.logo)} alt="" width={14} height={14} className="size-3.5 opacity-80" /> : <span className="size-3.5" />}
            {f.fw}
          </span>
          <span className="truncate text-surface/75">{f.via}</span>
          <span className="text-surface/40">{f.how}</span>
        </div>
      ))}
    </div>
  );
}

/* --- Open source: the repo, a real 30-day download chart from PyPI, and the contributors --- */

export type OpenStats = { stars: string; downloads: string; contributors: string; daily: readonly number[]; avatars: readonly string[] };

function OpenSourceVisual({ stats }: { stats: OpenStats }) {
  const [ref, on] = useInView<HTMLDivElement>({ threshold: 0.5 });
  const reduced = useReducedMotion();
  const W = 520;
  const H = 96;
  const max = Math.max(...stats.daily);
  const pts = stats.daily.map((v, i) => [Math.round((i / (stats.daily.length - 1)) * W), Math.round(H - 6 - (v / max) * (H - 12))] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
  const area = `${line} L${W},${H} L0,${H} Z`;
  return (
    <div ref={ref} aria-hidden className="flex w-full flex-col gap-4 px-8">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-[14px] text-surface">
          <Image src={logo("github")} alt="" width={16} height={16} className="size-4" />
          <span>
            cvat-ai/<span className="font-semibold">cvat</span>
          </span>
        </span>
        <span className="flex overflow-hidden rounded-md border border-surface/15 bg-white text-[12px] text-surface">
          <span className="border-r border-surface/15 px-2.5 py-1">★ Star</span>
          <span className="px-2.5 py-1 tabular-nums">{stats.stars}</span>
        </span>
      </div>
      <div className="rounded-xl border border-surface/10 bg-white px-4 pt-3 pb-2">
        <p className="flex items-baseline justify-between text-[12px] text-surface/55">
          <span>
            <span className="text-[15px] font-semibold text-surface tabular-nums">{stats.downloads}</span> SDK downloads
          </span>
          <span>last 30 days</span>
        </p>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="mt-2 h-[72px] w-full">
          <defs>
            <linearGradient id="dl-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#ff7300" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#ff7300" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={area} fill="url(#dl-fill)" style={{ opacity: on || reduced ? 1 : 0, transition: "opacity 900ms 300ms" }} />
          <path
            d={line}
            fill="none"
            stroke="#ff7300"
            strokeWidth={2}
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={on || reduced ? 0 : 1}
            style={{ transition: reduced ? undefined : "stroke-dashoffset 1400ms cubic-bezier(0.65,0,0.35,1)" }}
          />
        </svg>
      </div>
      <div className="flex items-center gap-3">
        <span className="flex -space-x-2">
          {stats.avatars.map((src, i) => (
            <Image key={src} src={src} alt="" width={28} height={28} unoptimized className="size-7 rounded-full border-2 border-[#f5f4f1] bg-white" style={{ zIndex: stats.avatars.length - i }} />
          ))}
        </span>
        <span className="text-[13px] text-surface/65">
          <span className="font-semibold text-surface">{stats.contributors}</span> contributors
        </span>
      </div>
    </div>
  );
}

export function StackBento({ stats }: { stats: OpenStats }) {
  const cells: readonly { title: string; body: string; visual: ReactNode; span: string }[] = [
    { title: "Data storage", body: "Stream directly from AWS S3, Google Cloud, Azure, or local storage.", visual: <StorageVisual />, span: "md:col-span-3" },
    { title: "Model agnostic", body: "Bring models from Hugging Face, Roboflow, Ultralytics, or any custom API.", visual: <ModelsVisual />, span: "md:col-span-2" },
    { title: "Framework free", body: "Export, filter, and train seamlessly in PyTorch, TensorFlow, JAX, or Keras.", visual: <FrameworksVisual />, span: "md:col-span-2" },
    { title: "Open source", body: "Built in the open, with the community that uses it every day.", visual: <OpenSourceVisual stats={stats} />, span: "md:col-span-3" },
  ];
  return (
    <section aria-labelledby="stack-title" className="bg-white px-gutter pt-[clamp(96px,10vw,160px)] text-surface">
      <h2 id="stack-title" className="text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em]">
        Works with the stack you already run
      </h2>
      <ul className="mt-[clamp(32px,4vw,56px)] grid gap-3 md:grid-cols-5">
        {cells.map((c) => (
          <li key={c.title} className={cn("flex flex-col overflow-hidden rounded-2xl bg-[#f5f4f1]", c.span)}>
            <div className="flex min-h-[260px] flex-1 items-center justify-center overflow-hidden py-8">{c.visual}</div>
            <div className="px-8 pb-7">
              <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{c.title}</h3>
              <p className="mt-1.5 max-w-[46ch] text-[14.5px] leading-[1.55] text-surface/60 md:min-h-[3.1em]">{c.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
