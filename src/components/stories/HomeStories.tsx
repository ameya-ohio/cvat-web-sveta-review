import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CaseStudySlider } from "@/components/content/CaseStudySlider";
import { G2Rating } from "@/components/G2Rating";
import { featuredStories } from "@/app/resources/case-studies/stories";

/* The home page's customer stories: the case studies page's slider, with the G2 rating. */
export function HomeStories() {
  return (
    <section aria-labelledby="stories-title" className="bg-white px-gutter pt-[clamp(64px,10vh,120px)] pb-[clamp(56px,9vh,110px)] text-surface">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 md:mb-10">
        <div>
          <h2 id="stories-title" className="text-h2 max-w-[22ch] text-balance">
            Trusted by teams shipping real-world AI
          </h2>
          <G2Rating className="mt-5" />
        </div>
        <Link
          href="/resources/case-studies"
          className="inline-flex items-center gap-1.5 text-[15px] font-light text-surface/75 transition-colors hover:text-surface"
        >
          All customer stories <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden />
        </Link>
      </div>
      <CaseStudySlider slides={featuredStories()} />
    </section>
  );
}
