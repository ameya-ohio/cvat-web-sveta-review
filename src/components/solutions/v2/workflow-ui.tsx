"use client";

import { useEffect, useState, type ComponentType, type ReactNode, type SVGProps } from "react";
import Image from "next/image";
import { BadgeCheck, Car, Check, CircleHelp, ClipboardCheck, Factory, Leaf, Map as MapIcon, Pencil, Plus, Search, ShieldCheck, Sparkles, Sprout, Stethoscope, Trophy, Truck, Zap } from "lucide-react";
import { DemoCursor } from "@/components/workspace/cursor";
import { cn } from "@/lib/utils";

/*
 * Marketing mockups of the CVAT app, framed like a zoomed-in crop: large type, a breadcrumb header, and content that
 * runs off the panel's right and bottom edges instead of fitting a whole screen. All industry content (sources,
 * frames, boxes, honeypot) comes in as `Mockups` data from the page's content file.
 */

export type Box = [x: number, y: number, w: number, h: number];
type Frame = { src: string; w: number; h: number };

export type Mockups = {
  /** Icon for the project breadcrumb. */
  icon: keyof typeof ICONS;
  connect: { project: string; sources: readonly { source: string; done: string }[] };
  label: {
    /** Breadcrumb page name, e.g. "Frame 412". */
    current: string;
    frame: Frame;
    /** Pixels cropped off the frame's left edge, so the story's objects fill the window. */
    cropX: number;
    /** Box coordinates are in the frame's pixel space. Objects appear in order. */
    objects: readonly { id: string; label: string; box: Box; fixed?: Box }[];
    /** Object an annotator corrects (needs `fixed`), and the hardest object, verified by an expert. */
    correct: string;
    verify: string;
  };
  review: { honeypot: Frame; crop: Box; boxes: readonly Box[] };
};

type UIProps = { playing: boolean; reduced: boolean; data: Mockups };

const ICONS = { car: Car, factory: Factory, leaf: Leaf, map: MapIcon, shield: ShieldCheck, sprout: Sprout, stethoscope: Stethoscope, trophy: Trophy, truck: Truck, zap: Zap };

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

/** Advances 0..steps-1 on a loop while `playing`; returns the final step when motion is off. */
function useLoop(steps: number, ms: number, playing: boolean, reduced: boolean) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!playing || reduced) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % steps), ms);
    return () => window.clearInterval(id);
  }, [steps, ms, playing, reduced]);
  return reduced ? steps - 1 : step;
}

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

/** Window chrome: a breadcrumb ending in an icon-tagged current page, plus an optional status on the right. */
export function AppWindow({
  parent,
  current,
  icon: CrumbIcon,
  status,
  children,
}: {
  parent: string;
  current: string;
  icon: Icon;
  status?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex size-full flex-col overflow-hidden rounded-tl-2xl bg-white text-surface shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)]">
      <div className="flex flex-none items-center gap-3 border-b border-surface/[0.07] px-4 py-5 sm:px-7 text-[clamp(16px,1.4vw,20px)] tracking-[-0.02em] whitespace-nowrap">
        <span className="text-surface/55">{parent}</span>
        <span className="text-surface/30">/</span>
        <span className="grid size-8 flex-none place-items-center rounded-lg bg-orange/15 text-orange">
          <CrumbIcon className="size-4" strokeWidth={1.75} />
        </span>
        <span>{current}</span>
        {status ? <span className="ml-auto hidden min-w-0 truncate pl-4 sm:block text-[13px] tracking-normal">{status}</span> : null}
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

/* ------------------------------------------------------------------ */
/* 1. Integrate Seamlessly: sources connect one by one                  */
/* ------------------------------------------------------------------ */

