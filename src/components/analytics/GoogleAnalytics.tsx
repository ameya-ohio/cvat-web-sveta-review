"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { ADS_ID, GA_ID, HUBSPOT_PORTAL_ID, LI_PARTNER_ID, gaEnabled, track } from "@/lib/analytics";

/* Loads gtag, the LinkedIn Insight Tag and the HubSpot tracking code once for the whole site (live domain only) and turns clicks on HubSpot
   meetings links into book_meeting_click, so the server-rendered booking buttons need no client code of their own. */

const noop = () => () => {};

export function GoogleAnalytics() {
  const on = useSyncExternalStore(noop, gaEnabled, () => false); // false on the server, the real host on the client
  useEffect(() => {
    if (!on) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (a && /(^|\.)meetings\.hubspot\.com$/.test(new URL(a.href, location.href).hostname)) {
        track("book_meeting_click", { page_path: location.pathname, link_url: a.href });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [on]);

  if (!on) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');${ADS_ID ? `gtag('config','${ADS_ID}');` : ""}`}
      </Script>
      {HUBSPOT_PORTAL_ID && (
        <Script id="hs-script-loader" src={`https://js.hs-scripts.com/${HUBSPOT_PORTAL_ID}.js`} strategy="afterInteractive" />
      )}
      {LI_PARTNER_ID && (
        <Script id="linkedin-insight" strategy="afterInteractive">
          {`window._linkedin_partner_id="${LI_PARTNER_ID}";window._linkedin_data_partner_ids=window._linkedin_data_partner_ids||[];window._linkedin_data_partner_ids.push(window._linkedin_partner_id);(function(l){if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};window.lintrk.q=[]}var s=document.getElementsByTagName("script")[0];var b=document.createElement("script");b.type="text/javascript";b.async=true;b.src="https://snap.licdn.com/li.lms-analytics/insight.min.js";s.parentNode.insertBefore(b,s);})(window.lintrk);`}
        </Script>
      )}
    </>
  );
}
