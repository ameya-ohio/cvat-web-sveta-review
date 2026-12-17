import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { CtaBanner } from "@/components/cta/CtaBanner";
import { PillButton } from "@/components/PillButton";
import { LogoStrip } from "@/components/logos/LogoStrip";
import { ProductHero } from "@/components/platform/ProductHero";
import { Faq, HeroImage, ITEM_BODY, ITEM_TITLE, H2, ImageSplit, PhotoCards, SECTION, SectionHead, type FaqItem } from "@/components/services/ServiceSections";
import { ServiceSteps } from "@/components/services/ServiceSteps";
import { Reviews } from "@/components/services/Reviews";
import { cn } from "@/lib/utils";

/*
 * The Webflow "CVAT Data Annotation Solutions for <industry>" pages, kept at the URLs search engines rank
 * (the redesigned ad landing pages are the /solutions/*-ai routes). One template, four content files in
 * src/content/solutions-legacy/, extracted from the Webflow pages with their copy word for word.
 */

type Cta = { label: string; href: string };
type Data = {
  meta: { html_title: string; meta_description: string; canonical_url: string };
  hero: { title: string; description: string; image: string; enterprise: { text: string; link: Cta } };
  apps: { title: string; description: string; items: { title: string; body: string; image: string }[] };
  workflow: { title: string; description: string; steps: { title: string; points: string[]; image: string }[]; products: { title: string; body: string; href: string }[] };
  services: { title: string; description: string; ctas: Cta[]; points: string[]; image: string };
  why: { title: string; description: string; points: { title: string; body: string }[]; image: string };
  research: { title: string; items: { tag: string; title: string; body: string; href: string; source: string }[] };
  faq: FaqItem[];
  closing: { title: string; description: string; note: string };
  others: { title: string; description: string; items: { title: string; href?: string; body?: string }[] };
};

const load = (slug: string): Data => JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/content/solutions-legacy", `${slug}.json`), "utf-8"));

export function legacySolutionMetadata(slug: string): Metadata {
  const { meta } = load(slug);
  return {
    title: meta.html_title,
    description: meta.meta_description,
    alternates: { canonical: meta.canonical_url },
    openGraph: { url: meta.canonical_url, title: meta.html_title, description: meta.meta_description, siteName: "CVAT.ai" },
  };
}

const SIGNUP = { label: "Try CVAT Online", href: "https://app.cvat.ai/auth/register" };
const SALES = { label: "Talk to sales", href: "/sales" };

