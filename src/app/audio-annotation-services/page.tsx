import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { ProductHero } from "@/components/platform/ProductHero";
import { SolutionCta } from "@/components/solutions/SolutionCta";
import { siteMetadata } from "@/components/site/SitePage";
import {
  Faq,
  FormatPills,
  HeroImage,
  LogoRow,
  NumberedSteps,
  PhotoCards,
  Points,
  PricingTable,
  Resources,
  SECTION,
  SectionHead,
} from "@/components/services/ServiceSections";
import { ServiceSteps } from "@/components/services/ServiceSteps";
import { CONTACT, FAQ, HERO, INDUSTRIES, LOGOS, PRICING, PROCESS, RESOURCES, SECURITY, TASKS } from "./content";

/* Title, description and canonical carry over from the Webflow page (src/content/site/audio-annotation-services.json). */
export const metadata = siteMetadata("audio-annotation-services");

/* Audio Annotation Services: the Webflow page's copy, in the site's own components. */
export default function AudioAnnotationServicesPage() {
  return (
    <>
      <Nav />
      <main>
        <ProductHero wide title={HERO.title} description={HERO.description} cta={HERO.cta} footnote={<FormatPills formats={HERO.facts} />}>
          <HeroImage {...HERO.image} width={690} height={400} />
        </ProductHero>

        <LogoRow title={LOGOS.title} items={LOGOS.items} />

        <ServiceSteps id="tasks-title" title={TASKS.title} description={TASKS.description} rows={TASKS.rows} aspect="aspect-[655/397]" />

        <section aria-labelledby="industries-title" className={SECTION}>
          <SectionHead id="industries-title" title={INDUSTRIES.title} description={INDUSTRIES.description} />
          <PhotoCards items={INDUSTRIES.items} more={INDUSTRIES.more} />
        </section>

        <section aria-labelledby="process-title" className={SECTION}>
          <SectionHead id="process-title" title={PROCESS.title} />
          <NumberedSteps steps={PROCESS.steps} />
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
