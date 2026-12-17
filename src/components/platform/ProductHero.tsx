import type { ReactNode } from "react";
import { PillButton } from "@/components/PillButton";
import { BrandGradient } from "@/components/brand/BrandGradient";

/* Platform-page hero (Pallet product-page pattern): centered headline, one line and a CTA, then a wide
   grey panel holding the product (here, an interactive demo). */
export function ProductHero({
  title,
  description,
  cta,
  secondaryCta,
  footnote,
  wide = false,
  children,
}: {
  title: string;
  description?: string;
  cta: { label: string; href: string };
  /** Optional second button beside the first. */
  secondaryCta?: { label: string; href: string };
  /** Optional line under the CTA (e.g. the data types a service covers). */
  footnote?: ReactNode;
  /** A long title gets a wider column so it doesn't stack four lines deep. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="bg-white text-surface">
      <div className={`mx-auto flex flex-col items-center px-gutter pt-[clamp(56px,7vw,112px)] text-center ${wide ? "max-w-[1180px]" : "max-w-[900px]"}`}>
        <h1 className="text-[clamp(40px,4.5vw,64px)] leading-none tracking-[-0.05em] text-balance">{title}</h1>
        {description && <p className="mt-8 max-w-[520px] text-[16px] leading-[1.3] tracking-[-0.02em] text-surface/65">{description}</p>}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <PillButton href={cta.href} variant="dark">
            {cta.label}
          </PillButton>
          {secondaryCta && (
            <PillButton href={secondaryCta.href} variant="outline">
              {secondaryCta.label}
            </PillButton>
          )}
        </div>
        {footnote && <div className="mt-8">{footnote}</div>}
      </div>
      <div className="px-gutter pt-[clamp(48px,5vw,72px)]">
        <BrandGradient seed={5120} palette="Ocean Mist" composition="sweep" className="rounded-[4px] px-[clamp(12px,6vw,120px)] py-[clamp(20px,3.5vw,48px)]">
          {children}
        </BrandGradient>
      </div>
    </section>
  );
}
