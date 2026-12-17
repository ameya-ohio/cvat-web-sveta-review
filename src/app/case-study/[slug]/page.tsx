import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/content/kit";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { BrandGradient } from "@/components/brand/BrandGradient";
import { FRAME } from "@/components/article/frame";
import "@/components/blog/blog.css";
import { CASE_STUDIES_PATH } from "@/components/content/case-studies";
import { caseStudies } from "@/lib/content";
import { noTrailing } from "@/lib/markdown";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.all().map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = caseStudies.get((await params).slug);
  if (!c) return {};
  const { meta } = c;
  return {
    title: meta.html_title,
    description: meta.meta_description,
    alternates: { canonical: noTrailing(meta.canonical_url) },
    openGraph: {
      type: "article",
      url: noTrailing(meta.canonical_url),
      title: meta.title,
      description: meta.meta_description,
      siteName: "CVAT.ai",
      ...(meta.hero_image ? { images: [{ url: meta.hero_image, width: meta.hero_width, height: meta.hero_height }] } : {}),
    },
  };
}

/* Modeled on a classic customer-story layout: a tinted header band with the
   headline and three summary tiles, then a sticky fact sheet beside the story,
   which opens on the customer's quote. Type follows the article template. */

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-surface/10 py-3.5 first:border-t-0 first:pt-0 last:pb-0">
      <dt className="text-[11px] font-light text-surface/50">{label}</dt>
      <dd className="mt-1 text-[13px] leading-[1.55] font-light text-surface/85">{children}</dd>
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <span className="flex flex-wrap gap-1.5">
      {items.map((i) => (
        <span key={i} className="rounded-full bg-paper px-2.5 py-0.5 text-[12px] font-light text-surface/75">
          {i}
        </span>
      ))}
    </span>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const c = caseStudies.get((await params).slug);
  if (!c) notFound();
  const { meta } = c;
  // Header tiles: what the customer does and what they run, pulled out of the fact sheet.
  const tiles: { label: string; body: ReactNode }[] = [
    ...(meta.industry.length ? [{ label: "Industry", body: <Chips items={meta.industry} /> }] : []),
    ...(meta.use_case ? [{ label: "Use case", body: meta.use_case }] : []),
    ...(meta.stack.length ? [{ label: "In the stack", body: <Chips items={meta.stack} /> }] : []),
  ];
  const quoteBy = meta.quote?.by || meta.conversation.name;
  const quoteRole = meta.quote?.by ? meta.quote.role : meta.conversation.role;
  const photo = !meta.quote?.by || meta.quote.by.trim() === meta.conversation.name.trim() ? meta.conversation.photo : "";

  const facts = (
    <div className="rounded-[14px] border border-surface/10 bg-white p-6">
      {meta.logo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={meta.logo} alt={meta.customer} className="mb-6 h-7 w-auto max-w-[160px] object-contain" />
      )}
      <dl>
        {meta.about && <Fact label="About">{meta.about}</Fact>}
        {meta.customer && <Fact label="Customer">{meta.customer}</Fact>}
        {meta.website && (
          <Fact label="Website">
            <a href={meta.website} target="_blank" rel="noopener" className="underline decoration-surface/25 underline-offset-2 hover:decoration-surface">
              {meta.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
            </a>
          </Fact>
        )}
        {meta.headquarters && (
          <Fact label="Headquarters">
            <span className="inline-flex items-center gap-2">
              {meta.flag && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={meta.flag} alt="" className="size-4" />
              )}
              {meta.headquarters}
            </span>
          </Fact>
        )}
      </dl>
    </div>
  );

  return (
    <>
      <Nav tone="tinted" />
      <main>
        {/* Header band: headline, industry / use case / stack tiles, image */}
        <header className="bg-sand pt-[clamp(24px,3vw,40px)] pb-[clamp(40px,5vw,64px)]">
          <div className={`${FRAME} grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-20`}>
            <div className="flex min-w-0 flex-col">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] font-light text-surface/55">
                  <li>
                    <Link href={CASE_STUDIES_PATH} className="hover:text-surface">
                      Case studies
                    </Link>
                  </li>
                  {meta.industry[0] && (
                    <li className="flex items-center gap-2">
                      <span aria-hidden className="text-surface/30">
                        ›
                      </span>
                      {meta.categories[0] ? (
                        <Link href={`/resources/case-studies-category/${meta.categories[0]}`} className="hover:text-surface">
                          {meta.industry[0]}
                        </Link>
                      ) : (
                        <span>{meta.industry[0]}</span>
                      )}
                    </li>
                  )}
                </ol>
              </nav>
              <h1 className="mt-6 max-w-[760px] text-[30px] leading-[1.2] font-normal tracking-[-0.01em] text-balance">{meta.title}</h1>
              {tiles.length > 0 && (
                <ul className="mt-8 grid gap-3 sm:grid-cols-3">
                  {tiles.map((t) => (
                    <li key={t.label} className="rounded-[12px] border border-surface/10 bg-white/70 p-4">
                      <p className="text-[11px] font-light text-surface/50">{t.label}</p>
                      <div className="mt-1.5 text-[13px] leading-[1.5] font-light text-surface/85">{t.body}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {meta.hero_image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={meta.hero_image}
                alt={meta.title}
                width={meta.hero_width ?? 1200}
                height={meta.hero_height ?? 600}
                className="h-auto w-full max-w-[560px] justify-self-end rounded-[14px] bg-paper"
              />
            )}
          </div>
        </header>

        {/* Fact sheet | story */}
        <div className="pt-[clamp(40px,5vw,72px)] pb-[clamp(56px,7vw,104px)]">
          <div className={`${FRAME} grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-[clamp(48px,7vw,120px)] xl:grid-cols-[280px_minmax(0,1fr)]`}>
            <aside className="order-2 lg:order-1">
              <div className="lg:sticky lg:top-[120px]">{facts}</div>
            </aside>

            <article className="order-1 w-full max-w-[720px] min-w-0 lg:order-2">
              {meta.quote && (
                <BrandGradient seed={301} palette="Ocean Mist" composition="haze" className="mb-12 overflow-hidden rounded-[16px]">
                  <figure className="relative p-[clamp(24px,3vw,36px)] text-surface">
                    <blockquote className="text-[20px] leading-[1.45] font-light tracking-[-0.005em] text-balance">&ldquo;{meta.quote.text}&rdquo;</blockquote>
                    {quoteBy && (
                      <figcaption className="mt-5 flex items-center gap-3">
                        {photo && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={photo} alt="" className="size-10 rounded-full object-cover" />
                        )}
                        <span className="text-[13px] leading-[1.4] font-light">
                          <span className="block text-surface">{quoteBy}</span>
                          {quoteRole && <span className="block text-surface/60">{quoteRole}</span>}
                        </span>
                      </figcaption>
                    )}
                  </figure>
                </BrandGradient>
              )}
              <div className="blog-prose article-prose case-prose" dangerouslySetInnerHTML={{ __html: c.html }} />
            </article>
          </div>
        </div>

        {/* Closing call to action, as on the Webflow page */}
        <section className="bg-surface px-gutter py-[clamp(56px,8vw,104px)] text-white">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[640px]">
              <h2 className="text-[clamp(26px,2.8vw,36px)] leading-[1.15] font-normal tracking-[-0.02em] text-balance">
                Building a vision AI product that needs custom training data?
              </h2>
              <p className="mt-4 text-[15px] leading-[1.6] font-light text-white/70">
                Explore CVAT Online for cloud-based annotation, CVAT Enterprise for self-hosted deployments, or our Labeling Services for fully managed annotation.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="https://app.cvat.ai/auth/register" className="inline-flex h-11 items-center rounded-full bg-white px-6 text-[15px] font-light text-surface transition-opacity hover:opacity-90">
                Try CVAT Online
              </a>
              <Link href="/sales" className="inline-flex h-11 items-center rounded-full border border-white/30 px-6 text-[15px] font-light text-white transition-colors hover:border-white">
                Talk to sales
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd data={c.schema} />
    </>
  );
}
