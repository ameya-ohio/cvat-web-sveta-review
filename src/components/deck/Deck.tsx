"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Maximize } from "lucide-react";
import { cn } from "@/lib/utils";

/* A presentation built from the site's own components: one full-screen slide at a time. Arrow keys, space or
   PageUp/PageDown move; F toggles fullscreen; the slide number lives in the URL hash so a refresh keeps your place.
   Only the active slide is mounted, so each slide's animations play when you arrive on it. */

export function Deck({ slides }: { slides: readonly ReactNode[] }) {
  const n = slides.length;
  const [i, setI] = useState(0);

  const go = useCallback((to: number) => {
    const next = Math.max(0, Math.min(n - 1, to));
    setI(next);
    window.history.replaceState(null, "", `#${next + 1}`);
  }, [n]);

  // Start on the slide in the hash, if any.
  useEffect(() => {
    const h = Number(window.location.hash.slice(1));
    if (h >= 1 && h <= n) {
      const id = window.setTimeout(() => setI(h - 1), 0);
      return () => window.clearTimeout(id);
    }
  }, [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        go(i + 1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        go(i - 1);
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(n - 1);
      else if (e.key === "f" || e.key === "F") {
        if (document.fullscreenElement) void document.exitFullscreen();
        else void document.documentElement.requestFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [i, n, go]);

  return (
    <main className="relative h-svh w-full overflow-hidden bg-white">
      <div key={i} className="deck-slide absolute inset-0">
        {slides[i]}
      </div>

      <nav aria-label="Slides" className="group absolute right-5 bottom-5 z-50 flex items-center gap-1 rounded-full bg-black/35 p-1 text-white/80 backdrop-blur-md">
        <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous slide" className="grid size-8 place-items-center rounded-full hover:bg-white/15 disabled:opacity-30">
          <ChevronLeft className="size-4" strokeWidth={2} />
        </button>
        <span className="min-w-[44px] text-center text-[12px] tabular-nums">
          {i + 1} / {n}
        </span>
        <button type="button" onClick={() => go(i + 1)} disabled={i === n - 1} aria-label="Next slide" className="grid size-8 place-items-center rounded-full hover:bg-white/15 disabled:opacity-30">
          <ChevronRight className="size-4" strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={() => (document.fullscreenElement ? void document.exitFullscreen() : void document.documentElement.requestFullscreen())}
          aria-label="Toggle fullscreen"
          className={cn("grid size-8 place-items-center rounded-full hover:bg-white/15")}
        >
          <Maximize className="size-3.5" strokeWidth={2} />
        </button>
      </nav>
    </main>
  );
}
