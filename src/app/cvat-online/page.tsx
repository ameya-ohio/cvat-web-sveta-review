import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { CtaBanner } from "@/components/cta/CtaBanner";
import { LogoStrip } from "@/components/logos/LogoStrip";
import { ProductHero } from "@/components/platform/ProductHero";
import { siteMetadata } from "@/components/site/SitePage";
import { Reviews } from "@/components/services/Reviews";
import { ServiceSteps } from "@/components/services/ServiceSteps";
import { Faq, H2, ITEM_BODY, ITEM_TITLE, ImageBlocks, ImageCards, ImageSplit, SECTION, SENTENCE, SectionHead } from "@/components/services/ServiceSections";
import { cn } from "@/lib/utils";
import { ANALYTICS, CLOSING, COLLAB, EDITOR, EXPLORE, FAQ, FEATURE_NAV, HERO, INTEGRATIONS, LABELING, PLANS, PLATFORM, QA, STORIES } from "./content";

/* Title, description and canonical carry over from the Webflow page (src/content/site/cvat-online.json). */
export const metadata = siteMetadata("cvat-online");

const dot = <span aria-hidden className="mt-[0.5em] size-1.5 flex-none rounded-full bg-orange" />;

/** Title + one line on hairlines, in a grid. */
function PointGrid({ points, columns = 4 }: { points: readonly { title: string; body: string }[]; columns?: 2 | 4 }) {
  return (
    <ul className={cn("grid gap-x-[clamp(24px,3vw,48px)] sm:grid-cols-2", columns === 4 && "lg:grid-cols-4")}>
      {points.map((p) => (
        <li key={p.title} className="border-t border-surface/10 pt-5 pb-8">
          <h3 className={ITEM_TITLE}>{p.title}</h3>
          <p className={cn("mt-2.5", ITEM_BODY)}>{p.body}</p>
        </li>
      ))}
    </ul>
  );
}

