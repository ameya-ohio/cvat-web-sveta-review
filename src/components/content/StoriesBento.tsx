import Image from "next/image";
import { logoFit } from "@/lib/logo-fit";
import type { CaseStudyProps } from "@/components/solutions/v2/CaseStudy";
import { RotatingQuote, type TileQuote } from "./RotatingQuote";

/*
 * Customers without a full case study, as a bento grid. Photo tiles are the
 * solutions pages' customer-story card condensed (photo, orange logo square,
 * glass quote); rotating blue quote tiles sit between them with more
 * customers' words.
 */

function PhotoTile({ s, className = "" }: { s: CaseStudyProps; className?: string }) {
  if (!s.quote) return null;
  return (
    <figure className={`relative isolate m-0 flex flex-col justify-between overflow-hidden rounded-2xl p-[clamp(16px,1.8vw,24px)] ${className}`}>
      {/* Tall tiles crop a wide photo, so the image needed is as wide as the tile is tall times the photo's aspect, not the tile's width. */}
      <Image
        src={s.photo.src}
        alt=""
        fill
        quality={90}
        sizes="(min-width: 640px) 1600px, 100vw"
        className={`-z-10 object-cover ${s.photo.position ?? "object-center"}`}
      />
      <span className="sr-only">{s.photo.alt}</span>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/20 to-black/5" />
      <span className="grid size-[60px] place-items-center self-end rounded-xl bg-orange shadow-[0_12px_30px_-12px_rgba(0,0,0,0.5)]">
        <Image src={s.logo.src} alt={s.company} width={s.logo.width} height={s.logo.height} className="h-auto brightness-0 invert" style={{ width: logoFit(s.logo.width, s.logo.height) }} />
      </span>
      <div className="rounded-xl border border-white/15 bg-black/35 p-[clamp(14px,1.4vw,20px)] text-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-150">
        <blockquote className="text-[15px] leading-[1.5] font-light text-balance">&ldquo;{s.quote.text}&rdquo;</blockquote>
        <figcaption className="mt-3 text-[12.5px] leading-[1.4] font-light text-white/75">
          <span className="text-white">{s.quote.name}</span>, {s.quote.role}, {s.company}
        </figcaption>
      </div>
    </figure>
  );
}

/**
 * Three rows of four columns at desktop width:
 *   photo (wide) · quotes · photo
 *   quotes · photo (wide) · photo
 *   photo (wide) · quotes (wide)
 */
export function StoriesBento({ photos, quotes }: { photos: CaseStudyProps[]; quotes: TileQuote[][] }) {
  const [p1, p2, p3, p4, p5] = photos;
  const [q1 = [], q2 = [], q3 = []] = quotes;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(420px,auto)]">
      {p1 && <PhotoTile s={p1} className="min-h-[420px] sm:col-span-2" />}
      {q1.length > 0 && <RotatingQuote quotes={q1} offset={0} />}
      {p2 && <PhotoTile s={p2} className="min-h-[420px]" />}
      {q2.length > 0 && <RotatingQuote quotes={q2} offset={2600} />}
      {p3 && <PhotoTile s={p3} className="min-h-[420px] sm:col-span-2" />}
      {p4 && <PhotoTile s={p4} className="min-h-[420px]" />}
      {p5 && <PhotoTile s={p5} className="min-h-[420px] sm:col-span-2" />}
      {q3.length > 0 && <RotatingQuote quotes={q3} offset={5200} className="sm:col-span-2" />}
    </div>
  );
}
