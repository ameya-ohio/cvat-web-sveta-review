import { ArrowUpRight } from "lucide-react";
import type { AbxDemo } from "./types";

/* "Why now": the prospect's own dated launches, each paired with the data it needs. The source sits at the foot of the
   card so the date never reads as a kicker. */
export function WhyNow({ data }: { data: AbxDemo }) {
  const { whyNow } = data;
  return (
    <section aria-labelledby="why-now-title" className="bg-[#fafafa] px-gutter py-[clamp(72px,8.6vw,124px)] text-surface">
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-[640px]">
          <p className="mb-3 text-[14px] font-medium tracking-[0.12em] text-orange uppercase">Why now</p>
          <h2 id="why-now-title" className="text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em] text-balance">
            {whyNow.title}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.4] text-surface/60">{whyNow.description}</p>
        </div>
        <ul className="mt-[clamp(40px,5vw,64px)] grid gap-4 md:grid-cols-3">
          {whyNow.signals.map((s, i) => (
            <li key={s.title} className="relative flex flex-col overflow-hidden rounded-2xl border border-surface/[0.07] bg-white p-6 sm:p-7">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#ff7300,#ff4800,#ffa800)]" />
              <span className="mb-4 grid size-8 place-items-center rounded-full bg-orange/10 text-[13px] font-semibold text-orange-deep">0{i + 1}</span>
              <h3 className="text-[20px] leading-[1.2] font-medium tracking-[-0.03em]">{s.title}</h3>
              <p className="mt-3 flex-1 text-[15px] leading-[1.5] text-surface/65">{s.line}</p>
              <a
                href={s.source.url}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-1.5 self-start text-[13px] text-surface/45 transition-colors hover:text-surface"
              >
                {s.source.name} · {s.source.date}
                <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
