import Image from "next/image";
import { G2Rating } from "@/components/G2Rating";
import { H2, SECTION } from "@/components/services/ServiceSections";
import { caseStudies } from "@/lib/content";
import { cn } from "@/lib/utils";

/** "Why AI teams choose CVAT…": the G2 rating and the first six customer testimonials, as the Webflow pages showed them. */
export function Reviews({ title = "Why AI teams choose CVAT for labeling their data" }: { title?: string }) {
  const reviews = caseStudies.testimonials().testimonials.slice(0, 6);
  return (
    <section aria-labelledby="reviews-title" className={SECTION}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="reviews-title" className={cn(H2, "max-w-[20ch]")}>
          {title}
        </h2>
        <G2Rating />
      </div>
      <ul className="mt-[clamp(40px,5vw,64px)] grid gap-[clamp(12px,1.4vw,20px)] md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((t) => (
          <li key={t.name} className="flex flex-col rounded-2xl bg-[#f4f4f1] p-[clamp(20px,2.4vw,32px)]">
            <blockquote className="flex-1 text-[16px] leading-[1.5] tracking-[-0.015em]">&ldquo;{t.quote}&rdquo;</blockquote>
            <div className="mt-8 flex items-center gap-3">
              <Image src={t.photo} alt="" width={48} height={48} className="size-11 rounded-full object-cover" />
              <div className="text-[14px] leading-[1.35]">
                <p>{t.name}</p>
                <p className="text-surface/55">
                  {t.title}, {t.company}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
