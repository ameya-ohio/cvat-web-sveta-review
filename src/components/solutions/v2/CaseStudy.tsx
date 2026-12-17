"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { logoFit } from "@/lib/logo-fit";
import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export type CaseStudyProps = {
  company: string;
  logo: { src: string; width: number; height: number };
  /** `position` is a Tailwind object-position class choosing which part of the photo the card keeps. */
  photo: { src: string; width: number; height: number; alt: string; position?: string };
  /** Results-led card: a statement plus stat tiles. */
  statement?: string;
  stats?: readonly { value: string; label: string }[];
  /** Quote-led card: the customer's words with attribution, no stat tiles. */
  quote?: { text: string; name: string; role: string };
  /** Case study link; omitted when the customer has no case study page. */
  href?: string;
  /** "dark" tints the glass for bright photos (snow, sky) where white glass would wash out. */
  glass?: "light" | "dark";
};

const GLASS_TONE = {
  light: "border border-white/25 bg-white/[0.14]",
  dark: "border border-white/15 bg-black/35",
} as const;
const GLASS_BASE = "text-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-150";

/* Overlays rise in once, staggered by --d. */
const RISE =
  "translate-y-6 opacity-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transition-delay:var(--d)] data-[on=true]:translate-y-0 data-[on=true]:opacity-100";
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Customer story as one image card (~1400x600): the customer's photo fills it, an orange logo tile sits top-left,
 * and frosted-glass boxes carry the statement and results bottom-left, clear of the vehicle on the right.
 * Motion: the photo settles from a slight zoom in step with the scroll; the overlays rise in once when the card
 * enters view. No section heading. Gaps match the page rhythm: 72-120px above (from How it works) and the same below.
 */
export function CaseStudy(props: CaseStudyProps) {
  return (
    <section aria-label={`${props.company} customer story`} className="bg-white px-gutter pb-[clamp(40px,calc(8vw-32px),88px)]">
      <CaseStudyCard {...props} />
    </section>
  );
}

/** The card on its own, for pages that place it themselves (the case studies slider). `parallax: false` keeps the photo still. */
export function CaseStudyCard({
  company,
  logo,
  photo,
  statement,
  stats = [],
  quote,
  href,
  glass = "light",
  parallax = true,
  className = "",
  compactLogo = false,
}: CaseStudyProps & {
  parallax?: boolean;
  className?: string;
  /** A smaller logo square at the top right, with the logo fitted to it by height as well as width. */
  compactLogo?: boolean;
}) {
  const GLASS = `${GLASS_TONE[glass]} ${GLASS_BASE}`;
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.3 });
  const media = useRef<HTMLDivElement>(null);
  const on = inView || reduced;

  // Scroll-linked settle: 1.12x as the card enters from below, 1x by the time it is fully in view, with a gentle drift.
  useEffect(() => {
    const card = ref.current;
    const el = media.current;
    if (!card || !el || reduced || !parallax) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const r = card.getBoundingClientRect();
      const vh = window.innerHeight;
      const enter = Math.min(1, Math.max(0, (vh - r.top) / r.height));
      const pass = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.transform = `translateY(${(0.5 - pass) * 48}px) scale(${1.12 - 0.12 * enter})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref, reduced, parallax]);

  return (
      <article
        ref={ref}
        className={`relative isolate mx-auto flex min-h-[560px] max-w-[1400px] flex-col justify-between overflow-hidden rounded-2xl p-[clamp(20px,2.6vw,36px)] md:aspect-[7/3] md:min-h-0 ${className}`}
      >
        {/* Oversized so the parallax drift never reveals an edge. */}
        <div ref={media} aria-hidden className={`absolute inset-x-0 -z-10 ${parallax ? "-inset-y-8 will-change-transform" : "inset-y-0"}`}>
          <Image src={photo.src} alt="" fill sizes="(min-width: 1400px) 1400px, 100vw" className={`object-cover ${photo.position ?? "object-[50%_72%]"}`} />
        </div>
        <span className="sr-only">{photo.alt}</span>
        {/* Darken the lower left so white text holds up over the bright containers. */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-tr from-black/55 via-black/15 to-transparent" />

        <div
          data-on={on}
          className={`grid place-items-center bg-orange shadow-[0_16px_40px_-16px_rgba(0,0,0,0.5)] ${
            compactLogo ? "size-[clamp(56px,4.6vw,72px)] self-end rounded-xl" : "size-[clamp(88px,8.6vw,120px)] rounded-2xl"
          } ${RISE}`}
          style={delay(0)}
        >
          <Image
            src={logo.src}
            alt={company}
            width={logo.width}
            height={logo.height}
            className={compactLogo ? "h-auto brightness-0 invert" : "w-[72%] brightness-0 invert"}
              style={compactLogo ? { width: logoFit(logo.width, logo.height) } : undefined}
          />
        </div>

        <div className="flex max-w-[520px] flex-col gap-3">
          <div data-on={on} className={`rounded-2xl p-[clamp(18px,2vw,26px)] ${GLASS} ${RISE}`} style={delay(150)}>
            {quote ? (
              <figure>
                <blockquote className="text-[clamp(20px,1.9vw,26px)] leading-[1.25] tracking-[-0.02em] text-balance">
                  <p>{`“${quote.text}”`}</p>
                </blockquote>
                <figcaption className="mt-4 text-[15px] text-white/75">
                  <span className="font-medium text-white">{quote.name}</span>, {quote.role}, {company}
                </figcaption>
              </figure>
            ) : (
              <p className="text-[clamp(20px,1.9vw,26px)] leading-[1.25] tracking-[-0.02em] text-balance">{statement}</p>
            )}
            {href ? (
              <a href={href} className="group mt-4 inline-flex items-center gap-2 text-[15px] font-medium text-white/90 hover:text-white">
                Read the story
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
              </a>
            ) : null}
          </div>

          {stats.length ? (
          <dl className="grid grid-cols-2 gap-3">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                data-on={on}
                className={`flex flex-col-reverse justify-end gap-1.5 rounded-2xl p-[clamp(16px,1.6vw,22px)] ${GLASS} ${RISE}`}
                style={delay(300 + i * 120)}
              >
                <dt className="text-[14px] leading-[1.35] text-white/85">{stat.label}</dt>
                <dd className="text-[clamp(26px,2.4vw,34px)] leading-none tracking-[-0.03em]">{stat.value}</dd>
              </div>
            ))}
          </dl>
          ) : null}
        </div>
      </article>
  );
}
