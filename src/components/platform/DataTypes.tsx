"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { ModalityId } from "@/components/workspace/scenarios";
import { CattleScene } from "./CattleScene";
import { ClinicAudioScene } from "./ClinicAudioScene";
import { ConveyorScene } from "./ConveyorScene";
import { WarehouseScene } from "./WarehouseScene";

/* Data types (Pallet Atlas split): rows scroll on the left while a workspace window on the right follows the row in
   the middle of the screen. No pinning: the hero above already pins. Phones stack each row over its own window. */

const ROWS: readonly { id: ModalityId; title: string; body: string }[] = [
  {
    id: "images",
    title: "Images",
    body: "One click masks an object. One more labels every match in the frame.",
  },
  {
    id: "video",
    title: "Video",
    body: "Label a few frames. CVAT carries every label through the entire clip.",
  },
  {
    id: "pointcloud",
    title: "3D point clouds",
    body: "Every cuboid sits beside its camera view, so you always know what you're labeling.",
  },
  {
    id: "audio",
    title: "Audio",
    body: "Speakers, speech and noise split on the waveform, with the transcript alongside.",
  },
];

/* One scene per row: a real use case for each data type. */
const SCENES = {
  images: CattleScene,
  video: ConveyorScene,
  pointcloud: WarehouseScene,
  audio: ClinicAudioScene,
} as const;

function Window({
  id,
  active,
  reduced,
}: {
  id: ModalityId;
  active: boolean;
  reduced: boolean;
}) {
  const Scene = SCENES[id];
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-surface/10 bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)]">
      <Scene key={id} active={active} reduced={reduced} />
    </div>
  );
}

/** Phone: each row carries its own window, which only runs while on screen. */
function PhoneWindow({ id, reduced }: { id: ModalityId; reduced: boolean }) {
  const [ref, inView] = useInView<HTMLDivElement>({
    threshold: 0.4,
    once: false,
  });
  return (
    <div ref={ref} className="mt-6 md:hidden">
      <Window id={id} active={inView} reduced={reduced} />
    </div>
  );
}

export function DataTypes() {
  const reduced = useReducedMotion();
  const rows = useRef<(HTMLElement | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const [stageRef, stageInView] = useInView<HTMLDivElement>({
    threshold: 0.15,
    once: false,
  });

  /* The current row is the last one whose top has passed the middle of the screen. */
  useEffect(() => {
    const onScroll = () => {
      let cur = 0;
      rows.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5)
          cur = i;
      });
      setCurrent(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      aria-labelledby="data-types-title"
      className="bg-white px-gutter pt-[clamp(96px,10vw,160px)] text-surface"
    >
      <div className="grid gap-x-[clamp(32px,6vw,120px)] md:grid-cols-2">
        <div>
          <h2
            id="data-types-title"
            className="max-w-[18ch] text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em]"
          >
            Ship higher-quality datasets, faster
          </h2>
          <p className="mt-6 max-w-[420px] text-[16px] leading-[1.3] tracking-[-0.02em] text-surface/65">
            Hand tools, AI models and annotators, in one seamless flow.
          </p>

          <div className="mt-[clamp(48px,6vw,96px)] md:pb-[20svh]">
            {ROWS.map((r, i) => (
              <article
                key={r.id}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                className="border-t border-surface/10 py-8 md:flex md:min-h-[42svh] md:flex-col md:justify-center md:py-10"
              >
                <h3
                  className={cn(
                    "text-[clamp(22px,1.8vw,26px)] leading-[1.15] tracking-[-0.04em] transition-colors duration-300",
                    current === i ? "md:text-surface" : "md:text-surface/35",
                  )}
                >
                  {r.title}
                </h3>
                <p
                  className={cn(
                    "mt-3 max-w-[420px] text-[16px] leading-[1.35] tracking-[-0.02em] transition-colors duration-300",
                    current === i
                      ? "text-surface/65"
                      : "text-surface/65 md:text-surface/30",
                  )}
                >
                  {r.body}
                </p>
                <PhoneWindow id={r.id} reduced={reduced} />
              </article>
            ))}
          </div>
        </div>

        <div className="hidden md:block">
          <div
            ref={stageRef}
            className="sticky top-[120px] mx-auto w-full max-w-[min(100%,calc(100svh-180px))]"
          >
            <Window
              id={ROWS[current].id}
              active={stageInView}
              reduced={reduced}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
