import { Card, Chips, Grid, Pill } from "./kit";
import { caseStudies } from "@/lib/content";

export const CASE_STUDIES_PATH = "/resources/case-studies";

export function CategoryChips({ category }: { category?: string }) {
  const cats = caseStudies.categories();
  return (
    <Chips
      items={[{ label: "All", href: CASE_STUDIES_PATH }, ...cats.map((c) => ({ label: c.name, href: `/resources/case-studies-category/${c.slug}` }))]}
      active={category ? `/resources/case-studies-category/${category}` : CASE_STUDIES_PATH}
    />
  );
}

export function CaseStudyGrid({ category }: { category?: string }) {
  const items = caseStudies.all().filter((c) => !category || c.meta.categories.includes(category));
  return (
    <>
      <CategoryChips category={category} />
      <Grid>
        {items.map((c) => (
          <Card
            key={c.slug}
            href={`/case-study/${c.slug}`}
            image={c.meta.hero_image}
            eyebrow={c.meta.industry.slice(0, 2).map((i) => (
              <Pill key={i} tone="orange">
                {i}
              </Pill>
            ))}
            title={c.meta.title}
          />
        ))}
      </Grid>
    </>
  );
}
