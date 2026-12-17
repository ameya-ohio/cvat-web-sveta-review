"use client";

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/* Atlas split for a short sequence of steps: rows scroll on the left, and a square window on the right follows the row
   in the middle of the screen. No pinning. Phones stack each row over its own window, which runs only while on
   screen. Each step brings its own scene. */

export type SceneProps = { active: boolean; reduced: boolean };
export type Step = { id: string; title: string; body: ReactNode; Scene: ComponentType<SceneProps> };

function Window({ Scene, active, reduced, aspect = "aspect-square" }: { Scene: ComponentType<SceneProps>; aspect?: string } & SceneProps) {
  return (
    <div className={`relative ${aspect} w-full overflow-hidden rounded-2xl border border-surface/10 bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)]`}>
      <Scene active={active} reduced={reduced} />
    </div>
  );
}

function PhoneWindow({ Scene, reduced, aspect }: { Scene: ComponentType<SceneProps>; reduced: boolean; aspect?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4, once: false });
  return (
    <div ref={ref} className="mt-6 md:hidden">
      <Window Scene={Scene} active={inView} reduced={reduced} aspect={aspect} />
    </div>
  );
}

/** `aspect` sets the window's shape (a Tailwind aspect class); square by default. */
export function StepsSplit({ id, title, description, steps, aspect }: { id: string; title: string; description?: string; steps: readonly Step[]; aspect?: string }) {
  const reduced = useReducedMotion();
  const rows = useRef<(HTMLElement | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const [stageRef, stageInView] = useInView<HTMLDivElement>({ threshold: 0.15, once: false });

  useEffect(() => {
    const onScroll = () => {
      let cur = 0;
      rows.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) cur = i;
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

  const Current = steps[current];

  return (
    <section aria-labelledby={id} className="bg-white px-gutter pt-[clamp(96px,10vw,160px)] text-surface">
      <div className="grid gap-x-[clamp(32px,6vw,120px)] md:grid-cols-2">
        <div>
          <h2 id={id} className="max-w-[18ch] text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em]">
            {title}
          </h2>
          {description && <p className="mt-6 max-w-[440px] text-[16px] leading-[1.3] tracking-[-0.02em] text-surface/65">{description}</p>}

          <div className="mt-[clamp(48px,6vw,96px)] md:pb-[20svh]">
            {steps.map((r, i) => (
              <article
                key={r.id}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                className="border-t border-surface/10 py-8 md:flex md:min-h-[42svh] md:flex-col md:justify-center md:py-10"
              >
                <h3 className={cn("text-[clamp(22px,1.8vw,26px)] leading-[1.15] tracking-[-0.04em] transition-colors duration-300", current === i ? "md:text-surface" : "md:text-surface/35")}>
                  {r.title}
                </h3>
                <div className={cn("mt-3 max-w-[420px] text-[16px] leading-[1.35] tracking-[-0.02em] text-surface/65 transition-colors duration-300", current !== i && "md:text-surface/30")}>
                  {r.body}
                </div>
                <PhoneWindow Scene={r.Scene} reduced={reduced} aspect={aspect} />
              </article>
            ))}
          </div>
        </div>

        <div className="hidden md:block">
          <div ref={stageRef} className={cn("sticky top-[120px] mx-auto w-full", !aspect && "max-w-[min(100%,calc(100svh-180px))]")}>
            <Window key={Current.id} Scene={Current.Scene} active={stageInView} reduced={reduced} aspect={aspect} />
          </div>
        </div>
      </div>
    </section>
  );
}
