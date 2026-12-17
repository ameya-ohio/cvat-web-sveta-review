"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Muted inline video: preload="none", plays only while visible, pauses offscreen
 * (websiteplan §6 performance budget).
 */
export function LazyVideo({
  src,
  poster,
  className,
  loop = true,
  paused = false,
}: {
  src: string;
  poster?: string;
  className?: string;
  loop?: boolean;
  /** Force-pause (e.g. reduced motion). */
  paused?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (paused) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [paused]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      playsInline
      loop={loop}
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={cn("block", className)}
    />
  );
}
