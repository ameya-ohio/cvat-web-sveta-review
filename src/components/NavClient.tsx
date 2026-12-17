"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Star } from "lucide-react";
import { GitHubIcon } from "./icons";
import { PillButton } from "./PillButton";

type Item = { label: string; href: string; image?: string };
type NavEntry = { label: string; href?: string; title?: string; image?: string; items?: readonly Item[] };

const img = (n: string) => `/assets/nav/${n}.webp`;

const NAV: readonly NavEntry[] = [
  {
    label: "Platform",
    title: "Platform",
    image: img("annotation"),
    items: [
      { label: "Annotation & Labeling", href: "/platform/annotation", image: img("annotation") },
      { label: "AI Automation", href: "/platform/ai-automation", image: img("automation") },
      { label: "SDK / API", href: "/platform/sdk-api", image: img("sdk") },
      { label: "Annotation Services", href: "/platform/annotation-services", image: img("human") },
    ],
  },
  {
    label: "Solutions",
    title: "By industry",
    image: img("automotive"),
    items: [
      { label: "Automotive", href: "/solutions/automotive-mobility-ai", image: img("automotive") },
      { label: "Geospatial", href: "/solutions/geospatial-remote-sensing-ai", image: img("geospatial") },
      { label: "Infrastructure", href: "/solutions/infrastructure-utilities-ai", image: img("infrastructure") },
      { label: "Logistics", href: "/solutions/transportation-logistics-ai", image: img("logistics") },
      { label: "Healthcare", href: "/solutions/healthcare-medical-imaging", image: img("healthcare") },
      { label: "Manufacturing", href: "/solutions/manufacturing-industrial", image: img("manufacturing") },
      { label: "Agriculture", href: "/solutions/agriculture-agritech", image: img("agriculture") },
      { label: "Sports & Media", href: "/solutions/sports-media", image: img("sports") },
      { label: "Environmental", href: "/solutions/environmental-monitoring", image: img("environmental") },
      { label: "Security & Safety", href: "/solutions/security-safety", image: img("security") },
    ],
  },
  { label: "Pricing", href: "/#pricing" },
  {
    label: "Resources",
    title: "Resources",
    image: img("resources"),
    items: [
      { label: "All Resources", href: "/resources", image: img("resources") },
      { label: "Blog", href: "/resources/blog", image: img("resources") },
      { label: "Changelog", href: "/resources/changelog", image: img("automation") },
      { label: "Case Studies", href: "/resources/case-studies", image: img("resources") },
      { label: "Academy", href: "/resources/academy", image: img("annotation") },
      { label: "Docs", href: "https://docs.cvat.ai", image: img("annotation") },
    ],
  },
];

