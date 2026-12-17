import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 for photos cropped into tall bento tiles, where 75 shows artifacts.
  images: { qualities: [75, 90] },
  // URLs from the Webflow site: posts were also reachable at /blog/<slug>.
  async redirects() {
    return [
      { source: "/blog", destination: "/resources/blog", permanent: true },
      { source: "/blog/:slug", destination: "/resources/blog/:slug", permanent: true },
      // Legal URLs the redesign's footer first used; the pages keep their Webflow URLs.
      { source: "/terms-of-use", destination: "/terms-of-service", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      // The annotation services page's first URL.
      { source: "/platform/human-protocol", destination: "/platform/annotation-services", permanent: true },
      // More of Webflow's own redirects, still linked from migrated pages.
      { source: "/contact-us/enterprise", destination: "/contact", permanent: true },
      { source: "/contact-us", destination: "/", permanent: true },
      // Webflow's own redirects for renamed posts.
      { source: "/resources/blog/how-to-create-data-labeling-specifications", destination: "/resources/blog/how-to-create-data-annotation-guidelines", permanent: true },
      { source: "/resources/blog/an-introduction-to-automated-data-annotation-with-cvat-ai-cli", destination: "/resources/blog/automated-data-annotation-with-cli", permanent: true },
    ];
  },
};

export default nextConfig;
