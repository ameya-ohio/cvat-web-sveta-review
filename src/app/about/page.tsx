import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { CtaBanner } from "@/components/cta/CtaBanner";
import { LogoStrip } from "@/components/logos/LogoStrip";
import { ProductHero } from "@/components/platform/ProductHero";
import { siteMetadata } from "@/components/site/SitePage";
import { HeroImage, Points, SECTION, SectionHead } from "@/components/services/ServiceSections";
import { Contact, Mission, Team, Timeline } from "@/components/about/AboutSections";
import { CLOSING, HERO, HISTORY, LINKS, MISSION, OFFICES, TEAM, VALUES } from "./content";

/* Title, description and canonical carry over from the Webflow page (src/content/site/about.json). */
export const metadata = siteMetadata("about");

/* About: the Webflow page's copy, in the site's own components. */
export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <ProductHero wide title={HERO.title} cta={HERO.cta}>
          <HeroImage {...HERO.image} />
        </ProductHero>

        <LogoStrip storiesHref="/resources/case-studies" />

        <Timeline id="history-title" title={HISTORY.title} events={HISTORY.events} />

        <Mission id="mission-title" title={MISSION.title} body={MISSION.body} image={MISSION.image} />

        <section aria-labelledby="values-title" className={SECTION}>
          <SectionHead id="values-title" title={VALUES.title} />
          <Points points={VALUES.points} />
        </section>

        <Team id="team-title" title={TEAM.title} founders={TEAM.founders} members={TEAM.members} community={TEAM.community} />

        <Contact id="address-title" title={OFFICES.title} offices={OFFICES.items} links={LINKS} />

        <div className="pt-[clamp(96px,10vw,160px)]">
          <CtaBanner title={CLOSING.title} description={CLOSING.description} ctas={CLOSING.ctas} note={CLOSING.note} />
        </div>
      </main>
      <Footer />
    </>
  );
}
