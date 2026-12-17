/*
 * Lead forms post to HubSpot's Forms API (no auth; the portal ID and form
 * GUIDs aren't secrets). Each site form maps to one HubSpot form:
 *
 *   NEXT_PUBLIC_HUBSPOT_PORTAL_ID          the HubSpot account (portal) ID
 *   NEXT_PUBLIC_HUBSPOT_FORM_SALES         "Talk to sales" (/sales)
 *   NEXT_PUBLIC_HUBSPOT_FORM_GENERAL       "General inquiries" (/general)
 *   NEXT_PUBLIC_HUBSPOT_FORM_PLAYBOOK      playbook downloads (/resources/*\/download)
 *   NEXT_PUBLIC_HUBSPOT_FORM_NEWSLETTER    newsletter signup (the Subscribe popup on articles)
 *
 * NEXT_PUBLIC_* values are inlined at build time, so they're set on the
 * service before it builds. Fields go to HubSpot's standard contact
 * properties; anything else is appended to the message, labelled, so a
 * HubSpot form only needs the standard fields.
 */

export type FormKey = "sales" | "general" | "playbook" | "newsletter";

const PORTAL = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID ?? "";
const FORMS: Record<FormKey, string> = {
  sales: process.env.NEXT_PUBLIC_HUBSPOT_FORM_SALES ?? "",
  general: process.env.NEXT_PUBLIC_HUBSPOT_FORM_GENERAL ?? "",
  playbook: process.env.NEXT_PUBLIC_HUBSPOT_FORM_PLAYBOOK ?? "",
  newsletter: process.env.NEXT_PUBLIC_HUBSPOT_FORM_NEWSLETTER ?? "",
};

export function formConfigured(key: FormKey): boolean {
  return Boolean(PORTAL && FORMS[key]);
}

const STANDARD: Record<string, string> = {
  "first-name": "firstname",
  firstname: "firstname",
  name: "firstname",
  "last-name": "lastname",
  lastname: "lastname",
  email: "email",
  "work-email": "email",
  phone: "phone",
  "phone-number": "phone",
  company: "company",
  "company-name": "company",
  website: "website",
  "company-website": "website",
  "job-title": "jobtitle",
  country: "country",
  message: "message",
  request: "message",
};

export async function submitLead(
  key: FormKey,
  values: Record<string, string>,
  labels: Record<string, string> = {},
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!formConfigured(key)) return { ok: false, error: "This form isn't connected yet." };
  const fields: { name: string; value: string }[] = [];
  const extra: string[] = [];
  for (const [k, v] of Object.entries(values)) {
    if (!v) continue;
    const std = STANDARD[k.toLowerCase()];
    if (std && std !== "message") fields.push({ name: std, value: v });
    else if (std !== "message") extra.push(`${labels[k] ?? k}: ${v}`);
  }
  const message = [values["Request"] ?? values["message"] ?? values["Message"] ?? "", ...extra].filter(Boolean).join("\n\n");
  if (message) fields.push({ name: "message", value: message });
  try {
    const res = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${PORTAL}/${FORMS[key]}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ fields, context: { pageUri: window.location.href, pageName: document.title } }),
    });
    if (!res.ok) return { ok: false, error: "Something went wrong. Please try again." };
    return { ok: true };
  } catch {
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}
