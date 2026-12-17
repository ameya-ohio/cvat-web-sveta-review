import { PillButton } from "@/components/PillButton";
import { SURFACE_CLASS, lightWarm } from "@/components/brand/surfaces";
import "@/components/brand/brand-gradient.css";
import { IndustryStack } from "./IndustryStack";

/* Human Protocol hero: copy on the left, the coverflow of industry annotation work on the right. */
export function HumanHero({ title, description, cta }: { title: string; description: string; cta: { label: string; href: string } }) {
  return (
    <section className="bg-white text-surface">
      <div className="grid items-center gap-x-[clamp(32px,5vw,96px)] gap-y-12 px-gutter pt-[clamp(56px,7vw,112px)] lg:min-h-[calc(100svh-84px)] lg:grid-cols-[0.85fr_1.15fr] lg:pt-0">
        <div className="max-w-[560px] max-lg:mx-auto max-lg:text-center">
          <h1 className="text-[clamp(40px,4.5vw,64px)] leading-none tracking-[-0.05em] text-balance">{title}</h1>
          <p className="mt-8 max-w-[460px] text-[16px] leading-[1.3] tracking-[-0.02em] text-surface/65 max-lg:mx-auto">{description}</p>
          <div className="mt-10">
            <PillButton href={cta.href} variant="dark">
              {cta.label}
            </PillButton>
          </div>
        </div>
        <div className={`${SURFACE_CLASS} rounded-[4px] py-[clamp(24px,4vw,56px)]`} style={lightWarm()}>
          <IndustryStack />
        </div>
      </div>
    </section>
  );
}
