"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import "@/components/brand/brand-gradient.css";
import { PillButton } from "@/components/PillButton";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { HeroStacked } from "../HeroVariants";
import { HERO_INK_CLASS, heroInkStyle } from "../hero-tone";
import { ObjectsPanel, Traces, UseCaseTabs, tracedRows, type UseCase } from "../UseCaseTabs";
import "./hero-deck.css";

type Hero = { title: readonly string[]; description: string; cta: { label: string; href: string } };
type UseCases = { eyebrow: string; heading: string; items: readonly UseCase[] };
type Props = { hero: Hero; useCases: UseCases };

type Rect = { x: number; y: number; w: number; h: number };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/*
 * Scroll budget, in viewport heights. The fan-to-deck transition plays over TRANSITION_VH (as progress p, 0..1,
 * with a short hero hold at START); after the deck lands at SETTLE, each further CARD_VH brings the next card forward.
 */
const TRANSITION_VH = 2;
const CARD_VH = 0.75;
const START = 0.1;
const SPAN = 0.62;
const STAGGER = 0.05;
const SETTLE = START + SPAN + STAGGER * 3 + 0.01;

/* Fan geometry inside the hero's right column, as fractions of that box. */
/* `spread` is shared across the cards, so four or five cards both fan across the same width. */
const FAN = { left: 0.04, spread: 0.76, top: 0.2, w: 0.34, h: 0.6, skew: 24 };
/* Deck geometry: each card behind the front one shrinks and peeks out above it; the departing card drops by
   `exit` of its height, tilts, and fades. DWELL is the share of each card's scroll slot spent holding still. */
const DECK = { shrink: 0.06, lift: 18, exit: 0.55, tilt: 6 };
const DWELL = 0.18;

/**
 * Hero (Scale "national security" style) whose photo cards, on scroll, straighten and drop into a stacked deck
 * that becomes the use cases visual. Desktop only; phones and reduced-motion users get the two sections statically.
 */
export function HeroDeck({ hero, useCases }: Props) {
  const reduced = useReducedMotion();
  const photos = useCases.items.map((item) => ({ src: item.image.src, alt: "" }));
  const fallback = (
    <>
      <HeroStacked {...hero} photos={photos} />
      <UseCaseTabs {...useCases} />
    </>
  );

  if (reduced) return fallback;
  return (
    <>
      <div className="lg:hidden">{fallback}</div>
      <DeckStage hero={hero} useCases={useCases} />
    </>
  );
}

