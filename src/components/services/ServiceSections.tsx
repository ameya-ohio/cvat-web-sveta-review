import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { PillButton } from "@/components/PillButton";
import { JsonLd } from "@/components/content/kit";
import { cn } from "@/lib/utils";
import { formatDate, getPost } from "@/lib/blog";
import { renderMarkdown } from "@/lib/markdown";

/*
 * Sections for the services pages (/annotation-services first). Same type scale, spacing and surfaces as the
 * platform pages: H2 at clamp(32px,3.33vw,48px), a 16px sentence at 65%, sections spaced by
 * pt-[clamp(96px,10vw,160px)], rounded-2xl image windows, hairline-separated points.
 */

export const SECTION = "bg-white px-gutter pt-[clamp(96px,10vw,160px)] text-surface";
export const H2 = "text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em] text-balance";
export const SENTENCE = "text-[16px] leading-[1.3] tracking-[-0.02em] text-surface/65";
export const ITEM_TITLE = "text-[clamp(19px,1.5vw,22px)] leading-[1.2] tracking-[-0.035em]";
export const ITEM_BODY = "text-[15px] leading-[1.4] tracking-[-0.015em] text-surface/65";

export function SectionHead({ id, title, description, className }: { id: string; title: string; description?: string; className?: string }) {
  return (
    <div className={cn("max-w-[720px]", className)}>
      <h2 id={id} className={H2}>
        {title}
      </h2>
      {description && <p className={cn("mt-6 max-w-[520px]", SENTENCE)}>{description}</p>}
    </div>
  );
}

/* ── hero ───────────────────────────────────────────────────────────── */

type Tile = { src: string; alt: string; tall?: boolean; fit?: "top" | "contain" };

/** The hero panel: the service's product moments as a bento of white tiles. */
export function HeroCollage({ tiles }: { tiles: readonly Tile[] }) {
  return (
    <div className="mx-auto grid max-w-[1040px] grid-flow-dense grid-cols-2 gap-[clamp(8px,1vw,14px)] [grid-auto-rows:clamp(130px,16vw,250px)] md:grid-cols-4">
      {tiles.map((t) => (
        <div
          key={t.src}
          className={cn("relative overflow-hidden rounded-[10px] bg-white shadow-[0_24px_60px_-36px_rgba(0,0,0,0.45)]", t.tall && "row-span-2")}
        >
          <Image
            src={t.src}
            alt={t.alt}
            fill
            sizes="(min-width: 768px) 260px, 50vw"
            className={cn(t.fit === "contain" ? "object-contain p-[6%]" : "object-cover", t.fit === "top" && "object-top")}
          />
        </div>
      ))}
    </div>
  );
}

