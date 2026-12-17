/*
 * Copy for /contact, kept word for word from the Webflow page it replaces (the page ranks in search; only the
 * layout changes).
 */

export const INTRO = {
  title: "How can we help?",
  description: "Get in touch with our sales and support teams for demos, labeling service trial, or product questions.",
} as const;

export const CARDS = [
  { title: "Sales", body: "Talk to our sales team about CVAT for enterprises, labeling services, and pricing.", cta: { label: "Contact sales", href: "/sales" } },
  { title: "General Inquiries", body: "For press, partnerships, and other queries, contact us using the form below.", cta: { label: "Get in touch", href: "/general" } },
  { title: "Product Support", body: ["Have a question, issue, or feedback?", "Submit a ticket to our support team."], cta: { label: "Contact support", href: "/support" } },
  { title: "Resources", body: "Explore product updates, company news, guides, and tutorials.", cta: { label: "Explore", href: "/resources" } },
  { title: "Discord Community", body: "Get your questions answered in our Discord community.", cta: { label: "Join", href: "https://discord.gg/fNR3eXfk6C" } },
  { title: "Documentation", body: "Get an overview of CVAT's features, integrations, and how to use them.", cta: { label: "Read docs", href: "https://docs.cvat.ai/docs/" } },
] as const;

export const CLOSING = {
  title: "Get Started Today",
  description: "Build, scale, and deliver high-quality training data for your AI models with CVAT.",
  ctas: [
    { label: "Try CVAT Online", href: "https://app.cvat.ai/auth/register" },
    { label: "Talk to sales", href: "/sales" },
  ],
  note: "Free plan available • No credit card required • GDPR & CCPA compliant",
} as const;
