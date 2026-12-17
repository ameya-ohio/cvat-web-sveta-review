import type { Metadata } from "next";
import { SalesDeck } from "@/components/deck/slides";
import "@/components/deck/deck.css";
import { featuredStories } from "@/app/resources/case-studies/stories";

/* The first-call sales deck, presented from the browser. Not indexed, not linked from the site. */

export const metadata: Metadata = {
  title: "CVAT",
  robots: { index: false, follow: false },
};

export default function DeckPage() {
  return <SalesDeck stories={featuredStories()} />;
}
