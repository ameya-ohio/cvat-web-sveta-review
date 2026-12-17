import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { siteMetadata } from "@/components/site/SitePage";
import { HubSpotForm } from "@/components/site/HubSpotForm";
import { AsideLinks, FormLayout, PAGE, PageIntro } from "@/components/contact/ContactSections";
import { renderInline } from "@/lib/markdown";
import { FORM, INTRO, LINKS } from "./content";

/* Title, description and canonical carry over from the Webflow page (src/content/site/general.json). */
export const metadata = siteMetadata("general");

/* General inquiries: partnerships, media and investors, with the general form (HubSpot). */
export default function GeneralPage() {
  return (
    <>
      <Nav />
      <main>
        <section className={`${PAGE} pb-[clamp(72px,8vw,120px)]`}>
          <FormLayout
            aside={
              <>
                <PageIntro title={INTRO.title} description={INTRO.description} />
                <div className="mt-10">
                  <AsideLinks items={LINKS} />
                </div>
              </>
            }
            form={
              <>
                <HubSpotForm formKey="general" fields={FORM.fields} submit={FORM.submit} success={FORM.success} />
                <p className="mt-5 text-[13px] leading-[1.5] text-surface/55 [&_a]:underline" dangerouslySetInnerHTML={{ __html: renderInline(FORM.note) }} />
              </>
            }
          />
        </section>
      </main>
      <Footer />
    </>
  );
}
