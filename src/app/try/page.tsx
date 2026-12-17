import type { Metadata } from "next";
import { Check } from "lucide-react";
import { DemoHeader } from "@/components/abx/DemoHeader";
import { Testimonials } from "@/components/abx/Testimonials";
import { Footer } from "@/components/footer/Footer";
import { H1, PAGE } from "@/components/contact/ContactSections";
import { PillButton } from "@/components/PillButton";
import { InstantDemoForm } from "@/components/instant-demo/InstantDemoForm";
import { TryDemo } from "@/components/instant-demo/TryDemo";
import { TRY_SCENES } from "@/components/instant-demo/tryScenes";
import { githubStars, starsLabel } from "@/lib/github-stars";
import { G2Proof } from "@/components/G2Rating";

/* Google Search landing, test variant (Kyle 11/19): product first, form second. Search clicks are people comparing
   tools, so they click through CVAT on the spot (no wait, no form), then get one built on their data or book time.
   ?for= matches the ad group (brand, category, competitor, service; brand = people searching "cvat", mostly
   open source users, Kyle 11/20) and ?scene= picks the opening demo. Not linked from any
   ad until Kyle approves; noindex like the rest of go.cvat.ai. Ad rules: no competitor names, numbers only from
   cvat.ai or case studies, no prices, "Request demo" style CTAs, never "Start free". */

export const metadata: Metadata = {
  title: "Try CVAT on data like yours",
  description: "Click through CVAT on images, video and 3D data like yours, right now. Then get a live demo built for your company.",
};

const HEROES = {
  category: {
    title: <>The data annotation platform <span className="text-orange">ML teams already use.</span></>,
    sub: "Label images, video, 3D point clouds and audio, with AI doing the first pass. Try it right here, no sign-up.",
  },
  competitor: {
    title: <>Comparing labeling tools? <span className="text-orange">Try CVAT first.</span></>,
    sub: "Click through CVAT on data like yours, right here. Self-hosted or cloud, with no lock-in.",
  },
  brand: {
    title: <>Already run CVAT? <span className="text-orange">See what Enterprise adds.</span></>,
    sub: "SSO, audit trails, on-prem support and AI labeling at scale, on the CVAT your team already knows. Click through it here.",
  },
  service: {
    title: <>Label it yourself, <span className="text-orange">or hand it to our team.</span></>,
    sub: "Use the CVAT platform with AI-assisted labeling, and bring in our labeling team when the volume spikes.",
  },
} as const;

const WHY = [
  { title: "Runs where your data lives", body: "Self-hosted on your own servers, air-gapped if needed, or in our cloud. Your data never has to leave your network." },
  { title: "AI does the first pass", body: "SAM and your own models pre-label frames. Annotators fix the misses instead of drawing every box by hand." },
  { title: "Quality you can measure", body: "Assign, review and score work against Ground Truth sets, so labels stay consistent as the team grows." },
  { title: "Every data type, every format", body: "Images, video, 3D point clouds and audio in one tool. Export straight to the formats your models train on." },
];

const FAQ = [
  { q: "Can we run it on our own servers?", a: "Yes. CVAT Enterprise runs fully on-premises, including air-gapped setups, with SSO and audit trails." },
  { q: "How fast can my team start?", a: "Today. Type your company above and we build a live demo for your company in a few minutes, no meeting needed." },
  { q: "What does it cost?", a: "It depends on seats and how you deploy. Book time with our team and we will put a quote together for you." },
];
/* The labeling team is only offered where the ads offer it (the Labeling Service ad group). */
const FAQ_SERVICE = { q: "Can you label the data for us?", a: "Yes. Our labeling team works inside CVAT, so you can review their work in the same tool you use." };

type Props = { searchParams: Promise<{ for?: string; scene?: string }> };

export default async function TryPage({ searchParams }: Props) {
  const sp = await searchParams;
  const variant = sp.for && sp.for in HEROES ? (sp.for as keyof typeof HEROES) : "category";
  const hero = HEROES[variant];
  const faq = variant === "service" ? [...FAQ, FAQ_SERVICE] : FAQ;
  const scene = TRY_SCENES.find((s) => s.key === sp.scene)?.key ?? TRY_SCENES[0].key;
  const stars = starsLabel(await githubStars());
  return (
    <>
      <DemoHeader />
      <main>
        <section className={`${PAGE} pb-0`}>
          <div className="mx-auto max-w-[880px] text-center">
            <h1 className={H1}>{hero.title}</h1>
            <p className="mx-auto mt-5 max-w-[620px] text-[17px] leading-[1.5] text-surface/70 sm:text-[18px]">{hero.sub}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <PillButton href="#demo">Try it now</PillButton>
              <PillButton href="#build" variant="outline">Get a demo built for you</PillButton>
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-surface/60">
              {["2.8M+ Docker downloads", `${stars} GitHub stars`].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="size-4 text-orange" strokeWidth={2.5} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
            <G2Proof className="mt-8" />
          </div>
        </section>

        <TryDemo initial={scene} />

        <section id="build" className="bg-surface px-gutter py-[clamp(64px,7vw,104px)] text-white">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            <div>
              <p className="text-[14px] font-medium tracking-[0.12em] text-orange uppercase">Your data next</p>
              <h2 className="mt-3 text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em] text-balance">
                Get a live demo built for your company
              </h2>
              <p className="mt-4 max-w-[480px] text-[17px] leading-[1.5] text-white/70">
                Type your company name. We read its site, pick the data closest to yours and build your own page to click through. No meeting needed.
              </p>
              <p className="mt-6 text-[15px] text-white/60">
                Rather talk it through? <a href="/sales" className="font-medium text-white underline underline-offset-4">Book time with our team</a>
              </p>
            </div>
            <div className="rounded-2xl bg-white/[0.04] p-[clamp(24px,3vw,40px)] ring-1 ring-white/10">
              <InstantDemoForm />
            </div>
          </div>
        </section>

        <section className="bg-white px-gutter py-[clamp(64px,7vw,104px)] text-surface">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="max-w-[640px] text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em] text-balance">Why teams pick CVAT</h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WHY.map((w) => (
                <li key={w.title} className="rounded-2xl bg-[#f6f6f3] p-6">
                  <h3 className="text-[18px] font-medium tracking-[-0.02em]">{w.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.5] text-surface/65">{w.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Testimonials />

        <section className="bg-white px-gutter pb-[clamp(64px,7vw,104px)] text-surface">
          <div className="mx-auto max-w-[880px]">
            <h2 className="text-[clamp(28px,2.6vw,40px)] leading-[1.1] tracking-[-0.04em]">Questions</h2>
            <dl className="mt-6 divide-y divide-surface/10 border-y border-surface/10">
              {faq.map((f) => (
                <div key={f.q} className="py-5">
                  <dt className="text-[17px] font-medium">{f.q}</dt>
                  <dd className="mt-1.5 text-[15px] leading-[1.5] text-surface/65">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
