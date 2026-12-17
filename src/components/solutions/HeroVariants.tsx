import type { CSSProperties } from "react";
import Image from "next/image";
import "@/components/brand/brand-gradient.css";
import { PillButton } from "@/components/PillButton";
import { HERO_INK_CLASS, heroInkStyle } from "./hero-tone";
import "./hero.css";

type Photo = { src: string; alt: string };
type Copy = { title: readonly string[]; description: string; cta: { label: string; href: string } };

const vars = (v: Record<string, string>) => v as CSSProperties;

/** Option 1 (Scale defense style): black field, copy on the left, skewed photo cards fanning off the right edge. */
export function HeroStacked({ title, description, cta, photos }: Copy & { photos: readonly Photo[] }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-black text-white">
      <div aria-hidden className={`${HERO_INK_CLASS} absolute inset-0`} style={heroInkStyle("180deg")} />
      <div className="relative grid min-h-[clamp(560px,78vh,820px)] items-center gap-12 py-16 pl-gutter lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-0">
        <div className="pr-gutter lg:pr-0">
          <h1 id="hero-title" className="shero-rise text-[clamp(34px,3.2vw,48px)] leading-[1.12] font-normal tracking-[-0.03em]">
            {/* Lines break as authored from md up; on phones the headline wraps naturally. */}
            {title.map((line, i) => (
              <span key={line} className="md:block">
                {line}
                {i < title.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
          <p className="shero-rise mt-6 max-w-[46ch] text-[17px] leading-[1.75] text-white/80" style={vars({ "--d": "120ms" })}>
            {description}
          </p>
          <div className="shero-rise mt-9" style={vars({ "--d": "240ms" })}>
            <PillButton href={cta.href} variant="light">
              {cta.label}
            </PillButton>
          </div>
        </div>

        <div aria-hidden className="relative h-[clamp(320px,44vw,620px)]">
          {photos.map((photo, i) => (
            <div
              key={photo.src}
              className="shero-card absolute top-[20%] h-[60%] w-[40%] overflow-hidden rounded-[18px] shadow-[0_30px_60px_rgba(0,0,0,0.6)] lg:w-[34%]"
              style={vars({ left: `${4 + i * 19}%`, zIndex: String(photos.length - i), "--skew": "24deg", "--d": `${200 + i * 140}ms` })}
            >
              <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 26vw, 44vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Option 2 (Scale insurance style): one rounded full-bleed photo card, headline and button bottom-left. */
export function HeroFullBleed({
  eyebrow,
  title,
  description,
  cta,
  photo,
}: Copy & { eyebrow?: string; photo: Photo & { width: number; height: number } }) {
  return (
    <section aria-labelledby="hero-title-b" className="bg-white px-3 pt-3 pb-3">
      <div className="relative isolate flex min-h-[clamp(560px,82vh,760px)] items-end overflow-hidden rounded-[24px] bg-black">
        <Image src={photo.src} alt={photo.alt} fill priority sizes="100vw" className="shero-push -z-10 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-transparent to-transparent" />

        <div className="max-w-[920px] px-[clamp(24px,4.4vw,64px)] pb-[clamp(32px,4.4vw,64px)] text-white">
          {eyebrow ? (
            <p className="shero-rise mb-5 font-mono text-[12px] tracking-[0.13em] text-white/70 uppercase">{eyebrow}</p>
          ) : null}
          <h1 id="hero-title-b" className="shero-rise text-[clamp(40px,4.4vw,64px)] leading-[1.08] font-normal tracking-[-0.035em] text-balance">
            {/* Lines break as authored from md up; on phones the headline wraps naturally. */}
            {title.map((line, i) => (
              <span key={line} className="md:block">
                {line}
                {i < title.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
          <p className="shero-rise mt-6 max-w-[64ch] text-[17px] leading-[1.6] text-white/85" style={vars({ "--d": "120ms" })}>
            {description}
          </p>
          <div className="shero-rise mt-8" style={vars({ "--d": "240ms" })}>
            <PillButton href={cta.href} variant="light">
              {cta.label}
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
