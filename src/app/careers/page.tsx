import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader, Shell } from "@/components/content/kit";
import { jobs } from "@/lib/content";
import { SITE_URL } from "@/lib/markdown";

export function generateMetadata(): Metadata {
  const c = jobs.careers();
  return { title: c.html_title, description: c.meta_description, alternates: { canonical: `${SITE_URL}/careers` } };
}

export default function CareersPage() {
  const c = jobs.careers();
  return (
    <Shell>
      <SectionHeader eyebrow="Company" title={c.title} intro={c.meta_description} />
      <ul className="mt-[clamp(40px,5vw,64px)] flex max-w-[960px] flex-col gap-4">
        {jobs.all().map((j) => (
          <li key={j.slug}>
            <Link href={`/job/${j.slug}`} className="group block rounded-[14px] border border-surface/10 p-6 transition-colors hover:border-surface/30">
              <h2 className="text-[22px] font-semibold tracking-[-0.015em] group-hover:underline group-hover:decoration-surface/30 group-hover:underline-offset-4">
                {j.meta.title}
              </h2>
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-surface/55">
                {j.meta.employment_type && <span>{j.meta.employment_type}</span>}
                {j.meta.location && <span>{j.meta.location}</span>}
              </p>
              {j.meta.summary && <p className="mt-3 line-clamp-3 text-[15px] leading-[1.55] text-surface/70">{j.meta.summary}</p>}
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
