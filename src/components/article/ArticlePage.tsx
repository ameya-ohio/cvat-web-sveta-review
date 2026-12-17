import type { ReactNode } from "react";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { ContentFooter } from "./ContentFooter";
import { SideRail, TocRail, type RailItem, type TocHeading } from "./ArticleRails";
import "@/components/blog/blog.css";

/*
 * The page template for editorial content: blog posts and changelog entries
 * (Monthly Digest and Feature Highlights). A tinted header band that the nav
 * blends into (breadcrumbs, title, byline, header image), then three columns
 * (table of contents, article, subscribe and recommendations), a
 * "Recommended for you" row and the content footer.
 */

export interface Crumb {
  label: string;
  href?: string;
}

export interface Recommendation {
  href: string;
  title: string;
  image?: string;
  eyebrow?: string;
  date?: string;
}

import { FRAME } from "./frame";

export function ArticlePage({
  crumbs,
  title,
  byline,
  extra,
  hero,
  html,
  headings,
  schema,
  recommended,
}: {
  crumbs: Crumb[];
  title: string;
  /** Author, date and reading time, already joined. */
  byline: ReactNode;
  /** Anything under the byline, e.g. product availability. */
  extra?: ReactNode;
  hero?: { src: string; alt: string; width?: number; height?: number };
  html: string;
  headings: TocHeading[];
  schema: unknown;
  recommended: Recommendation[];
}) {
  const rail: RailItem[] = recommended.slice(0, 3).map((r) => ({ href: r.href, title: r.title, ...(r.eyebrow ? { eyebrow: r.eyebrow } : {}) }));
  return (
    <>
      <Nav tone="tinted" />
      <main>
        {/* Header band */}
        <header className="bg-sand pt-[clamp(24px,3vw,40px)] pb-[clamp(40px,5vw,64px)]">
          <div className={`${FRAME} grid items-center gap-10 ${hero ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-20" : ""}`}>
            <div className="flex min-w-0 flex-col">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] font-light text-surface/55">
                  {crumbs.map((c, i) => (
                    <li key={`${c.label}-${i}`} className="flex items-center gap-2">
                      {i > 0 && (
                        <span aria-hidden className="text-surface/30">
                          ›
                        </span>
                      )}
                      {c.href ? (
                        <Link href={c.href} className="hover:text-surface">
                          {c.label}
                        </Link>
                      ) : (
                        <span className="text-surface/80">{c.label}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
              <h1 id="article-title" className="mt-6 max-w-[760px] text-[30px] leading-[1.2] font-normal tracking-[-0.01em] text-balance">
                {title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-light text-surface/60">{byline}</div>
              {extra}
            </div>
            {hero && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={hero.src}
                alt={hero.alt}
                width={hero.width ?? 1200}
                height={hero.height ?? 600}
                className="h-auto w-full max-w-[620px] justify-self-end rounded-[14px] bg-paper"
              />
            )}
          </div>
        </header>

        {/* Body: contents | article | subscribe + recommendations */}
        <div className="pt-[clamp(40px,5vw,72px)] pb-[clamp(56px,7vw,104px)]">
          <div className={`${FRAME} grid gap-10 lg:grid-cols-[200px_minmax(0,1fr)_200px] lg:gap-16 xl:grid-cols-[220px_minmax(0,1fr)_220px]`}>
            <aside className="hidden lg:block">
              <div className="sticky top-[120px]">
                <TocRail headings={headings} />
              </div>
            </aside>

            <article className="mx-auto w-full max-w-[680px] min-w-0">
              {headings.length > 0 && (
                <details className="mb-10 rounded-[12px] border border-surface/10 p-4 lg:hidden">
                  <summary className="cursor-pointer text-[13px] font-light text-surface/55">Contents</summary>
                  <ol className="mt-3 flex flex-col gap-2 text-[14px] font-light">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`} className="text-surface/60 hover:text-surface">
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </details>
              )}
              <div id="article-body" className="blog-prose article-prose" dangerouslySetInnerHTML={{ __html: html }} />
            </article>

            <aside className="hidden lg:block">
              <div className="sticky top-[96px] h-[calc(100vh-128px)]">
                <SideRail items={rail} />
              </div>
            </aside>
          </div>
        </div>

        {recommended.length > 0 && (
          <section aria-labelledby="recommended-heading" className="border-t border-surface/10 py-[clamp(48px,6vw,88px)]">
            <div className={FRAME}>
              <h2 id="recommended-heading" className="text-[clamp(20px,1.8vw,26px)] font-normal tracking-[-0.01em]">
                Recommended for you
              </h2>
              <ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {recommended.slice(0, 3).map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="group flex flex-col">
                      <div className="aspect-[16/9] overflow-hidden rounded-[14px] bg-paper">
                        {r.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={r.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
                        )}
                      </div>
                      {(r.eyebrow || r.date) && (
                        <p className="mt-4 flex flex-wrap gap-x-3 text-[12.5px] font-light text-surface/50">
                          {r.eyebrow && <span>{r.eyebrow}</span>}
                          {r.date && <span>{r.date}</span>}
                        </p>
                      )}
                      <h3 className="mt-2 text-[17px] leading-[1.35] font-normal tracking-[-0.005em] text-balance group-hover:underline group-hover:decoration-surface/30 group-hover:underline-offset-4">
                        {r.title}
                      </h3>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <ContentFooter />
      {schema != null && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/<\//g, "<\\/") }} />
      )}
    </>
  );
}
