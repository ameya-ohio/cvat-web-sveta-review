import type { Metadata } from "next";
import { Breadcrumbs, Shell, Title, Lead } from "@/components/content/kit";
import { DownloadForm } from "@/components/content/DownloadForm";
import { resources } from "@/lib/content";
import { SITE_URL } from "@/lib/markdown";

const item = () => resources.playbooks().items.find((p) => p.slug === "labeling-specs-guide")!;

export function generateMetadata(): Metadata {
  const p = item();
  return { title: p.download_html_title, description: `Get the ${p.title}: a guide and template for writing data labeling specifications.`, alternates: { canonical: `${SITE_URL}${p.download_page}` } };
}

export default function LabelingSpecsDownloadPage() {
  const p = item();
  return (
    <Shell>
      <div className="mx-auto grid max-w-[1120px] items-start gap-12 lg:grid-cols-2">
        <div>
          <Breadcrumbs items={[{ label: "Resources", href: "/resources" }, { label: "Playbooks", href: "/resources/playbooks" }]} />
          <Title>{p.download_title}</Title>
          <Lead>{p.title}: a guide and a ready-to-fill template for writing labeling specifications your annotators can follow.</Lead>
          <DownloadForm playbook={p.slug} next="/resources/thankyou-pdf" />
        </div>
        {p.thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.thumbnail} alt="" className="w-full rounded-[14px] bg-paper" />
        )}
      </div>
    </Shell>
  );
}
