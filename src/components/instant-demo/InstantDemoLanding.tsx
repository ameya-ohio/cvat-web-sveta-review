/* eslint-disable @next/next/no-img-element -- static SVG logos and scene photos */
import { DemoHeader } from "@/components/abx/DemoHeader";
import { Testimonials } from "@/components/abx/Testimonials";
import { Footer } from "@/components/footer/Footer";
import { H1, PAGE } from "@/components/contact/ContactSections";
import { LOGOS } from "@/components/logos/logos";
import { InstantDemoForm } from "@/components/instant-demo/InstantDemoForm";
import { G2Proof } from "@/components/G2Rating";

/* The self-serve demo landing (the ads' destination at /demo and the outreach link at /for/<company>): enter your company
   website, get the same tailored demo page the sales team sends, built on the spot by the demo agent
   (src/lib/instantDemo.ts). Built pages live at /demo/[company]. */

const STEPS = ["Type your company", "We build your demo", "Explore it on your own"];
const SCENES = ["mfg", "geo", "ag", "sen"];

export function InstantDemoLanding({ website, company }: { website?: string; company?: string }) {
  return (
    <>
      <DemoHeader cta={false} />
      <main>
        <section className={`${PAGE} pb-[clamp(56px,6vw,96px)]`}>
          {/* Phones: headline, then the form, then steps and logos, so the website box is on the first screen (most
              LinkedIn ad clicks are on phones and left in 0s, 11/19). Desktop keeps the form beside the copy. */}
          <div className="grid items-start gap-x-[clamp(32px,5vw,96px)] gap-y-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-y-0">
            <div className="lg:col-start-1 lg:row-start-1">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange/10 px-3.5 py-1.5 text-[14px] font-medium text-orange-deep">
                <span className="size-1.5 rounded-full bg-orange" />
                No meeting needed
              </span>
              <h1 className={`mt-5 ${H1}`}>See CVAT on <span className="text-orange">{company ? `data like ${company}${/s$/i.test(company) ? "'" : "'s"}.` : "data like yours."}</span></h1>
              <p className="mt-4 max-w-[520px] text-[17px] leading-[1.5] text-surface/70 sm:mt-5 sm:text-[18px]">
                {company ? `Get a live CVAT demo built for ${company}, instantly.` : "Get a live CVAT demo built for your company and your industry, instantly."}
              </p>
            </div>
            <div className="lg:col-start-1 lg:row-start-2">
              <ol className="flex lg:mt-8 flex-wrap gap-x-6 gap-y-3">
                {STEPS.map((s, i) => (
                  <li key={s} className="flex items-center gap-2.5 text-[15px]">
                    <span className="grid size-7 place-items-center rounded-full bg-surface text-[13px] font-medium text-white">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <div className="mt-10 border-t border-surface/10 pt-7">
                <p className="text-[14px] font-medium text-surface/60">Trusted by ML teams worldwide</p>
                <ul className="mt-5 grid grid-cols-3 items-center gap-x-5 gap-y-5 sm:grid-cols-4 sm:gap-x-7">
                  {LOGOS.filter((l) => !/purdue|uic/i.test(l.name)).slice(0, 8).map((l) => (
                    <li key={l.name} className="flex h-7 items-center">
                      <img src={l.src} alt={l.name} className={`w-auto max-w-full opacity-60 brightness-0 sm:max-w-[96px] ${l.size}`} />
                    </li>
                  ))}
                </ul>
                {/* G2 sits with the customer logos as one proof block (Kyle 12/4). */}
                <G2Proof className="mt-8" />
              </div>
            </div>
            <div className="row-start-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <div className="overflow-hidden rounded-2xl bg-surface">
                <div className="hidden grid-cols-4 gap-1.5 p-1.5 sm:grid">
                  {SCENES.map((s) => (
                    <img key={s} src={`/assets/abx/scenes/${s}.webp`} alt="" className="aspect-[4/3] w-full rounded-[10px] object-cover" />
                  ))}
                </div>
                <div className="bg-[radial-gradient(120%_80%_at_100%_100%,rgba(255,115,0,0.28),transparent_60%)] p-[clamp(24px,3vw,40px)]">
                  <InstantDemoForm website={website} company={company} />
                </div>
                {/* Show what they get before they type (Kyle 11/20, research: product before the ask). OH.io's own page,
                    never a prospect's. */}
                <a href="/demo/oh-io" target="_blank" rel="noreferrer" className="group flex items-center gap-4 border-t border-white/10 p-4 sm:p-5">
                  <img src="/assets/abx/example-page.webp" alt="" className="aspect-video w-28 shrink-0 rounded-md object-cover object-top ring-1 ring-white/15 sm:w-36" />
                  <span className="text-[15px] leading-[1.4] text-white/80">
                    This is what you get: a live page built for one company, with CVAT running on data like theirs.
                    <span className="mt-1 block font-medium text-orange group-hover:underline">See an example →</span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
