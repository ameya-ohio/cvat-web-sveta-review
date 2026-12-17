import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { siteMetadata } from "@/components/site/SitePage";
import { CompareTable, EnterpriseCta, PlanCards, PricingHero } from "@/components/pricing/PricingSections";
import { CLOSING, COMPARE, COMPARE_TITLE, HERO, PLANS } from "./content";

/* Title, description and canonical carry over from the Webflow page (src/content/site/pricing-enterprise.json). */
export const metadata = siteMetadata("pricing-enterprise");

/* CVAT Enterprise pricing: the three plans, the full comparison, then the enterprise closer. */
export default function PricingEnterprisePage() {
  return (
    <>
      <Nav />
      <main>
        <section aria-label="Plans" className="bg-white px-gutter text-surface">
          <PricingHero title={HERO.title} />
          <PlanCards plans={PLANS} columns={3} />
        </section>
        <CompareTable id="compare-title" title={COMPARE_TITLE} data={COMPARE} />
        <EnterpriseCta title={CLOSING.title} cta={CLOSING.cta} points={CLOSING.points} />
      </main>
      <Footer />
    </>
  );
}
