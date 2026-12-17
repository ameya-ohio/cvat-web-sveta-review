import type { ReactNode } from "react";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { cn } from "@/lib/utils";
import "@/components/blog/blog.css";

/* Building blocks for the content sections (changelog, academy, case studies,
   careers, resources, legal). Same type scale and colors as the blog. */

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main className="px-gutter pt-[clamp(32px,4vw,56px)] pb-[clamp(72px,9vw,128px)]">{children}</main>
      <Footer />
    </>
  );
}

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-[11px] tracking-[0.13em] text-surface/50 uppercase">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((c, i) => (
          <li key={`${c.label}-${i}`} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {c.href ? (
              <Link href={c.href} className="hover:text-surface">
                {c.label}
              </Link>
            ) : (
              <span>{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("font-mono text-[11px] tracking-[0.13em] text-surface/50 uppercase", className)}>{children}</p>;
}

/** The top of a section index page. */
export function SectionHeader({ eyebrow, title, intro, children }: { eyebrow?: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <header className="max-w-[760px]">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1 className="text-h1 mt-4">{title}</h1>
      {intro && <p className="mt-5 text-[19px] leading-[1.5] text-surface/65 text-pretty">{intro}</p>}
      {children}
    </header>
  );
}

/** Filter links between a section's index and its category pages. */
export function Chips({ items, active }: { items: { label: string; href: string }[]; active: string }) {
  return (
    <nav aria-label="Filter" className="mt-8 flex flex-wrap gap-2">
      {items.map((c) => (
        <Link
          key={c.href}
          href={c.href}
          aria-current={c.href === active ? "page" : undefined}
          className={cn(
            "rounded-full border px-4 py-1.5 text-[14px] transition-colors",
            c.href === active ? "border-surface bg-surface text-white" : "border-surface/15 text-surface/75 hover:border-surface/40",
          )}
        >
          {c.label}
        </Link>
      ))}
    </nav>
  );
}

export function Pill({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "orange" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-medium",
        tone === "orange" ? "bg-orange/10 text-orange-deep" : "bg-paper text-surface/70",
      )}
    >
      {children}
    </span>
  );
}

export function Grid({ children }: { children: ReactNode }) {
  return <ul className="mt-[clamp(40px,5vw,64px)] grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{children}</ul>;
}

export function Card({
  href,
  image,
  eyebrow,
  title,
  description,
  footer,
  external,
}: {
  href: string;
  image?: string;
  eyebrow?: ReactNode;
  title: string;
  description?: string;
  footer?: ReactNode;
  external?: boolean;
}) {
  const inner = (
    <>
      <div className="aspect-[16/9] overflow-hidden rounded-[14px] bg-paper">
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
        )}
      </div>
      {eyebrow && <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px] text-surface/55">{eyebrow}</div>}
      <h2 className="mt-3 text-[20px] leading-[1.3] font-semibold tracking-[-0.015em] text-balance group-hover:underline group-hover:decoration-surface/30 group-hover:underline-offset-4">
        {title}
      </h2>
      {description && <p className="mt-2 line-clamp-3 text-[15px] leading-[1.5] text-surface/65">{description}</p>}
      {footer && <div className="mt-3 text-[13px] text-surface/50">{footer}</div>}
    </>
  );
  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noopener" className="group flex flex-col">
          {inner}
        </a>
      ) : (
        <Link href={href} className="group flex flex-col">
          {inner}
        </Link>
      )}
    </li>
  );
}

export function Hero({ src, alt, width, height }: { src?: string; alt?: string; width?: number; height?: number }) {
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt ?? ""} width={width ?? 1200} height={height ?? 600} className="mt-9 h-auto w-full rounded-[14px] bg-paper" />
  );
}

export function VideoEmbed({ src, title }: { src: string; title: string }) {
  return (
    <div className="blog-prose">
      <div className="blog-embed !mt-9 !mb-0">
        <iframe src={src} title={title} loading="lazy" allowFullScreen />
      </div>
    </div>
  );
}

export function Prose({ html, className }: { html: string; className?: string }) {
  return <div className={cn("blog-prose", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function JsonLd({ data }: { data: unknown }) {
  if (data == null) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/<\//g, "<\\/") }} />;
}

/** An article column, optionally with a sticky side column on wide screens. */
export function ArticleLayout({ children, aside, asideFirst }: { children: ReactNode; aside?: ReactNode; asideFirst?: boolean }) {
  if (!aside) return <article className="mx-auto max-w-[760px]">{children}</article>;
  return (
    <div className="mx-auto grid max-w-[1120px] gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
      <article className={cn("min-w-0", asideFirst && "lg:order-2")}>{children}</article>
      <aside className={cn("lg:sticky lg:top-[104px] lg:self-start", asideFirst && "lg:order-1")}>{aside}</aside>
    </div>
  );
}

export function Title({ children }: { children: ReactNode }) {
  return <h1 className="mt-5 text-[clamp(34px,4.2vw,56px)] leading-[1.06] font-semibold tracking-[-0.03em] text-balance">{children}</h1>;
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="mt-5 text-[19px] leading-[1.5] text-surface/65 text-pretty">{children}</p>;
}

export function MetaLine({ parts }: { parts: (ReactNode | null | undefined | false)[] }) {
  const shown = parts.filter(Boolean);
  return (
    <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-surface/55">
      {shown.map((p, i) => (
        <span key={i} className="flex items-center gap-3">
          {i > 0 && <span aria-hidden>·</span>}
          {p}
        </span>
      ))}
    </p>
  );
}
