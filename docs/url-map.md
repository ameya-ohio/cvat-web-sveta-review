# URL map

Every public URL on www.cvat.ai, where its content lives, and the rules that
keep the URLs stable. All pages are statically generated at build time.

The Webflow site was migrated URL for URL: every one of the 218 URLs in
Webflow's sitemap (checked 2026-10-27) has a page here at the same path.
Pages listed under **Redesign** are new and weren't on Webflow.

## Conventions

- **Host:** canonical URLs are `https://www.cvat.ai/...` (`metadataBase` in
  `src/app/layout.tsx`).
- **No trailing slash.** This is the Next.js default and matches Webflow. A URL
  ending in `/` redirects to the same URL without it (308). The blog engine
  writes canonicals with a trailing slash; `src/lib/markdown.ts` strips it from
  canonicals, internal links and JSON-LD.
- **Content in the repo.** Pages are generated from `src/content/**`. Media for
  a page lives under `public/assets/<section>/<slug>/` and is served at
  `/assets/<section>/<slug>/...`.
- **Sitemaps.** `/sitemap.xml` lists every page (`src/app/sitemap.ts`). The
  blog also has its own at `/resources/blog/sitemap.xml`. Pages marked noindex
  are left out of both.

## Resources

| URL | Content | Count |
|---|---|---|
| `/resources` | Hub page: section tiles and the latest items (`src/content/resources/index.json`) | 1 |
| `/resources/blog` | Blog index | 1 |
| `/resources/blog/<path>` | `src/content/blog/<path>/{index.md, meta.json, schema.json}`. `<path>` may nest, e.g. `pillar/hub/page` for engine plans | 69 migrated |
| `/resources/blog-category/<slug>` | `src/content/blog/categories.json`, filtered on `meta.category`<br>Slugs: `annotation-101`, `annotation-economics`, `company-news`, `guides` (Labeling Guides), `industry-insights-reviews` (Industry Insights) | 5 |
| `/resources/changelog` | Changelog index (`src/content/changelog/index.json`) | 1 |
| `/resources/changelog/<slug>` | `src/content/changelog/<slug>/` | 54 |
| `/resources/changelog-category/<slug>` | `digest` (Monthly Digest), `feature-highlights` | 2 |
| `/resources/academy` | Course outline (`src/content/academy/course.json`: 16 lectures) | 1 |
| `/academy/<slug>` | `src/content/academy/<slug>/`: 17 articles, 24 videos. Lessons live at top-level `/academy/`, not under `/resources/` | 41 |
| `/resources/academy-category/<slug>` | `videos`, `articles` | 2 |
| `/resources/case-studies` | Case-study index (`src/content/case-studies/index.json`) | 1 |
| `/case-study/<slug>` | `src/content/case-studies/<slug>/`. Singular `case-study`, top level | 6 |
| `/resources/case-studies-category/<slug>` | `src/content/case-studies/categories.json` | 6 |
| `/resources/videos` | `src/content/resources/videos.json` (YouTube links) | 1 |
| `/resources/playbooks` | `src/content/resources/playbooks.json` | 1 |
| `/resources/labeling-specs-guide/download` | Playbook download form, which submits to HubSpot. Not in Webflow's sitemap, but linked | 1 |
| `/resources/thankyou-pdf` | PDF download after the form. noindex | 1 |

## Company and marketing

Two kinds of page, on purpose:

- **Top nav pages** (`/platform/*`, the redesigned solutions pages) are landing pages built to convert ad traffic.
- **Footer pages** (product, services, pricing, the Webflow solutions pages) are the organic pages, kept at their Webflow URLs so their rankings carry over.

| URL | Content |
|---|---|
| `/about`, `/press`, `/media-kit` | `src/content/site/<slug>.json` (blocks) |
| `/careers` | `src/content/jobs/careers.json` and the job list |
| `/job/<slug>` | `src/content/jobs/<slug>/`: 3 jobs, each with its own apply link |
| `/contact`, `/support`, `/general`, `/sales` | `src/content/site/<slug>.json`. `/general` and `/sales` have HubSpot forms |
| `/cvat-online`, `/enterprise` | `src/content/site/<slug>.json` |
| `/solutions/automotive-mobility`, `/solutions/geospatial-remote-sensing`, `/solutions/infrastructure-ai`, `/solutions/transportation-logistics` | The Webflow pages, kept at the URLs search engines rank (`src/content/site/solutions-<slug>.json`). The footer links here. Each one's redesigned counterpart is listed under Redesign |
| `/annotation-services`, `/audio-annotation-services` | `src/content/site/<slug>.json` |
| `/pricing/cvat-online`, `/pricing/enterprise` | `src/content/site/pricing-<slug>.json`. The CVAT Online plans calculator is in `src/components/site/Plans.tsx` |
| `/privacy`, `/terms-of-service`, `/refund-policy`, `/fair-usage-policy` | `src/content/pages/<slug>/` |

Marketing pages are typed blocks rendered by `src/components/site/Blocks.tsx`.
For lead forms, see `src/lib/hubspot.ts`. Each one needs
`NEXT_PUBLIC_HUBSPOT_PORTAL_ID` and its `NEXT_PUBLIC_HUBSPOT_FORM_*` GUID, set
before the build.

## Redesign (not on Webflow)

| URL | Notes |
|---|---|
| `/` | Home page |
| `/platform/annotation`, `/platform/ai-automation`, `/platform/sdk-api`, `/platform/human-protocol` | Product pages |
| `/solutions/automotive-mobility-ai`, `/solutions/geospatial-remote-sensing-ai`, `/solutions/infrastructure-utilities-ai`, `/solutions/transportation-logistics-ai` | Redesigned landing pages for these 4 industries. The top nav and ads point here |
| `/solutions/<industry>` for the other 6 industries | agriculture-agritech, environmental-monitoring, healthcare-medical-imaging, manufacturing-industrial, security-safety, sports-media |
| `/solutions/automotive-mobility/hero-options` | Design scratch page. noindex, not in the sitemap |
| `/abx/demos/<company>` | Account demos. noindex, not in the sitemap |

## Redirects (`next.config.ts`)

| From | To | Why |
|---|---|---|
| `/blog`, `/blog/<slug>` | `/resources/blog`, `/resources/blog/<slug>` | Older Webflow post URLs (the old JSON-LD still points at them) |
| `/resources/blog/how-to-create-data-labeling-specifications` | `/resources/blog/how-to-create-data-annotation-guidelines` | Webflow redirect for a renamed post |
| `/resources/blog/an-introduction-to-automated-data-annotation-with-cvat-ai-cli` | `/resources/blog/automated-data-annotation-with-cli` | Webflow redirect for a renamed post |
| `/contact-us/enterprise` | `/contact` | Webflow redirect, still linked from content |
| `/contact-us` | `/` | Webflow redirect |
| `/terms-of-use`, `/privacy-policy` | `/terms-of-service`, `/privacy` | Footer links the redesign first used |

Webflow's full 301 list (Site settings → Publishing → 301 redirects) hasn't
been exported. Only the redirects that migrated content links to are carried
over. Import the rest before switching the domain.

## Publishing from the blog engine

The engine (`seogeoaioworker-cvat`, `publish.target: github`) opens a pull
request on this repo for each article or release:

- **Content:** `src/content/blog/<path>/`
- **Hero image:** `public/assets/blog/<path>/header.png`

`<path>` is the article's reserved path minus `/resources/blog/`. Merging the PR
publishes the page at `/resources/blog/<path>`.
