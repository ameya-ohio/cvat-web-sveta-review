import Image from "next/image";
import { Check } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { LogoStrip } from "@/components/logos/LogoStrip";
import { ProductHero } from "@/components/platform/ProductHero";
import { siteMetadata } from "@/components/site/SitePage";
import { CompareTable, EnterpriseCta } from "@/components/pricing/PricingSections";
import { Faq, H2, ITEM_BODY, ITEM_TITLE, ImageBlocks, ImageCards, ImageSplit, SECTION, SENTENCE, SectionHead } from "@/components/services/ServiceSections";
import { cn } from "@/lib/utils";
import { CLOSING, DEPLOYMENT, FAQ, HERO, INTEGRATION, MODELS, OPEN_SOURCE, PLANS, PRODUCTS, SECURITY, SERVICES, SUITE, SUPPORT } from "./content";

/* Title, description and canonical carry over from the Webflow page (src/content/site/enterprise.json). */
export const metadata = siteMetadata("enterprise");

const dot = <span aria-hidden className="mt-[0.5em] size-1.5 flex-none rounded-full bg-orange" />;

/* CVAT Enterprise: the Webflow page's copy, in the site's own components. */
export default function EnterprisePage() {
  return (
    <>
      <Nav />
      <main>
        <ProductHero wide title={HERO.title} description={HERO.description} cta={HERO.cta} secondaryCta={HERO.secondary}>
          <ul className="mx-auto grid max-w-[1040px] gap-[clamp(8px,1vw,14px)] sm:grid-cols-2 lg:grid-cols-4">
            {HERO.points.map((p) => (
              <li key={p.text} className="flex flex-col gap-6 rounded-[10px] bg-white p-5 shadow-[0_24px_60px_-36px_rgba(0,0,0,0.45)]">
                <Image src={p.icon} alt="" width={40} height={40} className="size-10" />
                <span className="text-[15px] leading-[1.4] tracking-[-0.015em]">{p.text}</span>
              </li>
            ))}
          </ul>
        </ProductHero>

        <LogoStrip storiesHref="/resources/case-studies" />

        <section aria-labelledby="suite-title" className={SECTION}>
          <SectionHead id="suite-title" title={SUITE.title} description={SUITE.description} />
          <ImageCards cards={SUITE.cards} columns={4} />
        </section>

        <section aria-labelledby="deployment-title" className={SECTION}>
          <SectionHead id="deployment-title" title={DEPLOYMENT.title} description={DEPLOYMENT.description} />
          <ImageBlocks blocks={DEPLOYMENT.blocks} />
        </section>

        <section aria-labelledby="security-title" className={SECTION}>
          <SectionHead id="security-title" title={SECURITY.title} description={SECURITY.description} />
          <ImageBlocks blocks={SECURITY.blocks} />
        </section>

        <ImageSplit id="models-title" title={MODELS.title} description={MODELS.description} image={MODELS.image} fit="contain">
          <ul className="mt-8 flex flex-col">
            {MODELS.points.map((p) => (
              <li key={p.title} className="border-t border-surface/10 py-5">
                <h3 className={ITEM_TITLE}>{p.title}</h3>
                <p className={cn("mt-2", ITEM_BODY)}>{p.body}</p>
              </li>
            ))}
          </ul>
        </ImageSplit>

        <section aria-labelledby="integration-title" className={SECTION}>
          <SectionHead id="integration-title" title={INTEGRATION.title} description={INTEGRATION.description} />
          <ImageBlocks blocks={INTEGRATION.blocks} />
        </section>

        <section aria-label="Support and open source" className={SECTION}>
          <div className="grid gap-x-[clamp(32px,6vw,120px)] gap-y-16 lg:grid-cols-2">
            {[SUPPORT, OPEN_SOURCE].map((b, i) => (
              <div key={b.title}>
                <h2 id={`proof-${i}`} className={H2}>
                  {b.title}
                </h2>
                <p className={cn("mt-6 max-w-[520px]", SENTENCE)}>{b.description}</p>
                <ul className="mt-8 flex flex-col">
                  {b.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 border-t border-surface/10 py-4 text-[15px] leading-[1.4] tracking-[-0.015em]">
                      {dot}
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id={PLANS.id} aria-labelledby="plans-title" className={cn(SECTION, "scroll-mt-20")}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead id="plans-title" title={PLANS.title} description={PLANS.description} />
            <a href={PLANS.link.href} className="text-[15px] text-surface/65 underline decoration-surface/30 underline-offset-4 hover:text-surface">
              {PLANS.link.label}
            </a>
          </div>
          <ul className="mt-[clamp(40px,5vw,72px)] grid gap-[clamp(12px,1.4vw,20px)] lg:grid-cols-3">
            {PLANS.items.map((p) => (
              <li key={p.name} className="flex flex-col rounded-2xl bg-[#f4f4f1] p-[clamp(20px,2.4vw,32px)]">
                <h3 className="text-[clamp(22px,1.8vw,26px)] leading-[1.15] tracking-[-0.04em]">{p.name}</h3>
                <p className={cn("mt-2.5", ITEM_BODY)}>{p.description}</p>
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

        <section aria-labelledby="services-title" className={SECTION}>
          <SectionHead id="services-title" title={SERVICES.title} description={SERVICES.description} />
          <ul className="mt-[clamp(40px,5vw,72px)] grid gap-[clamp(12px,1.4vw,20px)] md:grid-cols-2">
            {SERVICES.items.map((s) => (
              <li key={s.title} className="flex flex-col rounded-2xl border border-surface/10 p-[clamp(20px,2.4vw,32px)]">
                <h3 className={ITEM_TITLE}>{s.title}</h3>
                <div className={cn("mt-2.5", ITEM_BODY)}>
                  {s.body.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                </div>
                <ul className="mt-5 flex flex-col gap-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[15px] leading-[1.4] tracking-[-0.015em]">
                      {dot}
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <a
                    href={s.cta.href}
                    className="inline-flex h-10 items-center rounded-full bg-surface px-5 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
                  >
                    {s.cta.label}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <CompareTable id="products-title" title={PRODUCTS.title} description={PRODUCTS.description} data={PRODUCTS.table} />

        <Faq id="faq-title" title={FAQ.title} items={FAQ.items} />

        <EnterpriseCta title={CLOSING.title} cta={CLOSING.cta} points={CLOSING.points} />
      </main>
      <Footer />
    </>
  );
}
