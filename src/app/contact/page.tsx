import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { CtaBanner } from "@/components/cta/CtaBanner";
import { siteMetadata } from "@/components/site/SitePage";
import { LinkCards, PAGE, PageIntro } from "@/components/contact/ContactSections";
import { CARDS, CLOSING, INTRO } from "./content";

/* Title, description and canonical carry over from the Webflow page (src/content/site/contact.json). */
export const metadata = siteMetadata("contact");

/* Contact: where to go for sales, general inquiries, support, resources, the community and the docs. */
export default function ContactPage() {
  return (
    <>
      <Nav />
      <main>
        <section className={PAGE}>
          <PageIntro title={INTRO.title} description={INTRO.description} />
          <LinkCards items={CARDS} className="mt-[clamp(40px,5vw,72px)]" />
        </section>
        <div className="pt-[clamp(96px,10vw,160px)]">
          <CtaBanner title={CLOSING.title} description={CLOSING.description} ctas={CLOSING.ctas} note={CLOSING.note} />
        </div>
      </main>
      <Footer />
    </>
  );
}
