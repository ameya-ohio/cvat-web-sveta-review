"use client";

import { useEffect, useRef, useState } from "react";
import { Box, ClipboardCheck, MousePointerClick, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { CorridorStage } from "./CorridorStage";
import { DeckStage } from "./DeckStage";
import { useIsPhone } from "./demo-ui";
import { KneeStage } from "./KneeStage";
import { LidarStage } from "./LidarStage";

/* Interactive hero demo: four moments in one CVAT-style window, in story order.
   1. One-click labeling: one click segments a crew member on a deck camera; the mask tracks them into a snap-back zone.
   2. Object tracking: a drone patrol where tree lines, conductors and clearance flags follow the corridor.
   3. Pre-labeling: a model labels a LiDAR sweep and sets attributes; the human confirms the one it was unsure of.
   4. Review: consensus across annotators, then an issue raised and resolved.
   Desktop: the window pins while the page scrolls, one scroll segment per moment. Phones autoplay in order.
   Reduced motion shows the finished review. */

const TABS = [
  { label: "One-click labeling", job: "Deck cam 3", icon: MousePointerClick },
  { label: "Object tracking", job: "Line 42 patrol", icon: Zap },
  { label: "Pre-labeling", job: "Downtown drive", icon: Box },
  { label: "Review", job: "Knee X-ray", icon: ClipboardCheck },
] as const;

export function AnnotationDemo() {
  const reduced = useReducedMotion();
  const phone = useIsPhone();
  const auto = phone && !reduced;
  const scrolled = !phone && !reduced; // scroll drives the moments on desktop
  const track = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState(0);
  const [run, setRun] = useState(0); // remounts a stage so it starts fresh
  const tab = reduced ? TABS.length - 1 : picked;
  const Icon = TABS[tab].icon;

  const show = (i: number) => {
    setPicked(i);
    setRun((r) => r + 1);
  };

  /* Desktop: the moment follows the scroll position inside the pinned track. */
  useEffect(() => {
    if (!scrolled) return;
    let current = -1;
    const onScroll = () => {
      const el = track.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(0.999, Math.max(0, -r.top / span)) : 0;
      const i = Math.floor(p * TABS.length);
      if (i !== current) {
        current = i;
        setPicked(i);
        setRun((n) => n + 1);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrolled]);

  /* Tabs and "Next" buttons: scroll to the moment's segment on desktop, switch directly elsewhere. */
  const open = (i: number) => {
    const el = track.current;
    if (scrolled && el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const span = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + (span * (i + 0.05)) / TABS.length, behavior: "smooth" });
    } else show(i);
  };

  const demo = (
    <div className="mx-auto flex w-full max-w-[min(1040px,calc((100svh-200px)*16/9))] flex-col items-center gap-4">
      <div className="w-full overflow-hidden rounded-2xl bg-white text-surface shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-3 border-b border-surface/[0.07] px-4 py-3 text-[clamp(14px,1.2vw,17px)] tracking-[-0.02em] whitespace-nowrap sm:px-6">
          <span className="text-surface/55">Jobs</span>
          <span className="text-surface/30">/</span>
          <span className="grid size-7 flex-none place-items-center rounded-lg bg-orange/15 text-orange">
            <Icon className="size-3.5" strokeWidth={1.75} />
          </span>
          <span className="min-w-0 truncate">{TABS[tab].job}</span>
        </div>

        {tab === 0 ? (
          <DeckStage key={run} auto={auto} onNext={() => open(1)} />
        ) : tab === 1 ? (
          <CorridorStage key={run} auto={auto} onNext={() => open(2)} />
        ) : tab === 2 ? (
          <LidarStage key={run} auto={auto} onNext={() => open(3)} />
        ) : (
          <KneeStage key={run} auto={auto} reduced={reduced} onReplay={() => open(0)} />
        )}
      </div>

      {/* Moment tabs, nested under the window like the homepage's modality selector */}
      <div
        role="group"
        aria-label="Annotation moments"
        className="flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-surface/10 bg-white/75 p-1 shadow-[0_6px_20px_-8px_rgba(26,26,26,0.25)] backdrop-blur-xl [scrollbar-width:none]"
      >
        {TABS.map((t, i) => (
          <button
            key={t.label}
            type="button"
            aria-pressed={tab === i}
            onClick={() => open(i)}
            disabled={auto || reduced}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-orange/60 focus-visible:outline-none sm:px-3.5",
              tab === i ? "bg-surface/10 text-surface" : "text-surface/55 hover:text-surface",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );

  if (!scrolled) return demo;
  return (
    <div ref={track} style={{ height: `${TABS.length * 85}svh` }}>
      <div className="sticky top-[84px] pt-4">{demo}</div>
    </div>
  );
}
