import type { Metadata } from "next";
import { Lead, Shell, Title } from "@/components/content/kit";
import { resources } from "@/lib/content";

const item = () => resources.playbooks().items.find((p) => p.slug === "labeling-specs-guide")!;

export function generateMetadata(): Metadata {
  return { title: item().thankyou_html_title, robots: { index: false, follow: true } };
}

export default function ThankYouPdfPage() {
  const p = item();
  return (
    <Shell>
      <div className="mx-auto max-w-[760px]">
        <Title>Thanks, you&rsquo;re all set!</Title>
        <Lead>Your copy of the {p.title} is ready.</Lead>
        <a
          href={p.file}
          download
          className="mt-8 inline-flex h-11 items-center rounded-full bg-surface px-6 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
        >
          Download the PDF
        </a>
      </div>
    </Shell>
  );
}
