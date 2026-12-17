import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { siteMetadata } from "@/components/site/SitePage";
import { PAGE, PageIntro } from "@/components/contact/ContactSections";
import { H2, SENTENCE } from "@/components/services/ServiceSections";
import { INTRO, MEDIA } from "./content";

/* Title, description and canonical carry over from the Webflow page (src/content/site/press.json). */
export const metadata = siteMetadata("press");

/* Press: the coverage list (empty on the Webflow site too). */
export default function PressPage() {
  return (
    <>
      <Nav />
      <main>
        <section className={`${PAGE} pb-[clamp(72px,8vw,120px)]`}>
          <PageIntro title={INTRO.title} />
          <div className="mt-[clamp(56px,7vw,112px)] border-t border-surface/10 pt-10">
            <h2 className={H2}>{MEDIA.title}</h2>
            <p className={`mt-6 ${SENTENCE}`}>{MEDIA.empty}</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
