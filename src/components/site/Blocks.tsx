import Link from "next/link";
import type { ReactNode } from "react";
import { Check, Minus } from "lucide-react";
import { renderInline, renderMarkdown, siteHref } from "@/lib/markdown";
import { cn } from "@/lib/utils";
import { HubSpotForm, type FormField } from "./HubSpotForm";
import { Plans, type Plan } from "./Plans";
import type { FormKey } from "@/lib/hubspot";

/*
 * Renders the marketing pages migrated from Webflow. Each page is a list of
 * sections, each a list of typed blocks (src/content/site/<page>.json): text,
 * headings, buttons, images, logo strips, card grids, FAQs, comparison tables
 * and lead forms. Card contents are blocks too, drawn smaller.
 */

export type Block =
  | { t: "eyebrow"; text: string }
  | { t: "h"; level: number; text: string }
  | { t: "p"; md: string; lead?: boolean }
  | { t: "quote"; md: string }
  | { t: "md"; md: string }
  | { t: "list"; items: string[] }
  | {
      t: "img";
      src: string;
      alt: string;
      width?: number;
      w?: number;
      h?: number;
      icon?: boolean;
    }
  | { t: "video"; sources: { src: string; type: string }[] }
  | { t: "embed"; src: string; title: string }
  | { t: "buttons"; items: { label: string; href: string }[] }
  | { t: "link"; label: string; href: string }
  | { t: "logos"; items: { src: string; alt: string }[] }
  | { t: "cards"; items: Block[][] }
  | { t: "linkblock"; href: string; blocks: Block[] }
  | { t: "faq"; items: { q: string; a: string }[] }
  | {
      t: "table";
      title?: string;
      caption?: string;
      columns: string[];
      rows: ({ group: string; note?: string } | { feature: string; note?: string; values: string[] })[];
    }
  | {
      t: "form";
      id: string;
      fields: FormField[];
      submit: string;
      success: string;
      note?: string;
    }
  | { t: "plans"; tabs: { label: string; plans: Plan[]; extra?: Block[] }[] };

export interface Section {
  tone: "plain" | "gray";
  blocks: Block[];
}

const FORM_KEYS: Record<string, FormKey> = {
  "wf-form-Talk-to-Sales": "sales",
  "wf-form-General-Inquiries": "general",
};

const isExternal = (href: string) => /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?cvat\.ai/i.test(href);

