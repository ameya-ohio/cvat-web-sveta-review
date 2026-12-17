import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { siteMetadata } from "@/components/site/SitePage";
import { AsideLinks, LinkCards, PAGE, PageIntro } from "@/components/contact/ContactSections";
import { ITEM_TITLE } from "@/components/services/ServiceSections";
import { INTRO, LINKS, PRODUCTS } from "./content";

/* Title, description and canonical carry over from the Webflow page (src/content/site/support.json). */
export const metadata = siteMetadata("support");

/* Support: where each product's support lives (GitHub for Community, the help desk for Online). */
export default function SupportPage() {
  return (
    <>
      <Nav />
      <main>
        <section className={`${PAGE} pb-[clamp(72px,8vw,120px)]`}>
          <div className="grid gap-x-[clamp(32px,6vw,120px)] gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div>
              <PageIntro title={INTRO.title} description={INTRO.description} />
              <div className="mt-10">
                <AsideLinks items={LINKS} />
              </div>
            </div>
            <div>
              <h2 className={`${ITEM_TITLE} mb-6`}>{PRODUCTS.title}</h2>
              <LinkCards items={PRODUCTS.items} className="sm:grid-cols-1 lg:grid-cols-1" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
