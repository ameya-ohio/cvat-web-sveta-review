"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/* Human Protocol hero: a coverflow of image-only industry cards, each showing the kind of annotation a specialist
   delivers on that data. Click (or a side card) moves to the next; it also advances on its own and pauses on hover. Shapes are
   hand-fitted to each photo in a 1000 x 1000 frame. */

const RED = "#ef4444";
const GREEN = "#22c55e";
const ORANGE = "#ff7300";
const AMBER = "#facc15";
const SKY = "#38bdf8";

type Card = {
  id: string;
  src: string;
  alt: string;
  tag: string;
  title: string;
  body: string;
  focus: number; // 0 = keep the left of the square photo in the portrait card, 1 = the right
  photoX?: number; // object-position x % when the photo isn't square (shapes are measured on its centred square)
  shapes: ReactNode;
};
const ASPECT = 0.7; // card width / height
const VIEW_W = 1000 * ASPECT; // visible width of the 1000 x 1000 frame

const box = (x0: number, y0: number, x1: number, y1: number, color: string, fill = 0.14, dash?: string) => (
  <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={color} fillOpacity={fill} stroke={color} strokeWidth={6} strokeDasharray={dash} rx={4} />
);
const poly = (pts: readonly number[], color: string, fill = 0.25, dash?: string) => (
  <polygon points={pts.join(",")} fill={color} fillOpacity={fill} stroke={color} strokeWidth={6} strokeDasharray={dash} strokeLinejoin="round" />
);

const CARDS: readonly Card[] = [
  {
    id: "damage",
    tag: "Geospatial",
    src: "/assets/solutions/geospatial/damage.jpg",
    alt: "Aerial view of a street after a wildfire, with destroyed and intact houses",
    title: "Damage assessment and change detection",
    body: "Compare captures over time to map damage after fires, floods, and storms.",
    focus: 0.5,
    shapes: (
      <>
        {box(290, 110, 460, 340, RED, 0.22)}
        {box(770, 115, 990, 345, RED, 0.22)}
        {box(15, 645, 200, 860, RED, 0.22)}
        {box(540, 665, 700, 840, RED, 0.22)}
        {box(5, 105, 205, 325, GREEN, 0.12)}
        {box(530, 125, 700, 300, GREEN, 0.12)}
        {box(268, 672, 462, 835, GREEN, 0.12)}
        {box(800, 680, 985, 825, GREEN, 0.12)}
      </>
    ),
  },
  {
    id: "reef",
    tag: "Marine",
    src: "/assets/solutions/environmental/underwater.jpg",
    alt: "Coral reef with schooling fish and a bleached white coral",
    title: "Underwater and reef monitoring",
    body: "Spot invasive species, fish, and coral bleaching in dive footage.",
    focus: 1,
    shapes: (
      <>
        {poly([540, 665, 600, 615, 680, 592, 760, 596, 840, 606, 905, 642, 958, 690, 965, 760, 930, 802, 870, 830, 800, 852, 760, 880, 700, 862, 640, 822, 580, 782, 548, 722], SKY, 0.22)}
        {box(672, 424, 724, 456, AMBER, 0.14)}
      </>
    ),
  },
  {
    id: "driver",
    tag: "Automotive",
    src: "/assets/solutions/automotive/driver.webp",
    alt: "Driver at the wheel seen from the passenger side",
    title: "Driver and in-cabin monitoring",
    body: "Track eye gaze, head pose, and drowsiness signals.",
    focus: 0,
    photoX: 13, // 680 x 615 photo: its centred square starts 32.5px in
    shapes: (
      <>
        {box(69, 225, 268, 555, ORANGE, 0.08)}
        <line x1={219} y1={348} x2={668} y2={331} stroke={SKY} strokeWidth={6} strokeDasharray="16 12" strokeLinecap="round" />
        <polygon points="668,331 637,317 639,347" fill={SKY} />
        {[
          [219, 348],
          [248, 392],
          [16, 384],
          [210, 462],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r={9} fill="#ffffff" stroke={ORANGE} strokeWidth={6} />
        ))}
      </>
    ),
  },
  {
    id: "pcb",
    tag: "Electronics",
    src: "/assets/solutions/manufacturing/electronics.jpg",
    alt: "Close-up of a circuit board with surface-mount components",
    title: "PCB and electronics inspection",
    body: "Find missing, shifted, and bridged components on every board.",
    focus: 0.5,
    shapes: (
      <>
        {box(352, 340, 552, 490, RED, 0.16, "18 10")}
        {box(478, 696, 552, 738, ORANGE, 0.2)}
      </>
    ),
  },
  {
    id: "fleet",
    tag: "Logistics",
    src: "/assets/solutions/logistics/fleet.jpg",
    alt: "Dashcam view of a highway with a truck, a car, and a pedestrian on the shoulder",
    title: "Fleet safety and driver behavior",
    body: "Near misses in dashcam footage.",
    focus: 1,
    shapes: (
      <>
        {box(220, 262, 400, 448, SKY, 0.08)}
        {box(420, 370, 598, 524, SKY, 0.08)}
        {box(737, 358, 843, 447, SKY, 0.08)}
        {box(700, 374, 732, 442, RED, 0.25)}
      </>
    ),
  },
  {
    id: "perimeter",
    tag: "Security",
    src: "/assets/solutions/security/perimeter.jpg",
    alt: "Thermal camera view of a person inside a perimeter fence and a parked van",
    title: "Perimeter and intrusion detection",
    body: "Detect people and vehicles crossing fences and restricted zones.",
    focus: 1,
    shapes: (
      <>
        {poly([0, 560, 1000, 130, 1000, 290, 760, 385, 683, 418, 590, 458, 468, 545, 310, 600, 115, 715, 0, 745], AMBER, 0.12, "18 12")}
        {box(400, 408, 452, 524, RED, 0.25)}
        {box(705, 525, 968, 758, SKY, 0.08)}
      </>
    ),
  },
];

