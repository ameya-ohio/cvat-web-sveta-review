"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/*
 * A bento quote tile that cycles through a few customer quotes on a timer.
 * Blue field, white type, the customer's logo in white inside a square box.
 * Tiles start at different offsets so they don't all change at once; a tile
 * holds while hovered and stays on its first quote for reduced motion.
 */

export interface TileQuote {
  quote: string;
  name: string;
  title: string;
  company: string;
  logo: string;
}

export function RotatingQuote({ quotes, interval = 8000, offset = 0, className = "" }: { quotes: TileQuote[]; interval?: number; offset?: number; className?: string }) {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || hover || quotes.length < 2) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % quotes.length), i === 0 ? interval + offset : interval);
    return () => window.clearTimeout(t);
  }, [i, hover, reduced, quotes.length, interval, offset]);

  return (
    <figure
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`relative m-0 flex flex-col overflow-hidden rounded-2xl bg-[linear-gradient(155deg,#8ea2cf_0%,#6a80b7_45%,#4f64a1_100%)] p-[clamp(20px,2vw,28px)] text-white ${className}`}
    >
      {/* Every quote stays in the layout (stacked), so the tile keeps the height of the longest one. */}
      <div className="grid flex-1">
        {quotes.map((q, n) => (
          <div
            key={q.name}
            aria-hidden={n !== i}
            className={`col-start-1 row-start-1 flex flex-col transition-[opacity,transform] ease-out motion-reduce:transition-none ${
              n === i ? "translate-y-0 opacity-100 duration-500 [transition-delay:300ms]" : "pointer-events-none translate-y-2 opacity-0 duration-300"
            }`}
          >
            <span className="grid size-[60px] flex-none place-items-center rounded-xl border border-white/25 bg-white/15">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={q.logo} alt={q.company} className="h-auto max-h-[34%] w-auto max-w-[72%] object-contain brightness-0 invert" />
            </span>
            <blockquote className="mt-6 text-[16px] leading-[1.55] font-light text-white">&ldquo;{q.quote}&rdquo;</blockquote>
            <figcaption className="mt-auto pt-6 text-[13px] leading-[1.4] font-light">
              <span className="block text-white">{q.name}</span>
              <span className="block text-white/75">
                {q.title}, {q.company}
              </span>
            </figcaption>
          </div>
        ))}
      </div>
      {quotes.length > 1 && (
        <div className="mt-5 flex gap-1.5" aria-hidden>
          {quotes.map((q, n) => (
            <span key={q.name} className={`h-1 rounded-full transition-all duration-500 ${n === i ? "w-5 bg-white" : "w-2 bg-white/40"}`} />
          ))}
        </div>
      )}
    </figure>
  );
}
