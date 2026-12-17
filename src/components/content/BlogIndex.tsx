import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { Chips } from "@/components/content/kit";
import { FeaturedCard, Pagination, paginate } from "@/components/content/paged";
import { BLOG_PATH, formatDate, getAllPosts, getBlogCategories } from "@/lib/blog";

export function blogChips() {
  return [{ label: "All", href: BLOG_PATH }, ...getBlogCategories().map((c) => ({ label: c.name, href: `/resources/blog-category/${c.slug}` }))];
}

/**
 * The blog index, newest first: page 1 leads with the newest post as the
 * featured card, then six; later pages have six. With a category, only that
 * category's posts, all on one page (as on Webflow's category pages).
 */
export function BlogIndex({ category, page = 1 }: { category?: { slug: string; name: string }; page?: number }) {
  const all = getAllPosts().filter((p) => !category || p.meta.category === category.name);
  const paged = category ? { featured: null, items: all, pages: 1 } : paginate(all, page);
  const posts = paged.items;
  const lead = paged.featured;
  return (
    <>
      <Nav />
      <main className="px-gutter pt-[clamp(40px,5vw,72px)] pb-[clamp(72px,9vw,128px)]">
        <header className="max-w-[760px]">
          <p className="font-mono text-[11px] tracking-[0.13em] text-surface/50 uppercase">{category ? "Blog" : "Resources"}</p>
          <h1 className="text-h1 mt-4">{category ? category.name : "Blog"}</h1>
          <p className="mt-5 text-[19px] leading-[1.5] text-surface/65">
            Guides, comparisons and field notes on data annotation for computer vision and audio AI.
          </p>
          <Chips items={blogChips()} active={category ? `/resources/blog-category/${category.slug}` : BLOG_PATH} />
        </header>

        {lead && (
          <FeaturedCard
            href={lead.href}
            image={lead.meta.hero_image}
            label="Latest"
            eyebrow={lead.meta.category && <span>{lead.meta.category}</span>}
            title={lead.meta.title}
            description={lead.meta.meta_description}
            footer={formatDate(lead.meta.publish_date) && <time dateTime={lead.meta.publish_date}>{formatDate(lead.meta.publish_date)}</time>}
          />
        )}

        {posts.length === 0 && !lead ? (
          <p className="mt-16 text-surface/55">No posts yet.</p>
        ) : (
          <ul className="mt-[clamp(40px,5vw,72px)] grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => {
              const date = formatDate(p.meta.publish_date);
              return (
                <li key={p.href}>
                  <Link href={p.href} className="group flex flex-col">
                    <div className="aspect-[2/1] overflow-hidden rounded-[14px] bg-paper">
                      {p.meta.hero_image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.meta.hero_image}
                          alt=""
                          width={1200}
                          height={600}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      )}
                    </div>
                    <h2 className="mt-5 text-[21px] leading-[1.25] font-semibold tracking-[-0.015em] text-balance group-hover:underline group-hover:decoration-surface/30 group-hover:underline-offset-4">
                      {p.meta.title}
                    </h2>
                    {p.meta.meta_description && (
                      <p className="mt-2 line-clamp-3 text-[15px] leading-[1.5] text-surface/65">{p.meta.meta_description}</p>
                    )}
                    {date && (
                      <time dateTime={p.meta.publish_date} className="mt-3 text-[13px] text-surface/50">
                        {date}
                      </time>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
        {!category && <Pagination base={BLOG_PATH} page={page} pages={paged.pages} />}
      </main>
      <Footer />
    </>
  );
}
