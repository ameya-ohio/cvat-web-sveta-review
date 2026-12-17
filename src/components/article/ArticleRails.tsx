"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SubscribeDialog } from "./SubscribeDialog";

/*
 * The two side columns of an article page, kept small and light so they
 * frame the article instead of competing with it.
 *
 * Left: the table of contents. It marks the section being read and never
 * takes more than the top third of the screen; a long list scrolls inside
 * itself and keeps the current section in view.
 *
 * Right: a Subscribe button (opens the newsletter popup) near the top and "Recommended for you" anchored
 * at the bottom of the column.
 */

export interface TocHeading {
  id: string;
  text: string;
}

export interface RailItem {
  href: string;
  title: string;
  eyebrow?: string;
}

export function TocRail({ headings }: { headings: TocHeading[] }) {
  const [active, setActive] = useState<string | null>(headings[0]?.id ?? null);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const els = headings.map((h) => document.getElementById(h.id)).filter((e): e is HTMLElement => Boolean(e));
    if (!els.length) return;
    // The current section is the last heading that has passed the upper fifth of the screen.
    const update = () => {
      const line = window.innerHeight * 0.2;
      let current = els[0]!.id;
      for (const el of els) if (el.getBoundingClientRect().top - line <= 0) current = el.id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [headings]);

  // Keep the current section visible inside the list's own scroll area.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!list || !link) return;
    const top = link.offsetTop - list.offsetTop;
    if (top < list.scrollTop || top + link.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTo({ top: Math.max(0, top - list.clientHeight / 3), behavior: "smooth" });
    }
  }, [active]);

  if (!headings.length) return null;
  return (
    <nav aria-label="On this page">
      <ol ref={listRef} className="max-h-[33vh] overflow-y-auto overscroll-contain border-l border-surface/10 [scrollbar-width:none]">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              aria-current={active === h.id ? "location" : undefined}
              className={`-ml-px block border-l py-1 pl-3 text-[10px] leading-[1.5] font-thin transition-colors ${
                active === h.id ? "border-surface/70 text-surface/90" : "border-transparent text-surface/65 hover:text-surface/90"
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SideRail({ items, label = "Recommended for you" }: { items: RailItem[]; label?: string }) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="py-6">
        <SubscribeDialog className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-[8px] border border-surface/25 text-[16px] font-light text-surface/85 transition-colors hover:border-surface/60 hover:text-surface" />
      </div>
      {items.length > 0 && (
        <div>
          <p className="border-b border-surface/10 pb-2 text-[10px] font-thin text-surface/60">{label}</p>
          <ul className="flex flex-col divide-y divide-surface/10">
            {items.map((it) => (
              <li key={it.href}>
                <Link href={it.href} className="group block py-2">
                  {it.eyebrow && <span className="block text-[10px] font-thin text-surface/55">{it.eyebrow}</span>}
                  <span className="mt-0.5 block text-[10px] leading-[1.5] font-thin text-surface/65 transition-colors group-hover:text-surface/90">
                    {it.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
