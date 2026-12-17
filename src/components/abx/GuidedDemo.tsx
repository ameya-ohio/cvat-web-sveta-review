"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { PillButton } from "@/components/PillButton";
import { CVAT_FONT } from "@/components/platform/cvat-ui";
import { CvatHeader, FRAME_H, FRAME_W } from "./demo/screens";
import { EndScreen, beatsFor } from "./demo/beats";
import { SCENARIOS } from "./scenarios";
import type { AbxDemo } from "./types";
import "./abx.css";

/* Guided click-through of CVAT on the prospect's kind of data. The product is drawn on a fixed 1200 x 720 frame and
   scaled to fit; each beat names one element (data-target) that carries a pulsing hotspot, and clicking it moves on.
   The caption under the frame repeats the tip and offers back/next, so the demo also works by keyboard and on phones. */

const OFFSET = 18;

/* Vertical scenarios are shared across prospects: "{org}" (a lowercase slug, for org, storage and user names) and
   "{Company}" (the display name, in tips) are filled in here. Scenarios without placeholders come back unchanged. */
function personalize<T>(sc: T, data: AbxDemo): T {
  const org = data.slug.split("-")[0] || "team";
  const fill = (v: unknown): unknown =>
    typeof v === "string"
      ? v.replaceAll("{org}", org).replaceAll("{Company}", data.company)
      : Array.isArray(v)
        ? v.map(fill)
        : v && typeof v === "object"
          ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)]))
          : v;
  return fill(sc) as T;
}

