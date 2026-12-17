"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { AudioScene } from "./audio-scene";
import { ImageScene } from "./image-scene";
import { PointCloudScene } from "./point-cloud-scene";
import { SCENARIOS, SCENARIO_BY_ID, type ModalityId, type Scenario } from "./scenarios";
import { useTimeline } from "./timeline";
import { VideoScene } from "./video-scene";

/** Beat of stillness on the finished frame before the next modality takes over. */
const HOLD_MS = 1400;

/**
 * Hero centerpiece: just the scripted annotation canvas — no side panes — with a
 * small glass selector. Each modality plays its script once, then auto-advances.
 */
export function Workspace() {
  const [modality, setModality] = useState<ModalityId>("images");
  const reduced = useReducedMotion();
  const [revealRef, revealed] = useInView<HTMLDivElement>({ threshold: 0.1 });
  const [activeRef, inView] = useInView<HTMLElement>({ threshold: 0.15, once: false });
  const scenario = SCENARIO_BY_ID[modality];

  const advance = () => {
    const i = SCENARIOS.findIndex((s) => s.id === modality);
    setModality(SCENARIOS[(i + 1) % SCENARIOS.length].id);
  };

  return (
    <figure ref={activeRef} className="relative z-10 mx-auto w-full max-w-[1280px] px-gutter py-[clamp(36px,7vh,88px)]">
      <div
        ref={revealRef}
        data-revealed={revealed || reduced}
        className="hero-ws-window relative aspect-square overflow-hidden ws-light rounded-2xl border border-surface/10 bg-white shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:aspect-[4/3] md:aspect-[16/10]"
      >
        <span aria-hidden="true" className="hero-ws-shine" />
        <ScenarioBody key={modality} scenario={scenario} active={inView} reduced={reduced} onDone={advance} />
        <Selector
          value={modality}
          onChange={setModality}
          active={inView && !reduced}
          duration={scenario.duration + HOLD_MS}
          className="absolute bottom-5 left-1/2 max-w-[calc(100%-24px)] -translate-x-1/2 max-md:hidden"
        />
      </div>
      {/* phones: the selector sits under the window so it never covers the scene */}
      <Selector
        value={modality}
        onChange={setModality}
        active={inView && !reduced}
        duration={scenario.duration + HOLD_MS}
        className="mx-auto mt-4 w-fit max-w-full md:hidden"
      />
      <figcaption className="sr-only">Animated product demonstration.</figcaption>
    </figure>
  );
}

function ScenarioBody({
  scenario,
  active,
  reduced,
  onDone,
}: {
  scenario: Scenario;
  active: boolean;
  reduced: boolean;
  onDone: () => void;
}) {
  const { state, pass, finished } = useTimeline(scenario.events, scenario.duration, { active, reduced, loops: 1 });
  const frameRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!finished || reduced) return;
    const t = window.setTimeout(onDone, HOLD_MS);
    return () => window.clearTimeout(t);
  }, [finished, reduced, onDone]);

  return (
    <div aria-hidden="true" key={pass} className="hero-swap absolute inset-0">
      {scenario.id === "images" && <ImageScene state={state} />}
      {scenario.id === "video" && <VideoScene state={state} active={active} reduced={reduced} frameRef={frameRef} />}
      {scenario.id === "pointcloud" && <PointCloudScene state={state} active={active} reduced={reduced} />}
      {scenario.id === "audio" && <AudioScene state={state} active={active} />}
    </div>
  );
}

function Selector({
  value,
  onChange,
  active,
  duration,
  className,
}: {
  value: ModalityId;
  onChange: (id: ModalityId) => void;
  active: boolean;
  duration: number;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label="Annotation modality"
      className={`z-40 flex gap-0.5 overflow-x-auto rounded-full border border-surface/10 bg-white/75 p-1 shadow-[0_6px_20px_-8px_rgba(26,26,26,0.25)] backdrop-blur-xl [scrollbar-width:none] ${className ?? ""}`}
    >
      {SCENARIOS.map((s) => {
        const on = s.id === value;
        return (
          <button
            key={s.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(s.id)}
            className={`relative overflow-hidden rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:px-3.5 duration-200 focus-visible:ring-2 focus-visible:ring-orange/60 focus-visible:outline-none ${
              on ? "bg-surface/10 text-surface" : "text-surface/55 hover:text-surface"
            }`}
          >
            {s.label}
            {on && (
              <span
                aria-hidden
                className="ws-progress absolute inset-x-3 bottom-0.5 h-px origin-left bg-orange"
                style={{ animationDuration: `${duration}ms`, animationPlayState: active ? "running" : "paused" }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