const N = CARDS.length;
const AUTO_MS = 3800;

export function IndustryStack() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = useCallback(() => setActive((a) => (a + 1) % N), []);

  // restart the countdown on every change, so a card someone picked stays put for a full beat
  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setTimeout(next, AUTO_MS);
    return () => window.clearTimeout(id);
  }, [active, reduced, paused, next]);

  return (
    <div
      className="relative mx-auto h-[clamp(330px,34vw,500px)] w-full overflow-x-clip [perspective:1400px]"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      role="group"
      aria-roledescription="carousel"
      aria-label="Annotation by industry"
    >
      {CARDS.map((c, i) => {
        // signed distance from the centre card, wrapped so the deck reads as a loop
        let d = i - active;
        if (d > N / 2) d -= N;
        if (d < -N / 2) d += N;
        const a = Math.abs(d);
        const hidden = a > 2;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => (d === 0 ? next() : setActive(i))}
            aria-label={d === 0 ? `${c.title}. ${c.body} Show next` : `Show ${c.title}`}
            aria-current={d === 0}
            tabIndex={hidden ? -1 : 0}
            className={cn(
              "absolute top-1/2 left-1/2 w-[clamp(170px,17vw,260px)] cursor-pointer rounded-[20px] text-left focus-visible:ring-4 focus-visible:ring-orange/40 focus-visible:outline-none",
              !reduced && "transition-[transform,opacity,filter] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            )}
            style={{
              transform: `translate(-50%,-50%) translateX(${d * 62}%) translateZ(${-a * 140}px) rotateY(${-Math.sign(d) * Math.min(a, 2) * 22}deg)`,
              zIndex: 10 - a,
              opacity: hidden ? 0 : 1,
              filter: a ? `brightness(${1 - a * 0.12})` : undefined,
              pointerEvents: hidden ? "none" : "auto",
            }}
          >
            <CardFace card={c} />
          </button>
        );
      })}
    </div>
  );
}

function CardFace({ card }: { card: Card }) {
  return (
    <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_30px_60px_-30px_rgba(16,24,40,0.55)] ring-1 ring-surface/10">
      <div className="relative aspect-[7/10]">
        <Image src={card.src} alt={card.alt} fill sizes="260px" className="object-cover" style={{ objectPosition: `${card.photoX ?? card.focus * 100}% 50%` }} />
        <svg viewBox={`${card.focus * (1000 - VIEW_W)} 0 ${VIEW_W} 1000`} className="absolute inset-0 size-full" aria-hidden>
          {card.shapes}
        </svg>
        <span className="absolute top-3 left-3 rounded-full border border-white/40 bg-white/25 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md [text-shadow:0_1px_2px_rgba(0,0,0,0.3)]">
          {card.tag}
        </span>
      </div>
    </div>
  );
}
