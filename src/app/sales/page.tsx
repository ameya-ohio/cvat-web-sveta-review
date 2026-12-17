/* eslint-disable @next/next/no-img-element -- static SVG logos */
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { siteMetadata } from "@/components/site/SitePage";
import { HubSpotForm } from "@/components/site/HubSpotForm";
import { AsideLinks, FormLayout, PAGE, PageIntro } from "@/components/contact/ContactSections";
import { ITEM_BODY, ITEM_TITLE } from "@/components/services/ServiceSections";
import { LOGOS } from "@/components/logos/logos";
import { renderInline } from "@/lib/markdown";
import { FORM, INTRO, LOGOS_TITLE, OFFERS, PRESELECT, SUPPORT } from "./content";

/* Title, description and canonical carry over from the Webflow page (src/content/site/sales.json). */
export const metadata = siteMetadata("sales");

/* Talk to sales: what sales can help with, customer logos, and the sales form (HubSpot). */
export default function SalesPage() {
  return (
    <>
      <Nav />
      <main>
        <section className={`${PAGE} pb-[clamp(72px,8vw,120px)]`}>
          <FormLayout
            aside={
              <>
                <PageIntro title={INTRO.title} />
                <ul className="mt-10 flex flex-col">
                  {OFFERS.map((o) => (
                    <li key={o.title} className="border-t border-surface/10 py-6">
                      <h2 className={ITEM_TITLE}>{o.title}</h2>
                      <p className={`mt-2.5 max-w-[460px] ${ITEM_BODY}`}>{o.body}</p>
                    </li>
                  ))}
                </ul>
                <AsideLinks items={[SUPPORT]} />
                <div className="mt-12">
                  <p className="text-[15px] font-medium">{LOGOS_TITLE}</p>
                  <ul className="mt-6 grid grid-cols-3 items-center gap-x-8 gap-y-7 sm:grid-cols-4">
                    {LOGOS.map((l) => (
                      <li key={l.name} className="flex h-8 items-center">
                        <img src={l.src} alt={l.name} className={`w-auto max-w-[110px] opacity-60 brightness-0 ${l.size}`} />
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            }
            form={
              <>
                <span id="enterprise" className="block scroll-mt-28" />
                <span id="services" className="block scroll-mt-28" />
                <HubSpotForm formKey="sales" fields={FORM.fields} submit={FORM.submit} success={FORM.success} preselect={PRESELECT} />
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
