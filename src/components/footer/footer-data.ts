export type FooterLink = { label: string; href: string };

export type FooterGroup = { title: string; links: FooterLink[] };

/* The footer's link columns, as on the Webflow site: the product, services
   and pricing pages live here rather than in the top nav. Each inner array is
   one column; a column can stack several groups. */
export const FOOTER_COLUMNS: FooterGroup[][] = [
  [
    {
      title: "Product & Services",
      links: [
        { label: "CVAT Online", href: "/cvat-online" },
        { label: "CVAT Community", href: "https://github.com/cvat-ai/cvat" },
        { label: "CVAT Enterprise", href: "/enterprise" },
        { label: "Computer Vision Annotation Services", href: "/annotation-services" },
        { label: "Audio Annotation Services", href: "/audio-annotation-services" },
      ],
    },
    {
      title: "Pricing",
      links: [
        { label: "CVAT Online", href: "/pricing/cvat-online" },
        { label: "CVAT Enterprise", href: "/pricing/enterprise" },
      ],
    },
  ],
  [
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "News", href: "/resources/blog-category/company-news" },
        { label: "Careers", href: "/careers" },
        { label: "Support", href: "/support" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
  [
    {
      title: "Resources",
      links: [
        { label: "Blog", href: "/resources/blog" },
        { label: "Docs", href: "https://docs.cvat.ai/docs/" },
        { label: "Changelog", href: "/resources/changelog" },
        { label: "Case Studies", href: "/resources/case-studies" },
        { label: "Academy", href: "/resources/academy" },
        { label: "Tutorials", href: "/resources/videos" },
        { label: "Guides", href: "/resources/playbooks" },
      ],
    },
  ],
  [
    {
      title: "Solutions",
      links: [
        { label: "Automotive", href: "/solutions/automotive-mobility" },
        { label: "Geospatial", href: "/solutions/geospatial-remote-sensing" },
        { label: "Infrastructure", href: "/solutions/infrastructure-ai" },
        { label: "Logistics", href: "/solutions/transportation-logistics" },
      ],
    },
  ],
];

export const LEGAL_LINKS: FooterLink[] = [
  { label: "Terms", href: "/terms-of-service" },
  { label: "Privacy", href: "/privacy" },
  { label: "Refund", href: "/refund-policy" },
  { label: "Fair Usage", href: "/fair-usage-policy" },
  { label: "Status", href: "https://status.cvat.ai" },
];

export const COMPLIANCE_BADGES = ["GDPR", "CCPA", "EU AI Act"] as const;
