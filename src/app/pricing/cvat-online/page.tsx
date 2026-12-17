import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { CtaBanner } from "@/components/cta/CtaBanner";
import { siteMetadata } from "@/components/site/SitePage";
import { PlanTabs } from "@/components/pricing/PlanTabs";
import { CompareTable, EnterpriseNote, LinkedFaq, PlanCards, PricingHero } from "@/components/pricing/PricingSections";
import { CLOSING, COMPARE, FAQ, HERO, TABS } from "./content";

/* Title, description and canonical carry over from the Webflow page (src/content/site/pricing-cvat-online.json). */
export const metadata = siteMetadata("pricing-cvat-online");

/* CVAT Online pricing: the Team / Solo switch (plans and comparison table for each, as on the old page), the billing FAQ, then the closer. */
export default function PricingCvatOnlinePage() {
  return (
    <>
      <Nav />
      <main>
        <section aria-label="Plans" className="bg-white px-gutter text-surface">
          <PricingHero title={HERO.title} />
          <PlanTabs
            panels={TABS.map((t) => ({
              id: t.id,
              label: t.label,
              node: (
                <>
                  <PlanCards plans={t.plans} />
                  {"enterprise" in t && <EnterpriseNote {...t.enterprise} />}
                  <CompareTable id={`compare-${t.id}`} data={COMPARE[t.id]} flush />
                </>
              ),
            }))}
          />
        </section>

        <LinkedFaq id="faq-title" title={FAQ.title} items={FAQ.items} />

        <div className="pt-[clamp(96px,10vw,160px)]">
          <CtaBanner title={CLOSING.title} description={CLOSING.description} ctas={CLOSING.ctas} note={CLOSING.note} />
        </div>
      </main>
      <Footer />
    </>
  );
}