/** `picker`, when given, sits under the title (the /try page puts its data-type chips there). */
export function GuidedDemo({ data, picker }: { data: AbxDemo; picker?: React.ReactNode }) {
  const { demo, rep } = data;
  const sc = useMemo(() => personalize(SCENARIOS[demo.scenario], data), [demo.scenario, data]);
  const BEATS = useMemo(() => beatsFor(sc), [sc]);
  const STEPS = sc.steps;
  const outer = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const hotspot = useRef<HTMLButtonElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const pills = useRef<HTMLOListElement>(null);
  const touched = useRef(false);
  const [scale, setScale] = useState(1);
  const [beat, setBeat] = useState(0);
  const done = beat >= BEATS.length;
  const current = BEATS[beat] as (typeof BEATS)[number] | undefined;
  const step = done ? STEPS.length : current!.step;

  // Fit the frame to the container width.
  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / FRAME_W)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Place the hotspot and tip on the beat's target. Positions are written straight to the DOM, measured after layout.
  const place = useCallback(() => {
    const o = outer.current, f = frame.current, h = hotspot.current, t = tip.current;
    if (!o || !f || !h || !t || !current) return;
    const el = f.querySelector<Element>(`[data-target="${current.target}"]`);
    if (!el) return;
    const r = el.getBoundingClientRect(), ro = o.getBoundingClientRect();
    const x = r.left - ro.left + r.width / 2, y = r.top - ro.top + r.height / 2;
    h.style.left = `${x}px`;
    h.style.top = `${y}px`;
    const side = current.side ?? "bottom";
    const tx = side === "left" ? x - OFFSET : side === "right" ? x + OFFSET : x;
    const ty = side === "top" ? y - OFFSET : side === "bottom" ? y + OFFSET : y;
    t.style.left = `${tx}px`;
    t.style.top = `${ty}px`;
    t.style.transform = { top: "translate(-50%, -100%)", bottom: "translate(-50%, 0)", left: "translate(-100%, -50%)", right: "translate(0, -50%)" }[side];
  }, [current]);

  useLayoutEffect(() => {
    place();
    // Screens fade elements in; re-place once they have settled.
    const id = window.setTimeout(place, 450);
    return () => window.clearTimeout(id);
  }, [place, scale]);

  // Keep the active step pill in view on narrow screens (only after the viewer has interacted).
  useEffect(() => {
    if (!touched.current) return;
    const el = pills.current?.querySelector<HTMLElement>('[aria-current="step"]');
    const list = pills.current;
    if (el && list) list.scrollTo({ left: el.offsetLeft - (list.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
  }, [step]);

  const next = () => {
    touched.current = true;
    setBeat((b) => Math.min(BEATS.length, b + 1));
  };
  const back = () => {
    touched.current = true;
    setBeat((b) => Math.max(0, b - 1));
  };
  const goStep = (s: number) => {
    touched.current = true;
    setBeat(BEATS.findIndex((b) => b.step === s));
  };

  return (
    <section id="demo" aria-labelledby="demo-title" className="bg-white px-gutter py-[clamp(72px,8.6vw,124px)] text-surface">
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-[640px] text-center">
          <h2 id="demo-title" className="text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em] text-balance">
            {demo.title}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.4] text-surface/60">{demo.description}</p>
        </div>
        {picker}

        <ol ref={pills} className="-mx-gutter mt-10 flex gap-2 overflow-x-auto px-gutter [scrollbar-width:none] md:mx-0 md:justify-center md:px-0">
          {STEPS.map((s, i) => (
            <li key={s} className="flex-none">
              <button
                type="button"
                onClick={() => goStep(i)}
                aria-current={i === step ? "step" : undefined}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-medium tracking-[-0.02em] whitespace-nowrap transition-colors",
                  i === step ? "border-surface bg-surface text-white" : i < step ? "border-surface/15 bg-white text-surface" : "border-surface/10 bg-white text-surface/45 hover:text-surface",
                )}
              >
                <span className={cn("tabular-nums", i === step ? "text-white/60" : "text-surface/35")}>{i + 1}</span>
                {s}
              </button>
            </li>
          ))}
        </ol>

        <div ref={outer} className="relative mt-6">
          <div className="relative overflow-hidden rounded-xl border border-surface/10 bg-[#f5f5f5] shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)]" style={{ height: FRAME_H * scale }}>
            <div ref={frame} className="absolute top-0 left-0 origin-top-left" style={{ width: FRAME_W, height: FRAME_H, transform: `scale(${scale})`, ...CVAT_FONT }} aria-hidden>
              <CvatHeader sc={sc} />
              <div key={beat} className="contents">
                {done ? <EndScreen sc={sc} /> : current!.screen()}
              </div>
            </div>
          </div>

          {!done ? (
            <>
              <button
                ref={hotspot}
                type="button"
                onClick={next}
                aria-label={`Next: ${current!.tip}`}
                className="abx-hotspot absolute z-10 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange/40"
              >
                <span className="absolute inset-[5px] z-10 rounded-full bg-white" />
              </button>
              <div ref={tip} className="abx-tip pointer-events-none absolute z-10 w-max max-w-[260px] rounded-lg bg-surface px-3.5 py-2.5 text-[13px] leading-[1.35] text-white shadow-[0_12px_32px_rgba(0,0,0,0.25)] max-md:hidden">
                {current!.tip}
              </div>
            </>
          ) : (
            <div className="absolute inset-0 grid place-items-center rounded-xl bg-black/35 p-4">
              <div className="w-full max-w-[420px] rounded-2xl bg-white p-6 text-center shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5)] sm:p-8">
                <p className="text-[clamp(20px,2vw,26px)] leading-[1.15] tracking-[-0.04em] text-balance">{sc.end}</p>
                <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                  <PillButton href={rep.bookingUrl} variant="dark">
                    Book time with {rep.name.split(" ")[0]}
                  </PillButton>
                  <button type="button" onClick={() => setBeat(0)} className="inline-flex items-center gap-2 rounded-full border border-surface/20 px-5 py-2.5 text-[15px] font-medium text-surface hover:border-surface/40">
                    <RotateCcw className="size-4" strokeWidth={2} /> Replay
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="min-w-0 text-[14px] leading-[1.4] text-surface/65" aria-live="polite">
            {done ? "That's the loop. Replay any step above." : current!.tip}
          </p>
          <div className="flex flex-none gap-2">
            <button type="button" onClick={back} disabled={beat === 0} aria-label="Back" className="grid size-9 place-items-center rounded-full border border-surface/15 text-surface disabled:opacity-30">
              <ArrowLeft className="size-4" strokeWidth={2} />
            </button>
            <button type="button" onClick={next} disabled={done} aria-label="Next" className="grid size-9 place-items-center rounded-full bg-surface text-white disabled:opacity-30">
              <ArrowRight className="size-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
