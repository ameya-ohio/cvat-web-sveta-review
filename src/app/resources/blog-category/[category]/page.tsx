import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogIndex } from "@/components/content/BlogIndex";
import { SITE_URL, getBlogCategories } from "@/lib/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogCategories().map((c) => ({ category: c.slug }));
}

type Props = { params: Promise<{ category: string }> };
const find = (slug: string) => getBlogCategories().find((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).category);
  if (!c) return {};
  return { title: c.html_title, description: `CVAT blog posts: ${c.name}.`, alternates: { canonical: `${SITE_URL}/resources/blog-category/${c.slug}` } };
}

export default async function BlogCategoryPage({ params }: Props) {
  const c = find((await params).category);
  if (!c) notFound();
  return <BlogIndex category={c} />;
}