/* CVAT Online: the Webflow page's copy, in the site's own components. */
export default function CvatOnlinePage() {
  return (
    <>
      <Nav />
      <main>
        <ProductHero wide title={HERO.title} description={HERO.description} cta={HERO.cta} secondaryCta={HERO.secondary}>
          <div className="mx-auto max-w-[1040px] overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)]">
            <video src={HERO.video} aria-label="CVAT Online walkthrough" autoPlay muted loop playsInline preload="metadata" className="block aspect-video w-full" />
          </div>
        </ProductHero>

        <nav aria-label="Features" className="px-gutter pt-10">
          <ul className="flex flex-wrap justify-center gap-2">
            {FEATURE_NAV.map((f) => (
              <li key={f.href}>
                <a href={f.href} className="inline-flex rounded-full border border-surface/15 px-4 py-2 text-[14px] tracking-[-0.01em] text-surface/75 transition-colors hover:border-surface/40 hover:text-surface">
                  {f.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <LogoStrip storiesHref="/resources/case-studies" />

        <ServiceSteps id="platform-title" title={PLATFORM.title} rows={PLATFORM.rows} aspect="aspect-video" />

        <section id={EDITOR.id} aria-labelledby="editor-title" className={cn(SECTION, "scroll-mt-20")}>
          <SectionHead id="editor-title" title={EDITOR.title} description={EDITOR.description} />
          <div className="mt-[clamp(40px,5vw,64px)] overflow-hidden rounded-2xl border border-surface/10 bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)]">
            <Image src={EDITOR.image.src} alt="The CVAT annotation editor with aerial imagery labeled" width={EDITOR.image.width} height={EDITOR.image.height} className="h-auto w-full" />
          </div>
          <div className="mt-[clamp(40px,5vw,64px)]">
            <PointGrid points={EDITOR.points} />
          </div>
        </section>

        <div id={LABELING.id} className="scroll-mt-20">
          <ImageSplit id="labeling-title" title={LABELING.title} description={LABELING.description} image={LABELING.image} fit="contain">
            <div className="mt-8">
              <PointGrid points={LABELING.points} columns={2} />
            </div>
          </ImageSplit>
        </div>

        <section id={COLLAB.id} aria-labelledby="collab-title" className={cn(SECTION, "scroll-mt-20")}>
          <SectionHead id="collab-title" title={COLLAB.title} description={COLLAB.description} />
          <div className="mt-[clamp(40px,5vw,72px)] grid items-center gap-x-[clamp(32px,6vw,120px)] gap-y-10 rounded-2xl bg-[#f4f4f1] p-[clamp(20px,3vw,48px)] lg:grid-cols-2">
            <div>
              <h3 className="text-[clamp(22px,1.8vw,26px)] leading-[1.15] tracking-[-0.04em]">{COLLAB.main.title}</h3>
              <p className={cn("mt-3", ITEM_BODY)}>{COLLAB.main.body}</p>
              <ul className="mt-6 flex flex-col gap-2.5">
                {COLLAB.main.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-[15px] leading-[1.4] tracking-[-0.015em]">
                    {dot}
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <Image src={COLLAB.main.image} alt="Project, task and job setup in CVAT" width={655} height={397} className="h-auto w-full rounded-xl" />
          </div>
          <ImageBlocks blocks={COLLAB.blocks} />
        </section>

        <section id={QA.id} aria-labelledby="qa-title" className={cn(SECTION, "scroll-mt-20")}>
          <SectionHead id="qa-title" title={QA.title} description={QA.description} />
          <ImageCards cards={QA.cards} columns={4} />
        </section>

        <div id={ANALYTICS.id} className="scroll-mt-20">
          <ImageSplit id="analytics-title" title={ANALYTICS.title} description={ANALYTICS.description} image={ANALYTICS.image} fit="contain" reverse>
            <div className="mt-8">
              <PointGrid points={ANALYTICS.points} columns={2} />
            </div>
          </ImageSplit>
        </div>

        <section aria-label="Customer stories" className={SECTION}>
          <ul className="grid gap-[clamp(12px,1.4vw,20px)] md:grid-cols-2">
            {STORIES.items.map((s) => (
              <li key={s.name} className="flex flex-col overflow-hidden rounded-2xl bg-[#f4f4f1]">
                <div className="relative aspect-[16/8]">
                  <Image src={s.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-[clamp(20px,2.4vw,32px)]">
                  <p className="text-[12px] tracking-[0.08em] text-surface/50">{s.country}</p>
                  <blockquote className="mt-3 flex-1 text-[16px] leading-[1.5] tracking-[-0.015em]">&ldquo;{s.quote.replace(/^“|”$/g, "")}&rdquo;</blockquote>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Image src={s.photo} alt="" width={44} height={44} className="size-11 rounded-full object-cover" />
                      <div className="text-[14px] leading-[1.35]">
                        <p>{s.name}</p>
                        <p className="text-surface/55">{s.title}</p>
                      </div>
                    </div>
                    <Link href={s.href} className="inline-flex items-center gap-1 text-[14px] text-surface/70 underline decoration-surface/30 underline-offset-4 hover:text-surface">
                      Read case study <ArrowUpRight className="size-3.5" aria-hidden />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <figure className="mt-[clamp(12px,1.4vw,20px)] rounded-2xl border border-surface/10 p-[clamp(20px,3vw,48px)]">
            <p className="text-[12px] tracking-[0.08em] text-surface/50">{STORIES.community.label}</p>
            <blockquote className="mt-4 max-w-[980px] text-[clamp(18px,1.6vw,22px)] leading-[1.45] tracking-[-0.025em]">&ldquo;{STORIES.community.quote}&rdquo;</blockquote>
            <figcaption className="mt-6 flex items-center gap-4">
              <a href={STORIES.community.href} target="_blank" rel="noopener noreferrer" className="text-[14px] text-surface/70 underline decoration-surface/30 underline-offset-4 hover:text-surface">
                {STORIES.community.user}
              </a>
              <Image src={STORIES.community.logo} alt="Reddit" width={126} height={35} className="h-6 w-auto" />
            </figcaption>
          </figure>
        </section>

        <section id={INTEGRATIONS.id} aria-labelledby="integrations-title" className={cn(SECTION, "scroll-mt-20")}>
          <SectionHead id="integrations-title" title={INTEGRATIONS.title} description={INTEGRATIONS.description} />
          <ImageCards cards={INTEGRATIONS.cards} fit="contain" />
        </section>

        <section id={PLANS.id} aria-labelledby="plans-title" className={cn(SECTION, "scroll-mt-20")}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead id="plans-title" title={PLANS.title} description={PLANS.description} />
            <Link href={PLANS.link.href} className="text-[15px] text-surface/65 underline decoration-surface/30 underline-offset-4 hover:text-surface">
              {PLANS.link.label}
            </Link>
          </div>
          <ul className="mt-[clamp(40px,5vw,72px)] grid gap-[clamp(12px,1.4vw,20px)] lg:grid-cols-3">
            {PLANS.items.map((p) => (
              <li key={p.name} className="flex flex-col rounded-2xl bg-[#f4f4f1] p-[clamp(20px,2.4vw,32px)]">
                <h3 className="text-[clamp(22px,1.8vw,26px)] leading-[1.15] tracking-[-0.04em]">{p.name}</h3>
                <p className="mt-5 flex items-baseline gap-1.5">
                  {p.prefix && <span className="text-[15px] text-surface/55">{p.prefix}</span>}
                  <span className="text-[clamp(40px,3.6vw,52px)] leading-none tracking-[-0.05em]">{p.price}</span>
                  {p.suffix && <span className="text-[15px] text-surface/55">{p.suffix}</span>}
                </p>
                <p className={cn("mt-3", ITEM_BODY)}>{p.description}</p>
                <p className="mt-8 text-[14px] font-medium">{p.included}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-[15px] leading-[1.4] tracking-[-0.015em]">
                      <Check className="mt-0.5 size-4 flex-none text-orange" strokeWidth={2} aria-hidden />
                      {pt}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <Reviews />

        <section aria-labelledby="explore-title" className={SECTION}>
          <h2 id="explore-title" className={H2}>
            {EXPLORE.title}
          </h2>
          <div className="mt-[clamp(40px,5vw,64px)] grid gap-x-[clamp(24px,3vw,48px)] gap-y-10 md:grid-cols-3">
            {EXPLORE.groups.map((g) => (
              <div key={g.title}>
                <p className={cn(SENTENCE, "mb-3")}>{g.title}</p>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.href} className="border-t border-surface/10">
                      <a href={l.href} className="group flex items-center justify-between py-4 text-[16px] tracking-[-0.02em]">
                        <span className="group-hover:underline group-hover:decoration-surface/30 group-hover:underline-offset-4">{l.label}</span>
                        <ArrowUpRight className="size-4 text-surface/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <Faq id="faq-title" title={FAQ.title} items={FAQ.items} />

        <div className="pt-[clamp(96px,10vw,160px)]">
          <CtaBanner title={CLOSING.title} description={CLOSING.description} ctas={CLOSING.ctas} note={CLOSING.note} />
        </div>
      </main>
      <Footer />
    </>
  );
}
