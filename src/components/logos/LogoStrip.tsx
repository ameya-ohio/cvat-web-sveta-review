/* eslint-disable @next/next/no-img-element -- static SVG logos; next/image adds nothing here */
import { LOGOS } from "./logos";
import "./logo-marquee.css";

/**
 * Customer logos: a header row and a single seamless marquee. The list renders twice for the loop;
 * the second copy is hidden from assistive tech. Logos ship as white SVGs, so they are darkened here.
 */
export function LogoStrip({ storiesHref = "#stories-title" }: { storiesHref?: string } = {}) {
  return (
    <section aria-label="Customers" className="bg-white py-[clamp(36px,6vh,64px)] text-surface">
      <div className="mb-8 flex flex-col items-start gap-1 px-gutter sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[15px] font-medium">Trusted by ML teams worldwide</p>
        <a href={storiesHref} className="group text-[15px] font-medium text-surface/55 transition-colors hover:text-surface">
          Read customer stories{" "}
          <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
            →
          </span>
        </a>
      </div>

      <div className="logo-marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul className="sr-only">
          {LOGOS.map((l) => (
            <li key={l.name}>{l.name}</li>
          ))}
        </ul>
        <div aria-hidden className="logo-marquee-track flex w-max items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-14 pr-14 md:gap-20 md:pr-20">
              {LOGOS.map((l) => (
                <img
                  key={`${copy}-${l.name}`}
                  src={l.src}
                  alt=""
                  draggable={false}
                  className={`w-auto max-w-[140px] shrink-0 opacity-60 brightness-0 select-none ${l.size}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
