"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { Play, Search } from "lucide-react";

export interface BrowserLesson {
  slug: string;
  /** Position in the course, from 1. */
  number: number;
  lecture: number;
  title: string;
  kind: "video" | "article";
  thumbnail?: string;
}

export function LessonCard({ l }: { l: BrowserLesson }) {
  return (
    <li>
      <Link href={`/academy/${l.slug}`} className="group flex flex-col">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[14px] bg-paper">
          {l.thumbnail && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={l.thumbnail} alt="" loading="lazy" className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
          )}
          {l.kind === "video" && (
            <span className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-sm">
              <Play className="ml-0.5 size-5 fill-surface text-surface" aria-hidden />
            </span>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px] text-surface/55">
          <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-medium ${l.kind === "video" ? "bg-orange/10 text-orange-deep" : "bg-paper text-surface/70"}`}>
            {l.kind === "video" ? "Video" : "Article"}
          </span>
          <span>
            Lesson {l.number} · Lecture {l.lecture}
          </span>
        </div>
        <h3 className="mt-2.5 text-[18px] leading-[1.35] font-semibold tracking-[-0.01em] text-balance group-hover:underline group-hover:decoration-surface/30 group-hover:underline-offset-4">
          {l.title}
        </h3>
      </Link>
    </li>
  );
}

/**
 * A search box over every lesson. While it's empty the page's own content (the
 * paged course) shows; with a query, the matching lessons from the whole course.
 */
export function AcademyBrowser({ lessons, children }: { lessons: BrowserLesson[]; children: ReactNode }) {
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const matches = useMemo(() => (needle ? lessons.filter((l) => l.title.toLowerCase().includes(needle)) : []), [needle, lessons]);

  return (
    <div className="mt-8 flex flex-col">
      <label className="relative block max-w-[480px]">
        <span className="sr-only">Search lessons</span>
        <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-surface/40" aria-hidden />
        <input
          id="academy-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search lessons"
          className="h-11 w-full rounded-full border border-surface/15 bg-white pr-4 pl-11 text-[15px] outline-none focus:border-surface/50"
        />
      </label>

      {!needle ? (
        children
      ) : matches.length === 0 ? (
        <p className="mt-12 text-surface/55">No lessons match &ldquo;{q}&rdquo;.</p>
      ) : (
        <ul className="mt-[clamp(32px,4vw,56px)] grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((l) => (
            <LessonCard key={l.slug} l={l} />
          ))}
        </ul>
      )}
    </div>
  );
}
