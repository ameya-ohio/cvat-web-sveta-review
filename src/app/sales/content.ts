/*
 * Copy for /sales, kept word for word from the Webflow page it replaces (the page ranks in search; only the
 * layout changes).
 */

import type { FormField } from "@/components/site/HubSpotForm";

export const INTRO = { title: "Talk to our Sales team" } as const;

export const OFFERS = [
  {
    title: "Request a quote for CVAT Enterprise",
    body: "Discover the value of CVAT’s self-hosted version for your enterprise and explore our custom plans and pricing.",
  },
  {
    title: "Order labeling services",
    body: "Explore CVAT professional annotation services, its pricing, and get a custom quote based on your data volume, complexity and timeline.",
  },
] as const;

export const SUPPORT = { text: "Technical issues or product questions?", link: { label: "Contact support", href: "/support" } } as const;

export const LOGOS_TITLE = "Trusted by leading AI teams";

/** Fields as on the Webflow form; submissions go to the HubSpot sales form (src/lib/hubspot.ts). */
export const FORM: { fields: FormField[]; submit: string; success: string; note: string } = {
  "fields": [
    {
      "name": "First-Name",
      "type": "text",
      "label": "First Name",
      "required": true,
      "placeholder": "John"
    },
    {
      "name": "Last-Name",
      "type": "text",
      "label": "Last Name",
      "required": true,
      "placeholder": "Smith"
    },
    {
      "name": "Work-Email",
      "type": "email",
      "label": "Work Email",
      "required": true,
      "placeholder": "john@company.com"
    },
    {
      "name": "Phone-Number",
      "type": "tel",
      "label": "Phone Number",
      "required": false,
      "placeholder": "+(xxx) xxx-xxxx"
    },
    {
      "name": "Company-Website",
      "type": "text",
      "label": "Company's Website",
      "required": true,
      "placeholder": "company.com"
    },
    {
      "name": "What-brings-you-here",
      "type": "radio",
      "label": "What product or service are you interested in?",
      "required": true,
      "options": [
        "CVAT Enterprise",
        "Labeling Services",
        "CVAT Online"
      ]
    },
    {
      "name": "Request",
      "type": "textarea",
      "label": "How can we help?",
      "required": true,
      "placeholder": "Tell us about your company's needs"
    }
  ],
  "submit": "Send message",
  "success": "Thank you for your request! We will contact you shortly.",
  "note": "By submitting the form you accept CVAT's [Privacy Policy](/privacy).\n\nWe will use your info only to follow up on your request –  \nno spam, we promise."
};

/** Links elsewhere on the site point at /sales#enterprise and /sales#services; the form arrives with that choice made. */
export const PRESELECT = { field: "What-brings-you-here", byHash: { enterprise: "CVAT Enterprise", services: "Labeling Services", online: "CVAT Online" } };