export function FormatPills({ label, formats }: { label?: string; formats: readonly string[] }) {
  return (
    <div className="flex flex-col items-center gap-3">
      {label && <p className="text-[14px] tracking-[-0.01em] text-surface/55">{label}</p>}
      <ul className="flex flex-wrap justify-center gap-2">
        {formats.map((f) => (
          <li key={f} className="rounded-full border border-surface/15 px-3.5 py-1.5 text-[14px] tracking-[-0.01em] text-surface/80">
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The hero panel with one product image in a white window. */
export function HeroImage({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <div className="mx-auto max-w-[880px] overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)]">
      <Image src={src} alt={alt} width={width} height={height} priority className="h-auto w-full" />
    </div>
  );
}

/** Customer logos as one quiet row. Raster logos with their own backgrounds go grey and multiply into the page. */
export function LogoRow({ title, items }: { title: string; items: readonly { src: string; alt: string; width: number; height: number }[] }) {
  return (
    <section aria-label={title} className="bg-white px-gutter py-[clamp(36px,6vh,64px)] text-surface">
      <p className="text-[15px] font-medium">{title}</p>
      <ul className="mt-8 flex flex-wrap items-center gap-x-[clamp(28px,4vw,64px)] gap-y-8">
        {items.map((l) => (
          <li key={l.src} className="flex h-10 items-center">
            <Image src={l.src} alt={l.alt} width={l.width} height={l.height} className="h-full w-auto max-w-[140px] object-contain opacity-70 mix-blend-multiply grayscale" />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── cards and points ───────────────────────────────────────────────── */

/** Illustrated cards: image window, title, one line. */
/** `fit="contain"` for illustrations that mustn't be cropped. */
export function ImageCards({ cards, columns = 3, fit = "cover" }: { cards: readonly { image: string; title: string; body: string }[]; columns?: 3 | 4; fit?: "cover" | "contain" }) {
  return (
    <ul className={cn("mt-[clamp(40px,5vw,72px)] grid gap-x-[clamp(16px,2vw,28px)] gap-y-12 sm:grid-cols-2", columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
      {cards.map((c) => (
        <li key={c.title} className="flex flex-col">
          <div className="relative aspect-[413/290] overflow-hidden rounded-2xl bg-[#f3f3f3]">
            <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className={fit === "contain" ? "object-contain p-[6%]" : "object-cover"} />
          </div>
          <h3 className={cn("mt-6", ITEM_TITLE)}>{c.title}</h3>
          <p className={cn("mt-2.5 max-w-[400px]", ITEM_BODY)}>{c.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** Points on hairlines: a label and a line each, three to a row. */
export function Points({ points }: { points: readonly { title: string; body: string }[] }) {
  return (
    <ul className="mt-[clamp(40px,5vw,72px)] grid gap-x-[clamp(24px,3vw,48px)] sm:grid-cols-2 lg:grid-cols-3">
      {points.map((p) => (
        <li key={p.title} className="border-t border-surface/10 pt-6 pb-10">
          <h3 className={ITEM_TITLE}>{p.title}</h3>
          <p className={cn("mt-3 max-w-[400px]", ITEM_BODY)}>{p.body}</p>
        </li>
      ))}
    </ul>
  );
}

/* ── industries ─────────────────────────────────────────────────────── */

type Industry = { title: string; body: string; href?: string };

export function IndustryGrid({ items, more }: { items: readonly Industry[]; more: { title: string; body: string; cta: { label: string; href: string } } }) {
  return (
    <ul className="mt-[clamp(40px,5vw,72px)] grid gap-x-[clamp(24px,3vw,48px)] sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it) => (
        <li key={it.title} className="border-t border-surface/10 pt-6 pb-10">
          {it.href ? (
            <Link href={it.href} className="group inline-flex items-start gap-1.5">
              <h3 className={cn(ITEM_TITLE, "group-hover:underline group-hover:decoration-surface/30 group-hover:underline-offset-4")}>{it.title}</h3>
              <ArrowUpRight className="mt-0.5 size-4 flex-none text-surface/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </Link>
          ) : (
            <h3 className={ITEM_TITLE}>{it.title}</h3>
          )}
          <p className={cn("mt-3 max-w-[400px]", ITEM_BODY)}>{it.body}</p>
        </li>
      ))}
      <li className="flex flex-col items-start border-t border-surface/10 pt-6 pb-10">
        <h3 className={ITEM_TITLE}>{more.title}</h3>
        <p className={cn("mt-3", ITEM_BODY)}>{more.body}</p>
        <div className="mt-6">
          <PillButton href={more.cta.href} variant="soft">
            {more.cta.label}
          </PillButton>
        </div>
      </li>
    </ul>
  );
}

/** Photo cards, four to a row, closing with a contact card. */
export function PhotoCards({
  items,
  more,
  columns = 4,
}: {
  items: readonly { title: string; body: string; image: string }[];
  more?: { title: string; body: string; cta: { label: string; href: string } };
  columns?: 3 | 4;
}) {
  return (
    <ul className={cn("mt-[clamp(40px,5vw,72px)] grid gap-x-[clamp(16px,2vw,28px)] gap-y-12 sm:grid-cols-2", columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
      {items.map((it) => (
        <li key={it.title} className="flex flex-col">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f3f3f3]">
            <Image src={it.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
          </div>
          <h3 className={cn("mt-5", ITEM_TITLE)}>{it.title}</h3>
          <p className={cn("mt-2.5", ITEM_BODY)}>{it.body}</p>
        </li>
      ))}
      {more && (
        <li className={cn("flex flex-col items-start justify-center rounded-2xl bg-[#f4f4f1] p-[clamp(20px,2vw,28px)] sm:col-span-2 lg:flex-row lg:items-center lg:justify-between", columns === 3 ? "lg:col-span-3" : "lg:col-span-4")}>
          <div>
            <h3 className={ITEM_TITLE}>{more.title}</h3>
            <p className={cn("mt-2", ITEM_BODY)}>{more.body}</p>
          </div>
          <div className="mt-6 lg:mt-0">
            <PillButton href={more.cta.href} variant="light">
              {more.cta.label}
            </PillButton>
          </div>
        </li>
      )}
    </ul>
  );
}

/** Steps in order, each with its number in small grey text above the title. */
export function NumberedSteps({ steps }: { steps: readonly { title: string; body: string }[] }) {
  return (
    <ol className="mt-[clamp(40px,5vw,72px)] grid gap-x-[clamp(20px,2.5vw,36px)] sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((st, i) => (
        <li key={st.title} className="border-t border-surface/10 pt-6 pb-10">
          <p className="text-[13px] tracking-[-0.01em] text-surface/45">Step {i + 1}</p>
          <h3 className={cn("mt-2", ITEM_TITLE)}>{st.title}</h3>
          <p className={cn("mt-3", ITEM_BODY)}>{st.body}</p>
        </li>
      ))}
    </ol>
  );
}

/* ── pricing ────────────────────────────────────────────────────────── */

export function PricingTable({
  modelsLabel,
  models,
  columns,
  rows,
  cta,
}: {
  modelsLabel: string;
  models: readonly string[];
  columns: readonly string[];
  rows: readonly { label: string; values: readonly string[] }[];
  cta: { label: string; href: string };
}) {
  return (
    <div className="mt-[clamp(40px,5vw,72px)]">
      <div className="rounded-2xl bg-[#f4f4f1] p-[clamp(20px,3vw,40px)]">
        <div className="flex flex-col gap-4 border-b border-surface/10 pb-8 md:flex-row md:items-center md:gap-10">
          <h3 className="text-[15px] tracking-[-0.01em] text-surface/55 md:w-[200px] md:flex-none">{modelsLabel}</h3>
          <ul className="flex flex-wrap gap-2">
            {models.map((m) => (
              <li key={m} className="rounded-full bg-white px-4 py-2 text-[15px] tracking-[-0.015em]">
                {m}
              </li>
            ))}
          </ul>
        </div>
        <table className="mt-2 w-full border-collapse text-left">
          <thead>
            <tr>
              <th className="w-[200px] py-5 pr-4 align-bottom">
                <span className="sr-only">Plan</span>
              </th>
              {columns.map((c) => (
                <th key={c} scope="col" className={cn("py-5 pr-4 align-bottom font-normal", ITEM_TITLE)}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-t border-surface/10">
                <th scope="row" className="py-5 pr-4 text-[15px] font-normal tracking-[-0.01em] text-surface/55">
                  {r.label}
                </th>
                {r.values.map((v, i) => (
                  <td key={i} className="py-5 pr-4 text-[16px] tracking-[-0.02em]">
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-10">
        <PillButton href={cta.href} variant="dark">
          {cta.label}
        </PillButton>
      </div>
    </div>
  );
}

/* ── FAQ ────────────────────────────────────────────────────────────── */

/** An answer is plain paragraphs (`a`, with at most one inline `link`) or markdown (`md`) for answers with lists or bold text. */
export type FaqItem = { q: string; a?: readonly string[]; md?: string; link?: { text: string; href: string } };

const ANSWER_MD =
  "flex flex-col gap-3 [&_a]:text-surface [&_a]:underline [&_a]:decoration-surface/30 [&_a]:underline-offset-4 [&_li]:mt-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_strong]:font-medium [&_strong]:text-surface [&_ul]:list-disc [&_ul]:pl-5";
const answerText = (it: FaqItem) => (it.md ? renderMarkdown(it.md).html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() : (it.a ?? []).join(" "));

/** A paragraph with its one inline link (the FAQ copy has at most one). */
function Answer({ text, link }: { text: string; link?: FaqItem["link"] }) {
  if (!link || !text.includes(link.text)) return <p>{text}</p>;
  const [before, after] = text.split(link.text);
  return (
    <p>
      {before}
      <Link href={link.href} className="text-surface underline decoration-surface/30 underline-offset-4 hover:decoration-surface">
        {link.text}
      </Link>
      {after}
    </p>
  );
}

export function Faq({ id, title, items }: { id: string; title: string; items: readonly FaqItem[] }) {
  return (
    <section aria-labelledby={id} className={SECTION}>
      <div className="grid gap-x-[clamp(32px,6vw,120px)] gap-y-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 id={id} className={cn(H2, "max-w-[12ch]")}>
          {title}
        </h2>
        <div className="divide-y divide-surface/10 border-y border-surface/10">
          {items.map((it, i) => (
            <details key={`${i}-${it.q}`} className="group py-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[clamp(17px,1.4vw,20px)] leading-[1.3] tracking-[-0.03em] [&::-webkit-details-marker]:hidden">
                {it.q}
                <Plus className="mt-1 size-4 flex-none text-surface/45 transition-transform duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              {it.md ? (
                <div
                  className={cn("mt-4 max-w-[640px] text-[16px] leading-[1.45] tracking-[-0.015em] text-surface/65", ANSWER_MD)}
                  dangerouslySetInnerHTML={{ __html: renderMarkdown(it.md).html }}
                />
              ) : (
                <div className="mt-4 flex max-w-[640px] flex-col gap-3 text-[16px] leading-[1.45] tracking-[-0.015em] text-surface/65">
                  {(it.a ?? []).map((p) => (
                    <Answer key={p} text={p} link={it.link} />
                  ))}
                </div>
              )}
            </details>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: answerText(it) } })),
        }}
      />
    </section>
  );
}

/* ── resources ──────────────────────────────────────────────────────── */

/** Blog posts as cards, read from the posts themselves so titles and dates stay current. */
export function Resources({ id, title, more, posts }: { id: string; title: string; more: { label: string; href: string }; posts: readonly string[] }) {
  const found = posts.map((p) => getPost([p])).filter((p) => p !== null);
  if (!found.length) return null;
  return (
    <section aria-labelledby={id} className={cn(SECTION, "pb-[clamp(72px,8vw,120px)]")}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id={id} className={H2}>
          {title}
        </h2>
        <Link href={more.href} className="inline-flex items-center gap-1.5 text-[15px] text-surface/65 transition-colors hover:text-surface">
          {more.label} <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden />
        </Link>
      </div>
      <ul className="mt-[clamp(40px,5vw,64px)] grid gap-x-[clamp(16px,2vw,28px)] gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {found.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="group flex flex-col">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#f3f3f3]">
                {p.meta.hero_image && (
                  <Image
                    src={p.meta.hero_image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                )}
              </div>
              <p className="mt-5 flex flex-wrap items-center gap-x-2 text-[13px] tracking-[-0.01em] text-surface/50">
                {p.meta.category && <span>{p.meta.category}</span>}
                {p.meta.category && formatDate(p.meta.publish_date) && <span aria-hidden>·</span>}
                {formatDate(p.meta.publish_date) && <time dateTime={p.meta.publish_date}>{formatDate(p.meta.publish_date)}</time>}
              </p>
              <h3 className={cn("mt-2", ITEM_TITLE, "group-hover:underline group-hover:decoration-surface/30 group-hover:underline-offset-4")}>{p.meta.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Copy on one side, an image window on the other. `fit="contain"` for diagrams that mustn't be cropped. */
export function ImageSplit({
  id,
  title,
  description,
  image,
  reverse,
  fit = "cover",
  children,
}: {
  id: string;
  title: string;
  description: string;
  image: string;
  reverse?: boolean;
  fit?: "cover" | "contain";
  children?: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={SECTION}>
      <div className="grid items-center gap-x-[clamp(32px,6vw,120px)] gap-y-10 lg:grid-cols-2">
        <div className={cn(reverse && "lg:order-2")}>
          <h2 id={id} className={H2}>
            {title}
          </h2>
          <p className={cn("mt-6 max-w-[520px]", SENTENCE)}>{description}</p>
          {children}
        </div>
        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-[#f3f3f3]">
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className={fit === "contain" ? "object-contain p-[6%]" : "object-cover"} />
        </div>
      </div>
    </section>
  );
}

/** Cards with an image on top, a title, a line and an optional short list. */
export function ImageBlocks({
  blocks,
}: {
  blocks: readonly { title: string; body: string | readonly string[]; image: string | { src: string; width: number; height: number }; points: readonly string[]; cta?: { label: string; href: string } }[];
}) {
  return (
    <ul className={cn("mt-[clamp(40px,5vw,72px)] grid gap-[clamp(12px,1.4vw,20px)]", blocks.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
      {blocks.map((b) => {
        const src = typeof b.image === "string" ? b.image : b.image.src;
        return (
          <li key={b.title} className="flex flex-col overflow-hidden rounded-2xl bg-[#f4f4f1]">
            <div className="relative aspect-[16/10] bg-[#ecece7]">
              <Image src={src} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
            </div>
            <div className="flex flex-1 flex-col p-[clamp(20px,2.4vw,32px)]">
              <h3 className={ITEM_TITLE}>{b.title}</h3>
              <div className={cn("mt-2.5", ITEM_BODY)}>
                {(Array.isArray(b.body) ? b.body : [b.body]).map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
              {b.points.length > 0 && (
                <ul className="mt-5 flex flex-col gap-2">
                  {b.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-[15px] leading-[1.4] tracking-[-0.015em]">
                      <span aria-hidden className="mt-[0.5em] size-1.5 flex-none rounded-full bg-orange" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
              {b.cta && (
                <div className="mt-auto pt-8">
                  <PillButton href={b.cta.href} variant="light">
                    {b.cta.label}
                  </PillButton>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
