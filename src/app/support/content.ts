/*
 * Copy for /support, kept word for word from the Webflow page it replaces (the page ranks in search; only the
 * layout changes).
 */

export const INTRO = {
  title: "Contact support",
  description: "Chat with us about product support, resolve billing questions, or provide feedback.",
} as const;

export const LINKS = [
  { text: "Want to learn more about our enterprise plans and labeling services?", link: { label: "Talk to sales", href: "/sales" } },
  { text: "Get an overview of CVAT's features, integrations, and how to use them.", link: { label: "Visit Docs", href: "https://docs.cvat.ai/docs/" } },
] as const;

export const PRODUCTS = {
  title: "Which product do you need help with?",
  items: [
    { title: "CVAT Community", body: "Submit an issue or feature request via our GitHub.", cta: { label: "Go to GitHub", href: "https://github.com/cvat-ai/cvat/issues" } },
    {
      title: "CVAT Online",
      body: [
        "Contact CVAT Support Team by submitting a ticket on our Help Desk.",
        "Response time for support tickets will vary depending on plan type and severity of the issue.",
      ],
      cta: { label: "Open ticket", href: "https://youtrack.cvat.ai/form/447d9c98-ab4b-466e-bf9d-004f01b22f73" },
    },
  ],
} as const;