export function ConnectUI({ playing, reduced, data }: UIProps) {
  const { project, sources } = data.connect;
  const step = useLoop(sources.length + 5, 750, playing, reduced);

  return (
    <AppWindow parent="Projects" current={project} icon={ICONS[data.icon]}>
      <div className="flex items-center gap-3 px-4 sm:px-7 py-5">
        <span className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-surface/12 px-4 text-[15px] text-surface/40 sm:w-[min(320px,55%)] sm:flex-none">
          <Search className="size-4 flex-none" strokeWidth={1.75} />
          <span className="truncate">Search sources</span>
        </span>
        <span className="flex h-11 items-center gap-2 rounded-xl border border-surface/12 px-4 text-[15px] whitespace-nowrap">
          <Plus className="size-4" strokeWidth={1.75} />
          Add source
        </span>
      </div>

      <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] border-t border-surface/[0.07] text-[15px]">
        <span className="flex items-center gap-3 px-4 sm:gap-4 sm:px-7 py-4">
          <span className="size-5 flex-none rounded-md border border-surface/20" />
          Source
        </span>
        <span className="border-l border-surface/[0.07] px-4 sm:px-7 py-4">Status</span>

        {sources.map((row, i) => {
          const done = step >= i + 1;
          return (
            <div key={row.source} className="contents">
              <span className="flex min-w-0 items-center gap-4 border-t border-surface/[0.07] px-4 sm:px-7 py-4">
                <span className="w-5 flex-none text-center text-surface/40 tabular-nums">{i + 1}</span>
                <span className="min-w-0 truncate rounded-lg border border-surface/[0.08] bg-surface/[0.04] px-3 py-2 text-surface/80">
                  {row.source}
                </span>
              </span>
              <span className="flex items-center gap-2 border-t border-l border-surface/[0.07] px-4 sm:px-7 py-4 whitespace-nowrap">
                <Check
                  className={cn("size-4 flex-none text-[#16a34a] transition-all duration-500", done ? "scale-100 opacity-100" : "scale-50 opacity-0")}
                  strokeWidth={2.5}
                />
                <span className={done ? "text-surface" : "hero-shimmer"}>{done ? row.done : "Syncing…"}</span>
              </span>
            </div>
          );
        })}
      </div>
    </AppWindow>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Accelerate Validation: one large frame, AI drafts, team fixes    */
/* ------------------------------------------------------------------ */

const HANDLES = ["-top-[4px] -left-[4px]", "-top-[4px] -right-[4px]", "-bottom-[4px] -left-[4px]", "-bottom-[4px] -right-[4px]"];

/* Timeline: objects pop in (steps 1..n), the cursor fixes `correct` (5-8, snapping at 7), an expert verifies `verify` (9+). */
const FIX_AT = 7;
const VERIFY_AT = 9;

export function LabelUI({ playing, reduced, data }: UIProps) {
  const { frame, cropX, objects, correct, verify, current } = data.label;
  const step = useLoop(14, 700, playing, reduced);
  const cropW = frame.w - cropX;
  const cx = (x: number) => pct(x - cropX, cropW);
  const boxOf = (o: (typeof objects)[number]) => (o.fixed && step >= FIX_AT ? o.fixed : o.box);
  const target = objects.find((o) => o.id === correct) ?? objects[0];
  const expert = objects.find((o) => o.id === verify) ?? objects[objects.length - 1];
  const [tx, ty, tw, th] = boxOf(target);

  const status =
    step >= VERIFY_AT ? (
      <span className="flex items-center justify-end gap-1.5 text-[#15803d]">
        <BadgeCheck className="size-4 flex-none" strokeWidth={1.75} />
        Expert verified {expert.label}
      </span>
    ) : step >= 5 ? (
      <span className="flex items-center justify-end gap-1.5">
        <Check className="size-4 flex-none" strokeWidth={2} />
        Correcting {target.label}
      </span>
    ) : (
      <span className="flex items-center justify-end gap-1.5">
        <Sparkles className="size-4 flex-none" strokeWidth={1.75} />
        <span className="hero-shimmer">AI pre-labeling</span>
      </span>
    );

  return (
    <AppWindow parent="Jobs" current={current} icon={ICONS[data.icon]} status={status}>
      {/* Cropped frame: inset on the left and top, flush to the window's right edge, running off the bottom. */}
      <div className="absolute top-6 right-0 left-7">
        <div className="relative overflow-hidden rounded-l-xl" style={{ aspectRatio: `${cropW} / ${frame.h}` }}>
          <Image
            src={frame.src}
            width={frame.w}
            height={frame.h}
            alt=""
            unoptimized
            loading="eager"
            className="absolute top-0 h-full max-w-none"
            style={{ left: `${(-cropX / cropW) * 100}%`, width: `${(frame.w / cropW) * 100}%` }}
          />

          {objects.map((o, k) => {
            const [x, y, w, h] = boxOf(o);
            const verified = o.id === verify && step >= VERIFY_AT;
            const draft = !verified && !(o.id === correct && step >= FIX_AT);
            const selected = o.id === correct && step >= 5 && step <= 8;
            return (
              <div
                key={o.id}
                className={cn(
                  "absolute border-2 border-orange transition-all duration-500",
                  draft ? "border-dashed bg-orange/[0.08]" : "bg-orange/[0.18]",
                  step >= k + 1 ? "scale-100 opacity-100" : "scale-110 opacity-0",
                )}
                style={{ left: cx(x), top: pct(y, frame.h), width: pct(w, cropW), height: pct(h, frame.h) }}
              >
                <span
                  className={cn(
                    "absolute -top-0.5 flex -translate-y-full items-center gap-1 rounded-t-[5px] px-1.5 py-0.5 text-[12px] leading-4 font-semibold whitespace-nowrap text-[#0b0b0b] transition-colors duration-500",
                    // Boxes near the right edge hang their tag leftward so it stays inside the frame.
                    x > cropX + cropW * 0.7 ? "right-[-2px]" : "left-[-2px]",
                    draft ? "bg-orange/70" : "bg-orange",
                  )}
                >
                  {verified ? <Check className="size-3" strokeWidth={3} /> : null}
                  {o.label} <span className="font-medium opacity-60">#{k + 1}</span>
                </span>
                {selected
                  ? HANDLES.map((pos) => <span key={pos} className={cn("absolute size-[8px] border-2 border-orange bg-white", pos)} />)
                  : null}
              </div>
            );
          })}

          <DemoCursor
            visible={step >= 5 && step <= 8}
            ai={false}
            clicks={step >= FIX_AT ? 1 : 0}
            className="hero-cursor-glide"
            style={{ left: cx(step >= 5 ? tx + tw : cropX + cropW / 2), top: pct(step >= 5 ? ty + th : frame.h / 2, frame.h) }}
          />
        </div>
      </div>
    </AppWindow>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Ship with Confidence: mean quality and one honeypot, nothing else */
/* ------------------------------------------------------------------ */

export function ReviewUI({ playing, reduced, data }: UIProps) {
  const { honeypot, crop, boxes } = data.review;
  const [cx0, cy0, cw, ch] = crop;
  // Only the ground-truth boxes animate; the quality score is simply shown.
  const step = useLoop(boxes.length + 3, 800, playing, reduced);

  return (
    <AppWindow parent="Tasks" current="Quality control" icon={ClipboardCheck}>
      {/* Wider than the window, so both modules run off its right edge. */}
      <div className="flex w-[112%] flex-col gap-5 py-6 pl-7">
        <div className="rounded-2xl border border-surface/10 p-6">
          <p className="flex items-center gap-2 text-[16px] text-surface/70">
            Mean annotation quality
            <CircleHelp className="size-4 text-surface/35" strokeWidth={1.75} />
          </p>
          <p className="mt-3 text-[clamp(40px,3.6vw,56px)] leading-none tracking-[-0.04em] tabular-nums">98.4%</p>
          {/* The card runs off the window; the bar stays short enough that the 95% target remains visible. */}
          <span className="relative mt-5 block h-1.5 max-w-[min(480px,70%)] rounded-full bg-surface/[0.07]">
            <span className="block h-full w-[98.4%] rounded-full bg-orange" />
            <span className="absolute -top-1.5 left-[95%] h-[18px] w-px bg-surface/60" />
          </span>
          <p className="mt-2 max-w-[min(480px,70%)] text-right text-[13px] text-surface/45">Target 95%</p>
        </div>

        <div className="rounded-2xl border border-surface/10 p-6">
          <p className="flex items-center gap-2 text-[18px] font-medium">
            Honeypots
            <Pencil className="size-4 text-[#1677ff]" strokeWidth={1.75} />
          </p>
          {/* Narrower than the card (which runs off the window) so the whole crop stays visible. */}
          <div className="relative mt-5 max-w-[min(660px,88%)] overflow-hidden rounded-lg" style={{ aspectRatio: `${cw} / ${ch}` }}>
            <Image
              src={honeypot.src}
              width={honeypot.w}
              height={honeypot.h}
              alt=""
              unoptimized
              loading="eager"
              className="absolute max-w-none"
              style={{ left: `${(-cx0 / cw) * 100}%`, top: `${(-cy0 / ch) * 100}%`, width: `${(honeypot.w / cw) * 100}%` }}
            />
            {boxes.map(([x, y, w, h], i) => (
              <span
                key={`${x}-${y}`}
                className={cn("absolute rounded-[2px] border-[1.5px] border-orange transition-opacity duration-500", step >= 1 + i ? "opacity-100" : "opacity-0")}
                style={{ left: pct(x - cx0, cw), top: pct(y - cy0, ch), width: pct(w, cw), height: pct(h, ch) }}
              />
            ))}
          </div>
        </div>
      </div>
    </AppWindow>
  );
}