export function LegacySolution({ slug }: { slug: string }) {
  const d = load(slug);
  return (
    <>
      <Nav />
      <main>
        <ProductHero
          wide
          title={d.hero.title}
          description={d.hero.description}
          cta={SIGNUP}
          secondaryCta={SALES}
          footnote={
            <div className="flex flex-col items-center gap-5">
              <p className="text-[14px] tracking-[-0.01em] text-surface/55">
                {d.hero.enterprise.text}{" "}
                <Link href={d.hero.enterprise.link.href} className="text-surface underline decoration-surface/30 underline-offset-4 hover:decoration-surface">
                  {d.hero.enterprise.link.label}
                </Link>
              </p>
            </div>
          }
        >
          <HeroImage src={d.hero.image} alt="" width={1501} height={1111} />
        </ProductHero>

        <LogoStrip storiesHref="/resources/case-studies" />

        <section aria-labelledby="apps-title" className={SECTION}>
          <SectionHead id="apps-title" title={d.apps.title} description={d.apps.description} />
          <PhotoCards items={d.apps.items} columns={3} />
        </section>

        <ServiceSteps
          id="workflow-title"
          title={d.workflow.title}
          description={d.workflow.description}
          aspect="aspect-[1380/998]"
          rows={d.workflow.steps.map((s, i) => ({ id: `step-${i}`, title: `${i + 1}. ${s.title}`, items: s.points, images: [{ src: s.image, alt: s.title }] }))}
        />
        <div className="px-gutter">
          <ul className="grid gap-[clamp(12px,1.4vw,20px)] md:grid-cols-3">
            {d.workflow.products.map((p) => (
              <li key={p.title}>
                <a href={p.href} className="group flex h-full flex-col rounded-2xl bg-[#f4f4f1] p-[clamp(20px,2.4vw,32px)]">
                  <span className={cn(ITEM_TITLE, "flex items-center gap-1.5")}>
                    {p.title}
                    <ArrowUpRight className="size-4 text-surface/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                  <span className={cn("mt-2.5", ITEM_BODY)}>{p.body}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ImageSplit id="services-title" title={d.services.title} description={d.services.description} image={d.services.image}>
          <ul className="mt-8 flex flex-col">
            {d.services.points.map((p) => (
              <li key={p} className="border-t border-surface/10 py-3.5 text-[15px] leading-[1.4] tracking-[-0.015em]">
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            {d.services.ctas.map((c, i) => (
              <PillButton key={c.href} href={c.href} variant={i === 0 ? "dark" : "soft"}>
                {c.label}
              </PillButton>
            ))}
          </div>
        </ImageSplit>

        <ImageSplit id="why-title" title={d.why.title} description={d.why.description} image={d.why.image} reverse>
          <ul className="mt-8 flex flex-col">
            {d.why.points.map((p) => (
              <li key={p.title} className="border-t border-surface/10 py-5">
                <h3 className={ITEM_TITLE}>{p.title}</h3>
                <p className={cn("mt-2", ITEM_BODY)}>{p.body}</p>
              </li>
            ))}
          </ul>
        </ImageSplit>

        {d.research.items.length > 0 && (
          <section aria-labelledby="research-title" className={SECTION}>
            <h2 id="research-title" className={cn(H2, "max-w-[22ch]")}>
              {d.research.title}
            </h2>
            <ul className="mt-[clamp(40px,5vw,72px)] grid gap-[clamp(12px,1.4vw,20px)] md:grid-cols-2">
              {d.research.items.map((r) => (
                <li key={r.title}>
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col rounded-2xl border border-surface/10 p-[clamp(20px,2.4vw,32px)] transition-colors hover:border-surface/30">
                    <span className="text-[13px] tracking-[-0.01em] text-surface/50">{r.tag}</span>
                    <span className={cn("mt-3", ITEM_TITLE)}>{r.title}</span>
                    <span className={cn("mt-3 flex-1", ITEM_BODY)}>{r.body}</span>
                    <span className="mt-6 inline-flex items-center gap-1 text-[14px] text-surface/70 group-hover:text-surface">
                      Read on {r.source} <ArrowUpRight className="size-3.5" aria-hidden />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <Reviews />

        <Faq id="faq-title" title="Frequently Asked Questions" items={d.faq} />

        <div className="pt-[clamp(96px,10vw,160px)]">
          <CtaBanner title={d.closing.title} description={d.closing.description} ctas={[SIGNUP, SALES]} note={d.closing.note} />
        </div>

        <section aria-labelledby="others-title" className={cn(SECTION, "pb-[clamp(72px,8vw,120px)]")}>
          <SectionHead id="others-title" title={d.others.title} description={d.others.description} />
          <ul className="mt-[clamp(40px,5vw,64px)] grid gap-x-[clamp(24px,3vw,48px)] sm:grid-cols-2 lg:grid-cols-4">
            {d.others.items.map((o) => (
              <li key={o.title} className="border-t border-surface/10 py-4">
                {o.href ? (
                  <Link href={o.href} className="group inline-flex items-center gap-1.5 text-[16px] tracking-[-0.02em]">
                    <span className="group-hover:underline group-hover:decoration-surface/30 group-hover:underline-offset-4">{o.title}</span>
                    <ArrowUpRight className="size-3.5 text-surface/45" aria-hidden />
                  </Link>
                ) : o.body ? (
                  <p className="text-[16px] tracking-[-0.02em]">
                    {o.title}{" "}
                    <Link href="/sales" className="text-surface/60 underline decoration-surface/30 underline-offset-4 hover:text-surface">
                      {o.body}
                    </Link>
                  </p>
                ) : (
                  <span className="text-[16px] tracking-[-0.02em] text-surface/65">{o.title}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
