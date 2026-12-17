/*
 * Copy for /general, kept word for word from the Webflow page it replaces (the page ranks in search; only the
 * layout changes).
 */

import type { FormField } from "@/components/site/HubSpotForm";

export const INTRO = {
  title: "General Inquiries",
  description: "Reach out to discuss partnership, co-marketing or investment opportunities with CVAT team.",
} as const;

export const LINKS = [
  { text: "Questions about our plans, pricing, or request a demo?", link: { label: "Talk to sales", href: "/sales" } },
  { text: "Technical issues or product questions?", link: { label: "Contact support", href: "/support" } },
  { text: "Want to join CVAT?", link: { label: "See open positions", href: "/careers" } },
] as const;

/** Fields as on the Webflow form; submissions go to the HubSpot general form (src/lib/hubspot.ts). */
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
      "name": "Company-Website",
      "type": "text",
      "label": "Company's Website",
      "required": true,
      "placeholder": "company.com"
    },
    {
      "name": "Work-Email",
      "type": "email",
      "label": "Work Email",
      "required": true,
      "placeholder": "john@company.com"
    },
    {
      "name": "What-brings-you-here",
      "type": "radio",
      "label": "What brings you here?",
      "required": true,
      "options": [
        "Investor",
        "Media",
        "Partner",
        "Other"
      ]
    },
    {
      "name": "Request",
      "type": "textarea",
      "label": "How can we help?",
      "required": true,
      "placeholder": "Tell us about your company's needs"
    },
    {
      "name": "Terms-Of-Service",
      "type": "checkbox",
      "label": "I agree to CVAT marketing emails. I can opt out anytime.",
      "required": false
    }
  ],
  "submit": "Send message",
  "success": "Thank you for your request! We will contact you shortly.",
  "note": "By submitting the form you accept CVAT's [Privacy Policy](/privacy)."
};
