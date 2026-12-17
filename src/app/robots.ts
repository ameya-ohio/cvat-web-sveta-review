import type { MetadataRoute } from "next";
import { INDEXABLE } from "@/lib/indexing";

/* go.cvat.ai is for ads and demo pages only (Sveta 11/10): crawlers may fetch pages but every page says noindex, so
   nothing competes with cvat.ai. Crawling stays allowed so search engines can see the noindex. */
export default function robots(): MetadataRoute.Robots {
  return INDEXABLE ? { rules: { userAgent: "*", allow: "/" }, sitemap: "https://www.cvat.ai/sitemap.xml" } : { rules: { userAgent: "*", allow: "/" } };
}
