/* A tailored demo page at /abx/demos/[company]. Each company is one content file in src/content/abx; the page reads it,
   so a new prospect is mostly new copy, new signals and a choice of demo scenario. */

export type Person = { name: string; title: string; photo?: string };

/** A dated, sourced event at the prospect (launch, rollout, contract) and the data it needs. */
export type Signal = {
  title: string;
  line: string;
  source: { name: string; date: string; url: string };
};

import type { DemoScenario } from "./scenarios";

export type AbxDemo = {
  slug: string;
  company: string;
  prospect: Person;
  /** Built from the self-serve /demo form: for "the <Company> team", no named prospect. */
  selfServe?: boolean;
  rep: Person & { bookingUrl: string };
  hero: { title: string; description: string };
  whyNow: { title: string; description: string; signals: readonly Signal[] };
  demo: { scenario: DemoScenario; title: string; description: string };
  help: { title: string; description: string; points: readonly { title: string; body: string }[] };
};