function DeckStage({ hero, useCases }: Props) {
  const { items } = useCases;
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const heroLayer = useRef<HTMLDivElement>(null);
  const wash = useRef<HTMLDivElement>(null);
  const heroCopy = useRef<HTMLDivElement>(null);
  const fanBox = useRef<HTMLDivElement>(null);
  const ucLayer = useRef<HTMLDivElement>(null);
  const deckBox = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(0);
  const render = useRef<() => void>(() => {});
  const [active, setActive] = useState(0);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const st = stage.current;
    const tr = track.current;
    if (!st || !tr) return;
    const n = items.length;
    let raf = 0;

    const measure = (): { fan: Rect; deck: Rect } => {
      const s = st.getBoundingClientRect();
      const rel = (el: HTMLElement | null): Rect => {
        const r = el?.getBoundingClientRect() ?? s;
        return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
      };
      return { fan: rel(fanBox.current), deck: rel(deckBox.current) };
    };
    let rects = measure();

    const frame = () => {
      raf = 0;
      const box = tr.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrolled = -box.top;
      const p = clamp01(scrolled / (TRANSITION_VH * vh));
      const landed = p >= SETTLE;

      // Past the landing point the deck position f runs 0..n-1 continuously with scroll. Each CARD_VH slot holds
      // briefly, then eases the front card away, so the cards move with the scroll instead of snapping.
      const slots = landed ? Math.max(0, (scrolled - SETTLE * TRANSITION_VH * vh) / (CARD_VH * vh)) : 0;
      const whole = Math.min(n - 1, Math.floor(slots));
      const f = whole >= n - 1 ? n - 1 : whole + easeInOut(clamp01((slots - whole - DWELL) / (1 - 2 * DWELL)));
      const index = Math.round(f);
      if (index !== activeRef.current) {
        activeRef.current = index;
        setActive(index);
      }
      const t = easeInOut(clamp01((p - START) / SPAN));

      // Hero copy leaves first; the use cases copy arrives last. Background crosses from black to off-white.
      const heroOut = clamp01(t / 0.35);
      if (heroCopy.current) {
        heroCopy.current.style.opacity = String(1 - heroOut);
        heroCopy.current.style.transform = `translateY(${-32 * heroOut}px)`;
      }
      if (heroLayer.current) heroLayer.current.inert = heroOut > 0.5;
      // Wait for the last (most delayed) card to land before the use cases copy appears over its path.
      const lastCard = easeInOut(clamp01((p - START - STAGGER * (n - 1)) / SPAN));
      const ucIn = clamp01((lastCard - 0.75) / 0.25);
      if (ucLayer.current) {
        ucLayer.current.style.opacity = String(ucIn);
        ucLayer.current.inert = ucIn < 0.95;
      }
      const bg = Math.round(lerp(0, 250, clamp01((t - 0.25) / 0.45)));
      st.style.backgroundColor = `rgb(${bg}, ${bg}, ${bg})`;
      // the brand gradient fades out as the stage crosses to off-white
      if (wash.current) wash.current.style.opacity = String(1 - clamp01((t - 0.2) / 0.4));

      const { fan, deck } = rects;
      items.forEach((_, i) => {
        const el = cards.current[i];
        if (!el) return;
        const ti = easeInOut(clamp01((p - START - i * STAGGER) / SPAN));
        // depth >= 0: in the stack (0 = front). depth < 0: the card being scrolled away.
        const depth = i - f;
        const leaving = clamp01(-depth);
        const stack = Math.max(0, depth);
        const scale = 1 - DECK.shrink * stack;

        const from = {
          x: fan.x + fan.w * (FAN.left + (FAN.spread / n) * i),
          y: fan.y + fan.h * FAN.top,
          w: fan.w * FAN.w,
          h: fan.h * FAN.h,
        };
        const to = {
          w: deck.w * scale,
          h: deck.h * scale,
          x: deck.x + (deck.w * (1 - scale)) / 2,
          y: deck.y - DECK.lift * stack + deck.h * DECK.exit * leaving,
        };

        el.style.width = `${lerp(from.w, to.w, ti)}px`;
        el.style.height = `${lerp(from.h, to.h, ti)}px`;
        el.style.transform = `translate3d(${lerp(from.x, to.x, ti)}px, ${lerp(from.y, to.y, ti)}px, 0) skewY(${lerp(FAN.skew, 0, ti)}deg) rotate(${-DECK.tilt * leaving}deg)`;
        el.style.borderRadius = `${lerp(18, 12, ti)}px`;
        el.style.opacity = String(1 - leaving);
        el.style.zIndex = String(ti > 0.5 ? (leaving > 0 ? 100 : Math.round(90 - stack * 10)) : n - i);
        const dim = el.querySelector<HTMLElement>("[data-dim]");
        if (dim) dim.style.opacity = String(ti * stack * 0.14);
      });

      setSettled(landed);
    };

    render.current = frame;
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const ro = new ResizeObserver(() => {
      rects = measure();
      frame();
    });
    ro.observe(st);
    window.addEventListener("scroll", onScroll, { passive: true });
    frame();
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  useEffect(() => {
    activeRef.current = active;
    render.current();
  }, [active]);

  /** Tabs scroll to their card's slot, so the scroll position and the active tab never disagree. */
  const goTo = (i: number) => {
    const tr = track.current;
    if (!tr) return;
    const vh = window.innerHeight;
    // Card i sits fully in front around the start of its slot (slot i, ± DWELL); aim just past it.
    const top = tr.getBoundingClientRect().top + window.scrollY + (SETTLE * TRANSITION_VH + (i + 0.02) * CARD_VH) * vh;
    // Scrolling walks the deck through each card in between, so the active card follows on its own.
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      ref={track}
      aria-labelledby="deck-hero-title"
      className="relative hidden lg:block"
      style={{ height: `${100 + (SETTLE * TRANSITION_VH + items.length * CARD_VH) * 100}vh` }}
    >
      <div ref={stage} data-settled={settled} className="sticky top-0 h-svh min-h-[720px] overflow-hidden bg-black">
        <div ref={wash} aria-hidden className="pointer-events-none absolute inset-0">
          <div className={`${HERO_INK_CLASS} size-full`} style={heroInkStyle("90deg")} />
        </div>
        {/* Cards sit beneath both copy layers; they never take pointer events. */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {items.map((item, i) => (
            <div
              key={item.image.src}
              ref={(el) => {
                cards.current[i] = el;
              }}
              className="deck-card absolute top-0 left-0 overflow-hidden bg-[#1c1c1c] shadow-[0_30px_60px_rgba(0,0,0,0.45)]"
            >
              <div className="deck-fade-in absolute inset-0" style={{ "--d": `${200 + i * 140}ms` } as CSSProperties}>
                {/* Sources are ~680px; serve them as-is rather than upscaling through the optimizer. */}
                <Image src={item.image.src} alt="" fill unoptimized priority className="deck-drift object-cover" />
              </div>
              <div data-dim className="absolute inset-0 bg-black opacity-0" />
              <div className="deck-panel absolute inset-0" data-on={settled && i === active}>
                <Traces src={item.image.src} rows={item.annotations} />
                <ObjectsPanel rows={tracedRows(item)} />
              </div>
            </div>
          ))}
        </div>

        <div ref={heroLayer} className="absolute inset-0 z-10 grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-12 pt-[84px] pl-gutter text-white">
          <div ref={heroCopy}>
            <h1 id="deck-hero-title" className="shero-rise text-[clamp(34px,3.2vw,48px)] leading-[1.12] font-normal tracking-[-0.03em] text-balance">
              {hero.title.join(" ")}
            </h1>
            <p className="shero-rise mt-6 max-w-[46ch] text-[17px] leading-[1.75] text-white/80" style={{ "--d": "120ms" } as CSSProperties}>
              {hero.description}
            </p>
            <div className="shero-rise mt-9" style={{ "--d": "240ms" } as CSSProperties}>
              <PillButton href={hero.cta.href} variant="light">
                {hero.cta.label}
              </PillButton>
            </div>
          </div>
          <div ref={fanBox} aria-hidden className="relative h-[clamp(320px,44vw,620px)]" />
        </div>

        <div ref={ucLayer} className="absolute inset-0 z-10 flex flex-col px-gutter pt-[124px] text-surface opacity-0">
          <div className="text-center">
            <p className="text-[11px] leading-none tracking-[0.05em] text-[#525252] uppercase">{useCases.eyebrow}</p>
            <h2 className="mt-4 text-[clamp(32px,3.33vw,48px)] leading-[1.1] font-normal tracking-[-0.05em] text-balance">
              {useCases.heading}
            </h2>
          </div>

          <div role="tablist" aria-label={useCases.heading} className="mt-8 flex flex-wrap justify-center gap-3">
            {items.map((item, i) => (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => goTo(i)}
                className={`rounded-full border px-6 py-[11px] text-[15px] leading-[1.1] font-medium tracking-[-0.03em] transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange/40 ${
                  i === active ? "border-surface bg-surface text-white" : "border-surface/10 bg-white text-surface hover:border-surface/30"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-[96px] grid grid-cols-2 items-center gap-16">
            <div ref={deckBox} aria-hidden className="aspect-square w-[min(38vw,calc(100svh-420px))] justify-self-end" />
            <div role="tabpanel" className="grid">
              {items.map((item, i) => (
                <div
                  key={item.label}
                  aria-hidden={i !== active}
                  className={`col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-out ${
                    i === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
                  }`}
                >
                  <h3 className="max-w-[18ch] text-[clamp(24px,2.22vw,32px)] leading-[1.1] font-medium tracking-[-0.03em] text-balance">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-[40ch] text-[16px] leading-[1.5] text-[#838383]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