function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const h = siteHref(href);
  if (isExternal(h) || /^(mailto|tel):/i.test(h)) {
    return (
      <a href={h} className={className} {...(isExternal(h) ? { target: "_blank", rel: "noopener" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={h} className={className}>
      {children}
    </Link>
  );
}

const Inline = ({ md, className }: { md: string; className?: string }) => (
  <p className={className} dangerouslySetInnerHTML={{ __html: renderInline(md) }} />
);

function Img({ b, small }: { b: Extract<Block, { t: "img" }>; small?: boolean }) {
  const icon = b.icon || (b.src.endsWith(".svg") && (b.w ?? 999) <= 80);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={b.src}
      alt={b.alt}
      loading="lazy"
      width={b.w}
      height={b.h}
      className={cn(icon ? "h-10 w-auto" : "h-auto max-w-full rounded-[14px]", !icon && small && "w-full")}
    />
  );
}

function renderBlock(b: Block, i: number, small: boolean): ReactNode {
  switch (b.t) {
    case "eyebrow":
      return (
        <p key={i} className="font-mono text-[12px] tracking-[0.13em] text-orange-deep uppercase">
          {b.text}
        </p>
      );
    case "h": {
      if (b.level === 1)
        return (
          <h1 key={i} className="text-h1 max-w-[900px] text-balance">
            {b.text}
          </h1>
        );
      if (b.level === 2 && !small)
        return (
          <h2 key={i} className="text-h2 max-w-[860px] text-balance">
            {b.text}
          </h2>
        );
      return (
        <h3
          key={i}
          className={cn(
            "font-semibold tracking-[-0.015em] text-balance",
            small ? "text-[18px] leading-[1.3]" : "text-[22px] leading-[1.25]",
          )}
        >
          {b.text}
        </h3>
      );
    }
    case "p":
      return (
        <Inline
          key={i}
          md={b.md}
          className={cn(
            "max-w-[760px] text-pretty [&_a]:underline [&_a]:decoration-surface/30 [&_a]:underline-offset-2 [&_a:hover]:decoration-surface",
            small
              ? "text-[15px] leading-[1.55] text-surface/70"
              : b.lead
                ? "text-[19px] leading-[1.5] text-surface/65"
                : "text-[17px] leading-[1.6] text-surface/75",
          )}
        />
      );
    case "quote":
      return <Inline key={i} md={b.md} className="max-w-[760px] border-l-[3px] border-orange pl-5 text-[19px] leading-[1.5]" />;
    case "md":
      return <div key={i} className="blog-prose max-w-[760px]" dangerouslySetInnerHTML={{ __html: renderMarkdown(b.md).html }} />;
    case "list":
      return (
        <ul key={i} className={cn("flex max-w-[760px] flex-col gap-2", small ? "text-[15px]" : "text-[17px]")}>
          {b.items.map((it, j) => (
            <li key={j} className="flex gap-2.5 text-surface/75">
              <Check className="mt-1 size-4 shrink-0 text-orange" aria-hidden />
              <span className="[&_a]:underline" dangerouslySetInnerHTML={{ __html: renderInline(it) }} />
            </li>
          ))}
        </ul>
      );
    case "img":
      return <Img key={i} b={b} small={small} />;
    case "video":
      return (
        <video key={i} autoPlay muted loop playsInline preload="metadata" className="w-full max-w-[1000px] rounded-[14px] bg-paper">
          {b.sources.map((s) => (
            <source key={s.src} src={s.src} type={s.type || undefined} />
          ))}
        </video>
      );
    case "embed":
      return (
        <div key={i} className="blog-prose w-full max-w-[1000px]">
          <div className="blog-embed !my-0">
            <iframe src={b.src} title={b.title} loading="lazy" allowFullScreen />
          </div>
        </div>
      );
    case "buttons":
      return (
        <div key={i} className="flex flex-wrap gap-3">
          {b.items.map((it, j) => (
            <SmartLink
              key={`${it.href}-${j}`}
              href={it.href}
              className={cn(
                "inline-flex h-11 items-center rounded-full px-6 text-[15px] font-medium transition-opacity hover:opacity-90",
                j === 0 && !small ? "bg-surface text-white" : "border border-surface/20 text-surface hover:border-surface/50",
              )}
            >
              {it.label}
            </SmartLink>
          ))}
        </div>
      );
    case "link":
      return (
        <SmartLink
          key={i}
          href={b.href}
          className="text-[15px] text-surface underline decoration-surface/30 underline-offset-2 hover:decoration-surface"
        >
          {b.label}
        </SmartLink>
      );
    case "logos":
      return (
        <ul key={i} className="flex flex-wrap items-center gap-x-10 gap-y-6">
          {b.items.map((l) => (
            <li key={l.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.src} alt={l.alt} loading="lazy" className="h-7 w-auto max-w-[140px] object-contain opacity-70 grayscale" />
            </li>
          ))}
        </ul>
      );
    case "cards": {
      const n = b.items.length;
      return (
        <ul
          key={i}
          className={cn(
            "grid w-full gap-5",
            n === 2 && "sm:grid-cols-2",
            n === 3 && "sm:grid-cols-2 lg:grid-cols-3",
            n >= 4 && (n % 3 === 0 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"),
          )}
        >
          {b.items.map((c, j) => (
            <li key={j} className="flex flex-col gap-3 rounded-[14px] border border-surface/10 bg-white p-6">
              <Blocks blocks={c} small />
            </li>
          ))}
        </ul>
      );
    }
    case "linkblock":
      return b.href ? (
        <SmartLink key={i} href={b.href} className="group flex flex-col gap-3 transition-opacity hover:opacity-80">
          <Blocks blocks={b.blocks} small={small} />
        </SmartLink>
      ) : (
        <div key={i} className="flex flex-col gap-3">
          <Blocks blocks={b.blocks} small={small} />
        </div>
      );
    case "faq":
      return (
        <div key={i} className="w-full max-w-[860px] divide-y divide-surface/10 border-y border-surface/10">
          {b.items.map((it, j) => (
            <details key={j} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[18px] font-medium">
                {it.q}
                <span aria-hidden className="mt-0.5 text-surface/40 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="blog-prose mt-3 !text-[16px]" dangerouslySetInnerHTML={{ __html: renderMarkdown(it.a).html }} />
            </details>
          ))}
        </div>
      );
    case "table":
      return (
        <div key={i} className="flex w-full flex-col gap-3">
          {b.title && <h3 className="text-[22px] font-semibold tracking-[-0.015em]">{b.title}</h3>}
          {b.caption && <p className="text-[14px] text-surface/60">{b.caption}</p>}
          <div className="w-full overflow-x-auto rounded-[14px] border border-surface/10">
            <table className="w-full min-w-[640px] border-collapse text-[15px]">
              <thead>
                <tr className="bg-paper text-left">
                  <th className="px-5 py-4 font-semibold">Features</th>
                  {b.columns.map((c) => (
                    <th key={c} className="px-5 py-4 font-semibold">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r, j) =>
                  "group" in r ? (
                    <tr key={j}>
                      <th
                        colSpan={b.columns.length + 1}
                        className="bg-paper/60 px-5 py-3 text-left font-mono text-[12px] tracking-[0.1em] text-surface/60 uppercase"
                      >
                        {r.group}
                        {r.note && (
                          <span className="mt-1 block font-sans text-[13px] tracking-normal text-surface/55 normal-case">{r.note}</span>
                        )}
                      </th>
                    </tr>
                  ) : (
                    <tr key={j} className="border-t border-surface/10 align-top">
                      <td className="px-5 py-3.5">
                        <span className="font-medium">{r.feature}</span>
                        {r.note && (
                          <span
                            className="mt-0.5 block text-[13px] text-surface/55 [&_a]:underline [&_a]:decoration-surface/30"
                            dangerouslySetInnerHTML={{
                              __html: renderInline(r.note),
                            }}
                          />
                        )}
                      </td>
                      {r.values.map((v, k) => (
                        <td key={k} className="px-5 py-3.5 text-surface/75">
                          {v === "✓" ? (
                            <Check className="size-4 text-orange" aria-label="Included" />
                          ) : v === "—" ? (
                            <Minus className="size-4 text-surface/30" aria-label="Not included" />
                          ) : (
                            v
                          )}
                        </td>
                      ))}
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </div>
      );
    case "form": {
      const key = FORM_KEYS[b.id];
      if (!key) return null;
      return (
        <div key={i} className="w-full">
          <HubSpotForm formKey={key} fields={b.fields} submit={b.submit} success={b.success} />
          {b.note && (
            <p
              className="mt-4 max-w-[640px] text-[13px] text-surface/55 [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: renderInline(b.note) }}
            />
          )}
        </div>
      );
    }
    case "plans":
      return (
        <Plans
          key={i}
          tabs={b.tabs}
          panels={b.tabs.map((t, k) => (
            <Blocks key={k} blocks={t.extra ?? []} />
          ))}
        />
      );
  }
}

export function Blocks({ blocks, small = false }: { blocks: Block[]; small?: boolean }) {
  return <>{blocks.map((b, i) => renderBlock(b, i, small))}</>;
}

export function SiteSections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((s, i) => (
        <section
          key={i}
          className={cn(
            "px-gutter",
            s.tone === "gray" ? "bg-paper" : "bg-white",
            i === 0 ? "pt-[clamp(40px,6vw,88px)] pb-[clamp(48px,6vw,88px)]" : "py-[clamp(48px,6vw,96px)]",
          )}
        >
          <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-5">
            <Blocks blocks={s.blocks} />
          </div>
        </section>
      ))}
    </>
  );
}

/** FAQ items anywhere on the page, for the FAQPage JSON-LD. */
export function faqsOf(sections: Section[]): { q: string; a: string }[] {
  const out: { q: string; a: string }[] = [];
  const walk = (bs: Block[]) => {
    for (const b of bs) {
      if (b.t === "faq") out.push(...b.items);
      if (b.t === "cards") b.items.forEach(walk);
      if (b.t === "linkblock") walk(b.blocks);
    }
  };
  sections.forEach((s) => walk(s.blocks));
  return out;
}