/** One top-level entry with its slide-down panel. Open/close is pure CSS (hover or focus-within). */
function MegaItem({ entry }: { entry: NavEntry }) {
  const [hover, setHover] = useState<string | null>(null);
  const items = entry.items ?? [];
  const images = [entry.image, ...items.map((i) => i.image)].filter((v, i, a): v is string => !!v && a.indexOf(v) === i);
  const current = hover ?? entry.image;

  return (
    <div
      className="kn-item"
      onKeyDown={(e) => {
        if (e.key === "Escape") (document.activeElement as HTMLElement | null)?.blur();
      }}
    >
      <button type="button" aria-haspopup="true" className="kn-trigger">
        {entry.label}
        <ChevronDown aria-hidden className="size-3.5 opacity-60" />
      </button>
      <div className="kn-panel">
        <div className="kn-inner">
          <div className="kn-content">
            <div onMouseLeave={() => setHover(null)}>
              <p className="kn-title">{entry.title}</p>
              <ul className="kn-links" data-cols={items.length > 6 ? 2 : undefined}>
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="kn-link"
                      onMouseEnter={() => setHover(item.image ?? null)}
                      onFocus={() => setHover(item.image ?? null)}
                      {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="kn-image" aria-hidden>
              {images.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element -- decorative menu art, swapped on hover
                <img key={src} src={src} alt="" data-on={src === current} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** `tinted` lets a page's header band run up behind the nav until the page scrolls (article pages). */
export function NavClient({ tone = "default", stars }: { tone?: "default" | "tinted"; stars: { count: number; label: string } }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-[#f1f1ed] px-gutter py-2 text-center text-[13px] leading-[1.35] text-surface">
        <span className="rounded-[3px] border border-surface px-1.5 py-px font-mono text-[10px] leading-[1.4] tracking-[0.1em] uppercase">
          news
        </span>
        <p>
          Beyond Vision: CVAT Goes Multimodal and Introduces Audio Annotation.{" "}
          <Link href="/#audio-annotation" className="font-medium underline decoration-surface/30 underline-offset-2 transition-colors hover:decoration-surface">
            Learn more <span aria-hidden>➔</span>
          </Link>
        </p>
      </div>

      <header
        className={`sticky top-0 z-[100] grid h-[84px] grid-cols-[1fr_auto_1fr] items-center px-gutter transition-[background-color,box-shadow] duration-200 max-lg:flex max-lg:justify-between ${
          scrolled ? "bg-white/90 shadow-[0_1px_0_rgba(26,26,26,0.07)] backdrop-blur-[10px]" : tone === "tinted" ? "bg-sand" : "bg-white/95"
        }`}
      >
        <nav aria-label="Main" className="kn-nav">
          {NAV.map((e) =>
            e.items ? (
              <MegaItem key={e.label} entry={e} />
            ) : (
              <div key={e.label} className="kn-item">
                <a href={e.href} className="kn-trigger">
                  {e.label}
                </a>
              </div>
            ),
          )}
        </nav>

        <Link href="/" aria-label="CVAT home" className="justify-self-center">
          <Image src="/images/cvat-logo-black.svg" alt="CVAT" width={88} height={16} priority className="h-4 w-auto" />
        </Link>

        <div className="flex items-center justify-self-end gap-5">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="rounded-full border border-surface/20 px-4 py-2 text-sm font-medium lg:hidden"
          >
            Menu
          </button>
          <a
            href="https://github.com/cvat-ai/cvat"
            target="_blank"
            rel="noreferrer"
            aria-label={`CVAT on GitHub, ${stars.count.toLocaleString("en-US")} stars`}
            className="hidden items-center gap-1.5 text-[15px] font-medium text-surface/80 transition-colors hover:text-surface lg:flex"
          >
            <GitHubIcon className="size-[19px]" />
            <span>{stars.label}</span>
            <Star aria-hidden className="size-3.5 fill-current" />
          </a>
          <div className="hidden lg:block">
            <PillButton href="/#demo" variant="soft">
              Book a demo
            </PillButton>
          </div>
        </div>
      </header>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[150] flex flex-col overflow-y-auto bg-white px-gutter pt-24 pb-10 text-surface lg:hidden">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute top-5 right-[var(--spacing-gutter)] font-mono text-[13px] tracking-[0.13em] uppercase"
          >
            Close
          </button>
          {NAV.map((e) => (
            <div key={e.label} className="border-b border-surface/12 py-3">
              {e.items ? (
                <>
                  <p className="font-mono text-[11px] tracking-[0.13em] text-surface/50 uppercase">{e.label}</p>
                  <ul className="mt-1.5">
                    {e.items.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="block py-1.5 text-[24px] font-medium tracking-[-0.02em]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <a href={e.href} onClick={() => setOpen(false)} className="block py-1 text-[24px] font-medium tracking-[-0.02em]">
                  {e.label}
                </a>
              )}
            </div>
          ))}
          <a
            href="https://github.com/cvat-ai/cvat"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-[17px] font-medium"
          >
            <GitHubIcon className="size-5" />
            GitHub · {stars.label}
            <Star aria-hidden className="size-4 fill-current" />
          </a>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PillButton href="/#demo">Book a demo</PillButton>
            <PillButton href="https://app.cvat.ai/auth/register" variant="outline">
              Get started
            </PillButton>
          </div>
        </div>
      )}
    </>
  );
}
