import type { Metadata } from "next";
import { DemoHeader } from "@/components/abx/DemoHeader";
import { H1, PAGE } from "@/components/contact/ContactSections";
import { SdrDemoBuilder } from "@/components/instant-demo/SdrDemoBuilder";

/* go.cvat.ai/build: the SDR demo builder (Kyle 11/11). Not linked from anywhere; no passcode on the form (Kyle 11/20), the API sends it. */

export const metadata: Metadata = { title: "Build a CVAT demo link", robots: { index: false, follow: false } };

export default function SdrBuildPage() {
  return (
    <>
      <DemoHeader />
      <main className={`${PAGE} pb-[clamp(56px,6vw,96px)]`}>
        <div className="mx-auto max-w-[760px]">
          <h1 className={H1}>Build a <span className="text-orange">demo link.</span></h1>
          <p className="mt-4 max-w-[600px] text-[17px] leading-[1.5] text-surface/70">
            A CVAT demo page built for one company, ready to send. Add the prospect, a call transcript or notes and the page
            is shaped around them.
          </p>
          <div className="mt-8 rounded-2xl bg-surface bg-[radial-gradient(120%_80%_at_100%_100%,rgba(255,115,0,0.22),transparent_60%)] p-[clamp(24px,3vw,40px)]">
            <SdrDemoBuilder />
          </div>
        </div>
      </main>
    </>
  );
}
