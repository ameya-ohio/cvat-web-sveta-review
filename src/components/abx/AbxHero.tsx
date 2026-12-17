import { PillButton } from "@/components/PillButton";
import { G2Proof } from "@/components/G2Rating";
import { DitherBackground } from "@/components/DitherBackground";
import { RepAvatar } from "./RepAvatar";
import type { AbxDemo } from "./types";

/* The company's name in the headline picks up the brand orange. */
function withCompany(title: string, company: string) {
  const i = title.toLowerCase().indexOf(company.toLowerCase());
  if (i < 0) return title;
  return (
    <>
      {title.slice(0, i)}
      <span className="text-orange">{title.slice(i, i + company.length)}</span>
      {title.slice(i + company.length)}
    </>
  );
}

/* Tailored-demo hero on the home page's orange dither field (DitherBackground), toned down (Kyle 11/4: not too intense):
   the canvas at reduced opacity under a dark centre so the copy reads first. Headline and one line, two CTAs, then a
   byline naming who it's for and who sent it. */
export function AbxHero({ data }: { data: AbxDemo }) {
  const { hero, prospect, rep, company } = data;
  return (
    <section className="relative isolate overflow-hidden bg-surface px-gutter pt-[clamp(64px,8vw,128px)] pb-[clamp(64px,7vw,112px)] text-white">
      <DitherBackground className="absolute inset-0 -z-20 size-full opacity-45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_50%_45%,rgba(26,26,26,0.92)_0%,rgba(26,26,26,0.7)_45%,rgba(26,26,26,0.15)_100%)]" />
      <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[14px] font-medium text-white/85">
          <span className="size-1.5 rounded-full bg-orange" />
          Your live CVAT demo
        </span>
        <h1 className="text-[clamp(40px,4.5vw,64px)] leading-none tracking-[-0.05em] text-balance">{withCompany(hero.title, company)}</h1>
        <p className="mt-8 max-w-[560px] text-[16px] leading-[1.4] tracking-[-0.02em] text-balance text-white/70">{hero.description}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <PillButton href="#demo">
            Walk through the demo
          </PillButton>
          <PillButton href={rep.bookingUrl} variant="light">
            Book time with {rep.name.split(" ")[0]}
          </PillButton>
        </div>

        {/* G2 badges up front on built pages (Kyle 12/4: "more present"). */}
        <G2Proof tone="dark" className="mt-10" />

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[14px] tracking-[-0.01em] text-white/60">
          <span>
            {data.selfServe ? (
              <>Prepared for the <span className="text-white">{company}</span> team</>
            ) : (
              <>Prepared for <span className="text-white">{prospect.name}</span>, {prospect.title}, {company}</>
            )}
          </span>
          <span aria-hidden className="h-4 w-px bg-white/20 max-sm:hidden" />
          <span className="flex items-center gap-2.5">
            <RepAvatar rep={rep} />
            <span>
              by <span className="text-white">{rep.name}</span>, {rep.title}
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
