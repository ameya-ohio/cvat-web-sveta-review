import Link from "next/link";
import { Chips, Pill } from "./kit";
import { AcademyBrowser, LessonCard, type BrowserLesson } from "./AcademyBrowser";
import { FeaturedCard, Pagination, paginate } from "./paged";
import { academy, type Entry, type LessonMeta } from "@/lib/content";
import { cn } from "@/lib/utils";

export const ACADEMY_PATH = "/resources/academy";

export function academyChips() {
  return [
    { label: "All", href: ACADEMY_PATH },
    { label: "Videos", href: "/resources/academy-category/videos" },
    { label: "Articles", href: "/resources/academy-category/articles" },
  ];
}

const lessonsBySlug = () => new Map(academy.all().map((l) => [l.slug, l]));

const KIND = { video: "Video", article: "Article" } as const;

/** The course, lecture by lecture; optionally only one kind of lesson. */
export function CourseOutline({ kind, current, compact }: { kind?: "video" | "article"; current?: string; compact?: boolean }) {
  const byslug = lessonsBySlug();
  const course = academy.course();
  return (
    <ol className={cn("flex flex-col", compact ? "gap-5" : "mt-[clamp(40px,5vw,64px)] gap-8")}>
      {course.lectures.map((lec) => {
        const lessons = lec.lessons.map((s) => byslug.get(s)).filter((l): l is Entry<LessonMeta> => Boolean(l) && (!kind || l!.meta.kind === kind));
        if (!lessons.length) return null;
        return (
          <li key={lec.number} className={cn(!compact && "border-t border-surface/10 pt-6")}>
            <p className={cn("font-semibold tracking-[-0.01em]", compact ? "text-[14px]" : "text-[19px]")}>
              <span className="text-surface/45">Lecture {lec.number}.</span> {lec.title}
            </p>
            <ul className={cn("flex flex-col", compact ? "mt-2 gap-1.5" : "mt-3 gap-2")}>
              {lessons.map((l) => (
                <li key={l.slug}>
                  <Link
                    href={`/academy/${l.slug}`}
                    aria-current={current === l.slug ? "page" : undefined}
                    className={cn(
                      "flex items-start gap-2.5 hover:text-surface",
                      compact ? "text-[13px] leading-[1.45]" : "text-[16px] leading-[1.5]",
                      current === l.slug ? "font-medium text-surface" : "text-surface/70",
                    )}
                  >
                    {!compact && <Pill tone={l.meta.kind === "video" ? "orange" : "plain"}>{KIND[l.meta.kind]}</Pill>}
                    <span>{l.meta.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}

/** Every lesson in course order, numbered from 1. */
function courseLessons(): BrowserLesson[] {
  return academy.all().map((l, i) => ({
    slug: l.slug,
    number: i + 1,
    lecture: l.meta.lecture,
    title: l.meta.title,
    kind: l.meta.kind,
    ...(l.meta.thumbnail ? { thumbnail: l.meta.thumbnail } : {}),
  }));
}

/**
 * The course in lesson order. The index pages it: lesson 1 as the featured
 * card and lessons 2-7 on page 1, then six a page. A kind (videos, articles)
 * shows all of its lessons on one page.
 */
export function AcademyIndex({ kind, page = 1 }: { kind?: "video" | "article"; page?: number }) {
  const all = courseLessons();
  const shown = all.filter((l) => !kind || l.kind === kind);
  const paged = kind ? { featured: null, items: shown, pages: 1 } : paginate(shown, page);
  const lead = paged.featured;
  const leadMeta = lead ? academy.get(lead.slug)?.meta : undefined;
  return (
    <>
      <Chips items={academyChips()} active={kind ? `/resources/academy-category/${kind === "video" ? "videos" : "articles"}` : ACADEMY_PATH} />
      <AcademyBrowser lessons={all}>
        {lead && (
          <FeaturedCard
            href={`/academy/${lead.slug}`}
            image={leadMeta?.hero_image || lead.thumbnail}
            label="Start here"
            eyebrow={
              <>
                <Pill tone={lead.kind === "video" ? "orange" : "plain"}>{KIND[lead.kind]}</Pill>
                <span>
                  Lesson {lead.number} · Lecture {lead.lecture}
                </span>
              </>
            }
            title={lead.title}
            description={leadMeta?.meta_description}
          />
        )}
        <ul className="mt-[clamp(40px,5vw,64px)] grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {paged.items.map((l) => (
            <LessonCard key={l.slug} l={l} />
          ))}
        </ul>
        {!kind && <Pagination base={ACADEMY_PATH} page={page} pages={paged.pages} />}
      </AcademyBrowser>
    </>
  );
}

/** Previous and next lesson in course order. */
export function LessonPager({ slug }: { slug: string }) {
  const all = academy.all();
  const i = all.findIndex((l) => l.slug === slug);
  const prev = i > 0 ? all[i - 1] : null;
  const next = i >= 0 && i < all.length - 1 ? all[i + 1] : null;
  return (
    <nav aria-label="Lessons" className="mt-14 grid gap-4 border-t border-surface/10 pt-8 sm:grid-cols-2">
      {prev ? (
        <Link href={`/academy/${prev.slug}`} className="group rounded-[14px] border border-surface/10 p-5 hover:border-surface/30">
          <span className="text-[13px] text-surface/50">Previous</span>
          <span className="mt-1 block text-[16px] font-medium group-hover:underline">{prev.meta.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={`/academy/${next.slug}`} className="group rounded-[14px] border border-surface/10 p-5 text-right hover:border-surface/30">
          <span className="text-[13px] text-surface/50">Next</span>
          <span className="mt-1 block text-[16px] font-medium group-hover:underline">{next.meta.title}</span>
        </Link>
      )}
    </nav>
  );
}
