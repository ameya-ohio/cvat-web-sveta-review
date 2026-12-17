import { cn } from "@/lib/utils";

/* CVAT's rating on G2, as G2 shows it: the G2 mark, five stars, the score. Links to the reviews. */

export const G2 = { rating: 4.5, href: "https://www.g2.com/products/cvat/reviews" } as const;

const G2_RED = "#ff492c";
const STAR = "M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95z";

function G2Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <circle cx="50" cy="50" r="50" fill={G2_RED} />
      <path d="M69.5 38.5A22 22 0 1 0 72 52H54" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="butt" />
      <text x="66" y="33" fill="#fff" fontSize="22" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif">
        2
      </text>
    </svg>
  );
}

function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cn("flex items-center gap-[0.18em]", className)} aria-hidden>
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        const id = `g2-star-${i}`;
        return (
          <svg key={i} viewBox="0 0 24 24" className="size-[1.25em]">
            <defs>
              <linearGradient id={id}>
                <stop offset={fill} stopColor={G2_RED} />
                <stop offset={fill} stopColor="#e2e2e2" />
              </linearGradient>
            </defs>
            <path d={STAR} fill={`url(#${id})`} />
          </svg>
        );
      })}
    </span>
  );
}

export function G2Rating({ className }: { className?: string }) {
  return (
    <a
      href={G2.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Rated ${G2.rating} out of 5 on G2 (opens in a new tab)`}
      className={cn("group inline-flex items-center gap-3 text-surface", className)}
    >
      <G2Mark className="size-9 flex-none" />
      <Stars rating={G2.rating} className="text-[18px]" />
      <span className="text-[17px] font-normal tracking-[-0.01em] group-hover:underline group-hover:underline-offset-4">{G2.rating}/5</span>
    </a>
  );
}

/* G2 Winter 2027 badges for Data Labeling (Sveta 12/4; Kyle: Leader + Momentum Leader, the US-relevant ones). Swap the
   files when G2 issues the next season's badges. */
const G2_BADGES = [
  { src: "/assets/g2/leader-winter-2027.svg", alt: "G2 Leader, Winter 2027" },
  { src: "/assets/g2/momentum-leader-winter-2027.svg", alt: "G2 Momentum Leader, Winter 2027" },
];

export function G2Badges({ className }: { className?: string }) {
  return (
    <a
      href={G2.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="CVAT on G2: Leader and Momentum Leader, Winter 2027 (opens in a new tab)"
      className={cn("inline-flex items-center gap-3", className)}
    >
      {G2_BADGES.map((b) => (
        // eslint-disable-next-line @next/next/no-img-element -- static SVG badge
        <img key={b.src} src={b.src} alt={b.alt} width={92} height={106} className="h-full w-auto" />
      ))}
    </a>
  );
}

/* Header chip, read like the GitHub stars beside it (Kyle 12/4: the tiny badges were too small to read). */
export function G2Chip({ className }: { className?: string }) {
  return (
    <a
      href={G2.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`CVAT on G2: Leader, Winter 2027, rated ${G2.rating} out of 5 (opens in a new tab)`}
      className={cn("items-center gap-1.5 text-[15px] font-medium text-surface/80 transition-colors hover:text-surface", className)}
    >
      <G2Mark className="size-[19px] flex-none" />
      <span>G2 Leader</span>
      <span aria-hidden className="text-surface/30">·</span>
      <span>{G2.rating}</span>
      <svg aria-hidden viewBox="0 0 24 24" className="size-3.5 fill-current">
        <path d={STAR} />
      </svg>
    </a>
  );
}

/* Badges with the rating beside them, as one proof block for landing and demo pages. tone="dark" on dark sections. */
export function G2Proof({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  return (
    <a
      href={G2.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`CVAT on G2: Leader and Momentum Leader, Winter 2027, rated ${G2.rating} out of 5 (opens in a new tab)`}
      className={cn("group inline-flex items-center gap-5", className)}
    >
      <span className="flex h-[92px] flex-none gap-2.5 sm:h-[104px]">
        {G2_BADGES.map((b) => (
          // eslint-disable-next-line @next/next/no-img-element -- static SVG badge
          <img key={b.src} src={b.src} alt={b.alt} width={92} height={106} className="h-full w-auto" />
        ))}
      </span>
      <span className="flex flex-col gap-1.5 text-left">
        <span className="flex items-center gap-2">
          <Stars rating={G2.rating} className="text-[16px]" />
          <span className={cn("text-[16px] font-medium", dark ? "text-white" : "text-surface")}>{G2.rating}/5</span>
        </span>
        <span className={cn("max-w-[220px] text-[14px] leading-[1.4]", dark ? "text-white/65" : "text-surface/60")}>
          A Leader in Data Labeling on G2,{" "}
          <span className={cn("underline-offset-4 group-hover:underline", dark ? "text-white" : "text-surface")}>read the reviews</span>
        </span>
      </span>
    </a>
  );
}
