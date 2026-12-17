import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { LogoStrip } from "@/components/logos/LogoStrip";
import { ProductHero } from "@/components/platform/ProductHero";
import { SolutionCta } from "@/components/solutions/SolutionCta";
import { siteMetadata } from "@/components/site/SitePage";
import {
  Faq,
  FormatPills,
  HeroCollage,
  ImageCards,
  IndustryGrid,
  Points,
  PricingTable,
  Resources,
  SECTION,
  SectionHead,
} from "@/components/services/ServiceSections";
import { ServiceSteps } from "@/components/services/ServiceSteps";
import { CONTACT, EXPERT, FAQ, HERO, INDUSTRIES, PRICING, PROCESS, QUALITY, RESOURCES, SECURITY, TASKS, WHY } from "./content";

/* Title, description and canonical carry over from the Webflow page (src/content/site/annotation-services.json). */
export const metadata = siteMetadata("annotation-services");

/* Computer Vision Annotation Services: the Webflow page's copy, in the site's own components. */
export default function AnnotationServicesPage() {
  return (
    <>
      <Nav />
      <main>
        <ProductHero wide title={HERO.title} description={HERO.description} cta={HERO.cta} footnote={<FormatPills label={HERO.formatsLabel} formats={HERO.formats} />}>
          <HeroCollage tiles={HERO.tiles} />
        </ProductHero>

        <LogoStrip storiesHref="/resources/case-studies" />

        <section aria-labelledby="why-title" className={SECTION}>
          <SectionHead id="why-title" title={WHY.title} description={WHY.description} />
          <ImageCards cards={WHY.cards} />
        </section>

        <ServiceSteps id="tasks-title" title={TASKS.title} description={TASKS.description} rows={TASKS.rows} />

        <section aria-labelledby="expert-title" className={SECTION}>
          <SectionHead id="expert-title" title={EXPERT.title} />
          <Points points={EXPERT.points} />
        </section>

        <section aria-labelledby="industries-title" className={SECTION}>
          <SectionHead id="industries-title" title={INDUSTRIES.title} description={INDUSTRIES.description} />
          <IndustryGrid items={INDUSTRIES.items} more={INDUSTRIES.more} />
        </section>

        <ServiceSteps
          id="process-title"
          title={PROCESS.title}
          aspect="aspect-[1350/830]"
          rows={PROCESS.steps.map((s) => ({ id: s.id, title: s.title, body: s.body, images: [s.image], fit: "cover" as const }))}
        />

        <section aria-labelledby="quality-title" className={SECTION}>
          <SectionHead id="quality-title" title={QUALITY.title} description={QUALITY.description} />
          <ImageCards cards={QUALITY.cards} />
        </section>

        <section aria-labelledby="security-title" className={SECTION}>
          <SectionHead id="security-title" title={SECURITY.title} description={SECURITY.description} />
          <Points points={SECURITY.points} />
        </section>

        <section aria-labelledby="pricing-title" className={SECTION}>
          <SectionHead id="pricing-title" title={PRICING.title} description={PRICING.description} />
          <PricingTable modelsLabel={PRICING.modelsLabel} models={PRICING.models} columns={PRICING.columns} rows={PRICING.rows} cta={PRICING.cta} />
        </section>

        <div className="pt-[clamp(96px,10vw,160px)]">
          <SolutionCta title={CONTACT.title} points={CONTACT.points} cta={CONTACT.cta} image={{ ...CONTACT.image, position: "object-[30%_50%]" }} />
        </div>

        <Faq id="faq-title" title={FAQ.title} items={FAQ.items} />

        <Resources id="resources-title" title={RESOURCES.title} more={RESOURCES.more} posts={RESOURCES.posts} />

      </main>
      <Footer />
    </>
  );
}
