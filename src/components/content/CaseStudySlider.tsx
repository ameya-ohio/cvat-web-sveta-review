"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CaseStudyCard, type CaseStudyProps } from "@/components/solutions/v2/CaseStudy";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/*
 * The featured stories: the solutions pages' customer-story card, one per
 * slide. Scroll-snap carries the slides (swipe and trackpad work natively);
 * arrows and dots step through them, and it advances on its own every few
 * seconds unless the reader is hovering, focused inside, or prefers reduced
 * motion.
 */

const INTERVAL = 7000;

export function CaseStudySlider({ slides }: { slides: CaseStudyProps[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const go = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const next = (i + slides.length) % slides.length;
      el.scrollTo({ left: next * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
    },
    [slides.length, reduced],
  );

  // The visible slide follows the scroll position (arrows, dots, swipes alike).
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (paused || reduced || slides.length < 2) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [index, paused, reduced, go, slides.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured customer stories"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative"
    >
      <div ref={track} className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {slides.map((s, i) => (
          <div
            key={s.company}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${s.company}`}
            aria-hidden={i !== index || undefined}
            className="w-full flex-none snap-start"
          >
            <CaseStudyCard {...s} parallax={false} compactLogo className="max-w-none" />
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose a story">
          {slides.map((s, i) => (
            <button
              key={s.company}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={s.company}
              onClick={() => go(i)}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${i === index ? "w-8 bg-surface" : "w-3 bg-surface/20 hover:bg-surface/40"}`}
            />
          ))}
          <span className="ml-3 text-[13px] font-light text-surface/55">{slides[index]?.company}</span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous story"
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-surface/15 text-surface/75 transition-colors hover:border-surface/40 hover:text-surface"
          >
            <ArrowLeft className="size-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next story"
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-surface/15 text-surface/75 transition-colors hover:border-surface/40 hover:text-surface"
          >
            <ArrowRight className="size-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </section>
  );
}
