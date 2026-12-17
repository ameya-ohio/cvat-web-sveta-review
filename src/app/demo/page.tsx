import type { Metadata } from "next";
import { InstantDemoLanding } from "@/components/instant-demo/InstantDemoLanding";

/* Self-serve demo (the ads' destination): enter your company website, get a tailored demo page built on the spot. */

export const metadata: Metadata = {
  title: "Get your instant CVAT demo",
  description: "Enter your company website and get a live CVAT demo built around your industry and your kind of data. No meeting needed.",
};

export default function InstantDemoPage() {
  return <InstantDemoLanding />;
}
