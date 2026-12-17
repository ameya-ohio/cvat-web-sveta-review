import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Paged section indexes (blog, changelog, academy). Page 1 leads with one
 * featured item and six more; every later page has six. The featured item is
 * the first in the section's order and never repeats in the grid. Page 1 is the
 * section's own URL, later pages live at <base>/page/<n>.
 */

export const PER_PAGE = 6;

export function pageCount(total: number): number {
  return 1 + Math.ceil(Math.max(0, total - 1 - PER_PAGE) / PER_PAGE);
}

/** The items on page `page` (1-based), with the featured one split out on page 1. */
export function paginate<T>(items: T[], page: number): { featured: T | null; items: T[]; pages: number } {
  const pages = pageCount(items.length);
  if (page <= 1) return { featured: items[0] ?? null, items: items.slice(1, 1 + PER_PAGE), pages };
  const start = 1 + PER_PAGE * (page - 1);
  return { featured: null, items: items.slice(start, start + PER_PAGE), pages };
}

export const pageHref = (base: string, page: number) => (page <= 1 ? base : `${base}/page/${page}`);

/** Static params for pages 2..N of a section with `total` items. */
export function pageParams(total: number): { n: string }[] {
  return Array.from({ length: Math.max(0, pageCount(total) - 1) }, (_, i) => ({ n: String(i + 2) }));
}

/** Parses the `n` route segment; null for anything that isn't a real later page. */
export function parsePage(n: string, total: number): number | null {
  if (!/^[1-9]\d*$/.test(n)) return null;
  const page = Number(n);
  return page >= 2 && page <= pageCount(total) ? page : null;
}

/** The lead item on page 1: image on the left, text on the right at desktop width. */
export function FeaturedCard({
  href,
  image,
  label = "Featured",
  eyebrow,
  title,
  description,
  footer,
}: {
  href: string;
  image?: string;
  label?: string;
  eyebrow?: ReactNode;
  title: string;
  description?: string;
  footer?: ReactNode;
}) {
  return (
    <Link href={href} className="group mt-[clamp(40px,5vw,64px)] grid items-center gap-x-[clamp(24px,3.5vw,56px)] gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="aspect-[16/9] overflow-hidden rounded-[18px] bg-paper">
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
        )}
      </div>
      <div className="flex flex-col">
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-surface/55">
          <span className="rounded-full bg-surface px-2.5 py-0.5 text-[12px] text-white">{label}</span>
          {eyebrow}
        </div>
        <h2 className="mt-4 text-[clamp(24px,2.4vw,32px)] leading-[1.18] font-normal tracking-[-0.02em] text-balance group-hover:underline group-hover:decoration-surface/30 group-hover:underline-offset-4">
          {title}
        </h2>
        {description && <p className="mt-4 line-clamp-4 text-[16px] leading-[1.6] font-light text-surface/70">{description}</p>}
        {footer && <div className="mt-4 text-[13px] text-surface/50">{footer}</div>}
      </div>
    </Link>
  );
}

/** Page numbers, with ellipses once there are more than seven pages. */
function numbers(page: number, pages: number): (number | "gap")[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const keep = new Set([1, pages, page - 1, page, page + 1]);
  if (page <= 3) [2, 3, 4].forEach((n) => keep.add(n));
  if (page >= pages - 2) [pages - 3, pages - 2, pages - 1].forEach((n) => keep.add(n));
  const sorted = [...keep].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  return sorted.flatMap((n, i) => (i > 0 && n - sorted[i - 1] > 1 ? ["gap" as const, n] : [n]));
}

export function Pagination({ base, page, pages }: { base: string; page: number; pages: number }) {
  if (pages < 2) return null;
  const step = "inline-flex h-10 items-center gap-1.5 rounded-full border border-surface/15 px-4 text-[14px] font-light text-surface/75 transition-colors hover:border-surface/40 hover:text-surface";
  return (
    <nav aria-label="Pagination" className="mt-[clamp(56px,6vw,88px)] flex flex-wrap items-center justify-between gap-4 border-t border-surface/10 pt-8">
      {page > 1 ? (
        <Link href={pageHref(base, page - 1)} rel="prev" className={step}>
          <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden /> Previous
        </Link>
      ) : (
        <span className={cn(step, "pointer-events-none opacity-35")} aria-hidden>
          <ArrowLeft className="size-4" strokeWidth={1.75} /> Previous
        </span>
      )}
      <ol className="flex flex-wrap items-center gap-1">
        {numbers(page, pages).map((n, i) =>
          n === "gap" ? (
            <li key={`gap-${i}`} aria-hidden className="px-1.5 text-[14px] text-surface/40">
              …
            </li>
          ) : (
            <li key={n}>
              <Link
                href={pageHref(base, n)}
                aria-current={n === page ? "page" : undefined}
                aria-label={`Page ${n}`}
                className={cn(
                  "grid size-10 place-items-center rounded-full text-[14px] font-light transition-colors",
                  n === page ? "bg-surface text-white" : "text-surface/70 hover:bg-surface/[0.06] hover:text-surface",
                )}
              >
                {n}
              </Link>
            </li>
          ),
        )}
      </ol>
      {page < pages ? (
        <Link href={pageHref(base, page + 1)} rel="next" className={step}>
          Next <ArrowRight className="size-4" strokeWidth={1.75} aria-hidden />
        </Link>
      ) : (
        <span className={cn(step, "pointer-events-none opacity-35")} aria-hidden>
          Next <ArrowRight className="size-4" strokeWidth={1.75} />
        </span>
      )}
    </nav>
  );
}
