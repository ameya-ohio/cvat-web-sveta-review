/* GA4 for go.cvat.ai (CVAT's property, Sveta 11/10). Conversions: demo_requested (a company submitted the form) and
   book_meeting_click (any click to a rep's HubSpot meetings link; the booking itself happens on HubSpot). */

export const GA_ID = process.env.NEXT_PUBLIC_GA4_ID ?? "G-W44BN9E253";

/* LinkedIn Insight Tag for CVAT's Campaign Manager (Kyle 11/11): conversions and retargeting for the LinkedIn ads.
   Same live-domain rule as GA4. */
/* Google Ads (CVAT account): conversions fired straight from the site, beside the GA4 event of the same moment
   (Kyle 11/11; GA4 admin isn't ours, so no GA4 import). */
export const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "AW-18540684765";
/* The conversion is the company submitted (Kyle 11/20: his #1 metric), not the finished build: a visitor who closes the
   tab during the 2-3 min build, or whose company already has a page, is still a lead. Same "CVAT Demo Built" action. */
const ADS_CONVERSIONS: Record<string, string> = { demo_requested: `${ADS_ID}/FcMOCOeO7bUdEN3L8YhF` };

/* HubSpot tracking code (CVAT portal 52013193, Kyle 11/11): demo page visits show on HubSpot contacts and companies. */
export const HUBSPOT_PORTAL_ID = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID ?? "52013193";

export const LI_PARTNER_ID = process.env.NEXT_PUBLIC_LI_PARTNER_ID ?? "10085570";

/* GA4 only on the live domain (Kyle 11/10): the Railway test domain must not send traffic to CVAT's property. */
const GA_HOSTS = (process.env.NEXT_PUBLIC_GA4_HOSTS ?? "go.cvat.ai").split(",").map((h) => h.trim()).filter(Boolean);
export const gaEnabled = () => !!GA_ID && typeof window !== "undefined" && GA_HOSTS.includes(window.location.hostname);

type Gtag = (cmd: "event", name: string, params?: Record<string, unknown>) => void;

export function track(name: string, params: Record<string, unknown> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (!gaEnabled() || !gtag) return;
  gtag("event", name, { transport_type: "beacon", ...params });
  const sendTo = ADS_ID ? ADS_CONVERSIONS[name] : undefined;
  if (sendTo) gtag("event", "conversion", { send_to: sendTo, value: 1.0, currency: "USD", transport_type: "beacon" });
}
