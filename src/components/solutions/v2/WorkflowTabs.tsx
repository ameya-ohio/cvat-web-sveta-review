"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import { ConnectUI, LabelUI, ReviewUI, type Mockups } from "./workflow-ui";

/* Keys instead of components so a server page can pass steps in as plain data. */
const UIS = { connect: ConnectUI, label: LabelUI, review: ReviewUI } as const;

export type WorkflowTab = {
  label: string;
  title: string;
  description: string;
  ui: keyof typeof UIS;
};

type Props = { heading: string; tabs: readonly WorkflowTab[]; cta: { label: string; href: string }; mockups: Mockups };

/* Scroll budget per step, in viewport heights, while the panel is pinned. */
const SLOT_VH = 0.8;

const PANEL = "grid overflow-hidden rounded-2xl bg-[#ebebe8]";

/**
 * How it works, driven by scroll: on desktop the heading and panel pin, and each slot of scrolling crossfades to the
 * next step (copy and live CVAT window together). Phones and reduced motion get the steps stacked as plain panels.
 */
export function WorkflowTabs(props: Props) {
  const reduced = useReducedMotion();
  const id = useId();

  return (
    <section aria-labelledby={`${id}-title`} className="bg-white text-surface">
      {reduced ? null : <Pinned {...props} titleId={`${id}-title`} />}
      <Stacked {...props} titleId={`${id}-title`} className={reduced ? "" : "lg:hidden"} hideTitle={!reduced} />
    </section>
  );
}

function Heading({ id, children }: { id?: string; children: string }) {
  return (
    <h2 id={id} className="text-center text-[clamp(28px,2.5vw,36px)] leading-[1.15] font-normal tracking-[-0.03em] text-balance">
      {children}
    </h2>
  );
}

function Copy({ tab, cta }: { tab: WorkflowTab; cta: Props["cta"] }) {
  return (
    <>
      <p className="text-[13px] tracking-[-0.01em] text-surface/50">{tab.label}</p>
      <h3 className="mt-3 max-w-[22ch] text-[clamp(24px,2.1vw,30px)] leading-[1.2] font-normal tracking-[-0.025em] text-balance">{tab.title}</h3>
      <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.6] text-surface/80">{tab.description}</p>
      <a href={cta.href} className="group mt-8 inline-flex w-fit items-center gap-2 text-[15px] font-medium">
        {cta.label}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
      </a>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop: pinned panel, steps advance with scroll                    */
/* ------------------------------------------------------------------ */

function Pinned({ heading, tabs, cta, mockups, titleId }: Props & { titleId: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const n = tabs.length;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setOnScreen(box.top < vh && box.bottom > 0);
      const index = Math.min(n - 1, Math.max(0, Math.floor(-box.top / (SLOT_VH * vh))));
      setActive(index);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [n]);

  return (
    <>
      <div ref={track} className="relative hidden lg:block" style={{ height: `${100 + n * SLOT_VH * 100}vh` }}>
        <div className="sticky top-0 flex h-svh min-h-[720px] flex-col justify-center px-gutter pt-[84px] pb-8">
          <Heading id={titleId}>{heading}</Heading>

          <div className={cn(PANEL, "relative mt-[clamp(28px,3.5vw,48px)] h-[min(740px,calc(100svh-230px))] grid-cols-[minmax(0,44fr)_minmax(0,56fr)]")}>
            <div className="relative">
              {tabs.map((tab, i) => (
                <div
                  key={tab.label}
                  aria-hidden={i !== active}
                  className={cn(
                    "absolute inset-0 flex flex-col justify-center px-[clamp(24px,3.4vw,48px)] transition-[opacity,transform] duration-500 ease-out",
                    i === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
                  )}
                >
                  <Copy tab={tab} cta={cta} />
                </div>
              ))}
            </div>

            <div className="relative">
              {tabs.map((tab, i) => {
                const UI = UIS[tab.ui];
                const on = i === active;
                return (
                  <div
                    key={tab.label}
                    aria-hidden={!on}
                    className={cn(
                      "absolute top-[11%] right-0 bottom-0 left-[3%] transition-opacity duration-500 ease-out",
                      on ? "opacity-100" : "opacity-0",
                    )}
                  >
                    {/* Remounts on activation so each step's animation starts from the beginning. */}
                    <UI key={on ? "on" : "off"} playing={on && onScreen} reduced={false} data={mockups} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      {/* Matches the page's 72-120px section rhythm (the pinned panel already leaves 32px below itself). */}
      <div aria-hidden className="hidden h-[clamp(40px,calc(8vw-32px),88px)] lg:block" />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Phones and reduced motion: the steps stacked as plain panels         */
/* ------------------------------------------------------------------ */

function Stacked({
  heading,
  tabs,
  cta,
  mockups,
  titleId,
  className,
  hideTitle,
}: Props & { titleId: string; className: string; hideTitle: boolean }) {
  return (
    <div className={cn("px-gutter py-[clamp(72px,8vw,120px)]", className)}>
      <Heading id={hideTitle ? undefined : titleId}>{heading}</Heading>
      <div className="mt-[clamp(28px,3.5vw,48px)] flex flex-col gap-4">
        {tabs.map((tab) => (
          <StackedStep key={tab.label} tab={tab} cta={cta} mockups={mockups} />
        ))}
      </div>
    </div>
  );
}

function StackedStep({ tab, cta, mockups }: { tab: WorkflowTab; cta: Props["cta"]; mockups: Mockups }) {
  const reduced = useReducedMotion();
  const [ref, visible] = useInView<HTMLDivElement>({ once: false, threshold: 0.25 });
  const UI = UIS[tab.ui];
  return (
    <div ref={ref} className={cn(PANEL, "lg:min-h-[clamp(640px,50vw,740px)] lg:grid-cols-[minmax(0,44fr)_minmax(0,56fr)]")}>
      <div className="flex flex-col justify-center px-[clamp(24px,3.4vw,48px)] py-10">
        <Copy tab={tab} cta={cta} />
      </div>
      <div className="relative h-[520px] lg:h-auto">
        <div className="absolute top-[8%] right-0 bottom-0 left-[6%] lg:top-[11%] lg:left-[3%]">
          <UI playing={visible} reduced={reduced} data={mockups} />
        </div>
      </div>
    </div>
  );
}
