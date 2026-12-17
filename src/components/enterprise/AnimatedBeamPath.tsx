"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Adapted from Aceternity's animated-beam-path-illustration: a dotted track with a glowing
 * segment travelling along it. Reworked for this site:
 * - colors come from `currentColor`
 * - the path is a prop and the SVG is sized by the caller, so it can be responsive
 * - the beam follows the path itself (normalized dash offset) instead of a horizontal gradient
 * - no motion library: a SMIL animation that is only mounted while `playing`
 */
export function AnimatedBeamPath({
  d,
  width,
  height,
  playing,
  duration = 2.6,
  beamLength = 0.22,
  className,
}: {
  d: string;
  width: number;
  height: number;
  /** Mount the animation only while visible (and not under reduced motion). */
  playing: boolean;
  duration?: number;
  /** Beam length as a fraction of the path (0–1). */
  beamLength?: number;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9-_]/g, "");
  const maskId = `beam-mask-${uid}`;
  const glowId = `beam-glow-${uid}`;
  const L = beamLength;

  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      className={cn("overflow-visible", className)}
    >
      <defs>
        <filter id={glowId} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
          <path
            d={d}
            pathLength={1}
            stroke="white"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${L} ${1 + L}`}
            strokeDashoffset={playing ? L : -0.42}
          >
            {playing ? (
              <animate
                attributeName="stroke-dashoffset"
                from={String(L)}
                to="-1"
                dur={`${duration}s`}
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;1"
                keySplines="0.45 0 0.55 1"
              />
            ) : null}
          </path>
        </mask>
      </defs>

      {/* Track */}
      <path
        d={d}
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeDasharray="1 5"
        strokeLinecap="round"
      />

      {/* Beam: lit dots plus a soft streak, revealed by the travelling mask */}
      <g mask={`url(#${maskId})`}>
        <path d={d} stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
        <path
          d={d}
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="1 5"
          strokeLinecap="round"
          filter={`url(#${glowId})`}
        />
      </g>
    </svg>
  );
}
