import type { Metadata } from "next";
import { BlogIndex } from "@/components/content/BlogIndex";
import { BLOG_PATH, SITE_URL } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | CVAT.ai",
  description: "Guides, comparisons and field notes on data annotation for computer vision and audio AI, from the CVAT team.",
  alternates: { canonical: `${SITE_URL}${BLOG_PATH}` },
};

export default function BlogIndexPage() {
  return <BlogIndex />;
}
