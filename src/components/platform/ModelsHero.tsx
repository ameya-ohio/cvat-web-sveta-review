"use client";

import { PillButton } from "@/components/PillButton";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";

/* AI automation hero: the copy sits among glass cards for each domain, each wearing the model that labels it. Every
   model named is one CVAT runs (built in, serverless, Hugging Face, Roboflow, or your own through an agent). Phones get
   the copy, then a slow strip of cards. */

type Tile = {
  id: string;
  alt: string;
  domain: string;
  model: string;
  source: string;
  x: number; // % of the hero width
  y: number; // % of the hero height
  w: number; // px at 1440
  core?: boolean; // stays below 1280px
};

const TILES: readonly Tile[] = [
  { id: "farm", alt: "Aerial view of crop rows with a tractor", domain: "Agriculture", model: "YOLOv7", source: "Serverless", x: 2.8, y: 11, w: 172, core: true },
  { id: "factory", alt: "Machined parts under an inspection camera", domain: "Manufacturing", model: "Defect detector", source: "Roboflow", x: 17.4, y: 5, w: 140 },
  { id: "warehouse", alt: "Autonomous robot in a warehouse aisle", domain: "Robotics", model: "Your model", source: "Agent on your GPUs", x: 10.4, y: 57, w: 160, core: true },
  { id: "xray", alt: "Chest X-ray on a lightbox", domain: "Healthcare", model: "SAM 2", source: "Built in", x: 76, y: 3, w: 150, core: true },
  { id: "retail", alt: "Supermarket shelf of packaged goods", domain: "Retail", model: "DETR", source: "Hugging Face", x: 86.6, y: 31, w: 148 },
  { id: "city", alt: "Coastal city at night from orbit", domain: "Geospatial", model: "Detectron2", source: "Serverless", x: 76.5, y: 57, w: 178, core: true },
];

export function ModelsHero({
  title,
  description,
  cta,
}: {
  title: string;
  description: string;
  cta: { label: string; href: string };
}) {
  const reduced = useReducedMotion();
  return (
    <section className="bg-white text-surface">
      <div className="relative hidden h-[clamp(680px,calc(100svh-84px),900px)] overflow-hidden md:block">
        {TILES.map((t, i) => (
          <div
            key={t.id}
            data-tile={t.id}
            className={cn("absolute", !t.core && "max-xl:hidden", !reduced && "animate-[layer-in_700ms_ease-out_both]")}
            style={{ left: `${t.x}%`, top: `${t.y}%`, width: `clamp(${Math.max(140, Math.round(t.w * 0.8))}px, ${(t.w / 1440) * 100}vw, ${t.w}px)`, animationDelay: `${i * 90}ms` }}
          >
            <GlassCard tile={t} />
          </div>
        ))}

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-gutter">
          <div className="pointer-events-auto">
            <Copy title={title} description={description} cta={cta} />
          </div>
        </div>
      </div>

      {/* Phones: copy, then a slow strip of cards */}
      <div className="md:hidden">
        <div className="px-gutter pt-14">
          <Copy title={title} description={description} cta={cta} />
        </div>
        <div className="mt-12 overflow-hidden pb-6">
          <div className={cn("flex w-max gap-4 px-gutter", !reduced && "animate-[strip_44s_linear_infinite]")}>
            {[...TILES, ...TILES].map((t, i) => (
              <div key={i} className="w-40 flex-none" aria-hidden={i >= TILES.length}>
                <GlassCard tile={t} decorative={i >= TILES.length} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Liquid-glass card: the photo behind a glass frame and sheen, the domain on a frosted pill, and the model set into a
   frosted band along the bottom. */
function GlassCard({ tile, decorative }: { tile: Tile; decorative?: boolean }) {
  return (
    <figure className="rounded-[22px] border border-white/70 bg-white/40 p-[3px] shadow-[0_24px_48px_-22px_rgba(16,24,40,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[19px]">
        <Image src={`/assets/platform/ai-automation/tile-${tile.id}.webp`} alt={decorative ? "" : tile.alt} fill sizes="200px" className="object-cover" />
        <span aria-hidden className="absolute inset-0 bg-[linear-gradient(155deg,rgba(255,255,255,0.32)_0%,rgba(255,255,255,0.06)_32%,transparent_55%)]" />
        <span aria-hidden className="absolute inset-0 rounded-[19px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.28)]" />
        <span className="absolute top-2.5 left-2.5 rounded-full border border-white/35 bg-white/20 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-md [text-shadow:0_1px_2px_rgba(0,0,0,0.25)]">
          {tile.domain}
        </span>
        <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgba(10,12,16,0.55),rgba(10,12,16,0.12)_75%,transparent)] px-3 pt-5 pb-2.5 text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.35)]">
          <span className="block text-[15px] leading-tight font-medium tracking-[-0.02em]">{tile.model}</span>
          <span className="mt-0.5 block text-[11px] text-white/70">{tile.source}</span>
        </figcaption>
      </div>
    </figure>
  );
}

function Copy({ title, description, cta }: { title: string; description: string; cta: { label: string; href: string } }) {
  return (
    <div className="relative mx-auto flex max-w-[560px] flex-col items-center text-center">
      <h1 className="text-[clamp(40px,4.5vw,64px)] leading-none tracking-[-0.05em] text-balance">{title}</h1>
      <p className="mt-8 max-w-[460px] text-[16px] leading-[1.3] tracking-[-0.02em] text-surface/65">{description}</p>
      <div className="mt-10">
        <PillButton href={cta.href} variant="dark">
          {cta.label}
        </PillButton>
      </div>
    </div>
  );
}
