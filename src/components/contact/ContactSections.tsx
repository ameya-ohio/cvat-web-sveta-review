import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PillButton } from "@/components/PillButton";
import { ITEM_BODY, ITEM_TITLE, SENTENCE } from "@/components/services/ServiceSections";
import { cn } from "@/lib/utils";

/* Contact, sales, support and the other small company pages: same type scale and surfaces as the services pages. */

export const H1 = "text-[clamp(40px,4.5vw,64px)] leading-none tracking-[-0.05em] text-balance";

/** The top of a small page: a left-aligned title and one sentence. */
export function PageIntro({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <div className="max-w-[760px]">
      <h1 className={H1}>{title}</h1>
      {description && <p className={cn("mt-6 max-w-[560px]", SENTENCE)}>{description}</p>}
      {children}
    </div>
  );
}

export const PAGE = "bg-white px-gutter pt-[clamp(56px,7vw,112px)] text-surface";

type Cta = { label: string; href: string };

/** Destination cards: a title, a line, and one button each. */
export function LinkCards({ items, className }: { items: readonly { title: string; body: readonly string[] | string; cta: Cta }[]; className?: string }) {
  return (
    <ul className={cn("grid gap-[clamp(12px,1.4vw,20px)] sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((it) => (
        <li key={it.title} className="flex flex-col rounded-2xl bg-[#f4f4f1] p-[clamp(20px,2.4vw,32px)]">
          <h2 className={ITEM_TITLE}>{it.title}</h2>
          <div className={cn("mt-2.5 flex-1", ITEM_BODY)}>
            {(Array.isArray(it.body) ? it.body : [it.body]).map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="mt-8">
            <PillButton href={it.cta.href} variant="light">
              {it.cta.label}
            </PillButton>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Short text with a link after it, e.g. "Technical issues or product questions? Contact support". */
export function AsideLinks({ items }: { items: readonly { text: string; link: Cta }[] }) {
  return (
    <ul className="flex flex-col">
      {items.map((it) => (
        <li key={it.link.href} className="border-t border-surface/10 py-4 text-[15px] leading-[1.4] tracking-[-0.015em] text-surface/65">
          {it.text}{" "}
          <Link href={it.link.href} className="inline-flex items-center gap-0.5 text-surface underline decoration-surface/30 underline-offset-4 hover:decoration-surface">
            {it.link.label}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Copy on the left, the form in a grey card on the right. */
export function FormLayout({ aside, form }: { aside: ReactNode; form: ReactNode }) {
  return (
    <div className="grid gap-x-[clamp(32px,6vw,120px)] gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div>{aside}</div>
      <div className="rounded-2xl bg-[#f4f4f1] p-[clamp(20px,3vw,40px)] [&_form]:mt-0 [&_form]:max-w-none">{form}</div>
    </div>
  );
}
