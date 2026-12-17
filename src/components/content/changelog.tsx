import { Card, Chips, Grid, Pill } from "./kit";
import { FeaturedCard, Pagination, paginate } from "./paged";
import { changelog } from "@/lib/content";
import { formatDate } from "@/lib/markdown";

export const CHANGELOG_PATH = "/resources/changelog";

export function changelogChips() {
  const idx = changelog.index();
  return [
    { label: "All", href: CHANGELOG_PATH },
    ...idx.categories.map((c) => ({ label: c.name, href: `/resources/changelog-category/${c.slug}` })),
  ];
}

/** Newest first; the index pages (1 featured + 6, then 6), a category shows all of its entries. */
export function ChangelogGrid({ category, page = 1 }: { category?: string; page?: number }) {
  const all = changelog.all().filter((e) => !category || e.meta.category_slug === category);
  const paged = category ? { featured: null, items: all, pages: 1 } : paginate(all, page);
  const lead = paged.featured;
  return (
    <>
      <Chips items={changelogChips()} active={category ? `/resources/changelog-category/${category}` : CHANGELOG_PATH} />
      {lead && (
        <FeaturedCard
          href={`${CHANGELOG_PATH}/${lead.slug}`}
          image={lead.meta.hero_image || lead.meta.thumbnail}
          label="Latest"
          eyebrow={
            <>
              <Pill tone="orange">{lead.meta.category}</Pill>
              {formatDate(lead.meta.date) && <time dateTime={lead.meta.date}>{formatDate(lead.meta.date)}</time>}
            </>
          }
          title={lead.meta.card_title || lead.meta.title}
          description={lead.meta.meta_description}
        />
      )}
      <Grid>
        {paged.items.map((e) => (
          <Card
            key={e.slug}
            href={`${CHANGELOG_PATH}/${e.slug}`}
            image={e.meta.thumbnail || e.meta.hero_image}
            eyebrow={
              <>
                <Pill tone="orange">{e.meta.category}</Pill>
                {formatDate(e.meta.date) && <time dateTime={e.meta.date}>{formatDate(e.meta.date)}</time>}
              </>
            }
            title={e.meta.card_title || e.meta.title}
          />
        ))}
      </Grid>
      {!category && <Pagination base={CHANGELOG_PATH} page={page} pages={paged.pages} />}
    </>
  );
}
