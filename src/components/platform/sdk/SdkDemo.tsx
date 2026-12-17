"use client";

import { useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";
import { CodeBlock } from "./CodeBlock";
import { CreateResult, ExportResult, PrelabelResult, PytorchResult, QaResult } from "./ShelfResults";
import { TypedTerminal, type TermStep } from "./TypedTerminal";
import { BrandGradient } from "@/components/brand/BrandGradient";

/* The centerpiece (after ai-sdk.dev): tabs walk the pipeline left to right (import, pre-label, QA, export, train), with
   the real SDK code on the left and what it produces on the right. Code follows CVAT's own cvat-sdk/examples and docs. */

const CLIENT = `with make_client("https://app.cvat.ai", access_token=TOKEN) as client:`;

type Mode = "python" | "cli";
const TABS: readonly { id: string; label: string; file: string; code: string; cli?: readonly TermStep[]; result: (mode: Mode) => ReactNode }[] = [
  {
    id: "create",
    label: "Import",
    file: "create_project.py",
    code: `from cvat_sdk import make_client, models
from cvat_sdk.core.proxies.tasks import ResourceType

${CLIENT}
    project = client.projects.create(models.ProjectWriteRequest(
        name="Shelf audit",
        labels=[models.PatchedLabelRequest(name=n)
                for n in ["product", "price_tag", "gap"]],
    ))
    task = client.tasks.create_from_data(
        spec=models.TaskWriteRequest(
            name="Store 14", project_id=project.id, segment_size=750,
        ),
        resource_type=ResourceType.SHARE,
        resources=keys,  # object keys in your bucket
        data_params={"cloud_storage_id": 7},
    )
    for job, user in zip(task.get_jobs(), annotators):
        job.update(models.PatchedJobWriteRequest(assignee=user.id))
`,
    cli: [
      {
        cmd: `cvat-cli project create "Shelf audit" --labels '[{"name": "product"}, {"name": "price_tag"}, {"name": "gap"}]'`,
        out: [{ t: "12" }],
      },
      {
        cmd: 'cvat-cli task create "Store 14" --project_id 12 --segment_size 750 --cloud_storage_id 7 --use_cache --filename_pattern "*" share manifest.jsonl',
        out: [{ t: "412" }],
      },
    ],
    result: () => <CreateResult />,
  },
  {
    id: "prelabel",
    label: "Pre-label",
    file: "prelabel.py",
    code: `import cvat_sdk.auto_annotation as cvataa
from cvat_sdk import make_client, models

my_model = load_model("shelf-detector-v3.pt")  # your weights

class ShelfDetector:  # your model, wrapped
    spec = cvataa.DetectionFunctionSpec(labels=[
        cvataa.label_spec(name, i, type="rectangle")
        for i, name in enumerate(["product", "price_tag", "gap"])
    ])

    def detect(self, context, image) -> list[models.LabeledShapeRequest]:
        return [
            cvataa.rectangle(label, box)
            for box, label, score in my_model(image)
            if score >= (context.conf_threshold or 0)
        ]

${CLIENT}
    cvataa.annotate_task(client, task.id, ShelfDetector(), conf_threshold=0.5)

# or serve it to your whole team from your own GPUs:
#   cvat-cli function create-native "Shelf detector" ...
#   cvat-cli function run-agent <id>
`,
    cli: [
      {
        cmd: "cvat-cli task auto-annotate 412 --function-file shelf_detector.py",
        out: [{ t: "100%|██████████| 18000/18000" }],
      },
    ],
    result: (mode) => <PrelabelResult mode={mode} />,
  },
  {
    id: "qa",
    label: "QA",
    file: "quality.py",
    code: `${CLIENT}
    task = client.tasks.create_from_data(
        spec=models.TaskWriteRequest(
            name="Store 14", project_id=project.id,
            consensus_replicas=3,  # each job labeled by 3 people
        ),
        resource_type=ResourceType.SHARE, resources=keys,
        data_params={
            "cloud_storage_id": 7,
            "validation_params": {  # gold frames with known answers
                "mode": "gt", "frame_selection_method": "random_uniform",
                "frame_count": 300,
            },
        },
    )
    client.api_client.consensus_api.create_merge(
        models.ConsensusMergeCreateRequest(task_id=task.id))

    for job in task.get_jobs():  # specialist review
        job.update(models.PatchedJobWriteRequest(
            stage="validation", assignee=reviewer.id))

    quality = client.api_client.quality_api  # your bar
    quality.create_settings_requirements(models.QualityRequirementRequest(
        settings_id=settings.id, name="Product boxes",
        annotation_type="rectangle", metric="precision", required_score=0.95))
    quality.create_report(quality_report_create_request=
        models.QualityReportCreateRequest(task_id=task.id))
`,
    result: () => <QaResult />,
  },
  {
    id: "export",
    label: "Export",
    file: "export.py",
    code: `from cvat_sdk.core.proxies.types import Location

${CLIENT}
    task.export_dataset(
        "COCO 1.0", "shelf_audit.zip",
        include_images=False,
        location=Location.CLOUD_STORAGE,
        cloud_storage_id=7,
    )
`,
    cli: [
      {
        cmd: 'cvat-cli task export-dataset --format "COCO 1.0" 412 shelf_audit.zip',
        out: [{ t: "100%|██████████| 4.2M/4.2M" }],
      },
    ],
    result: (mode) => <ExportResult local={mode === "cli"} />,
  },
  {
    id: "pytorch",
    label: "Train",
    file: "train.py",
    code: `from torch.utils.data import DataLoader
from cvat_sdk import make_client
from cvat_sdk.pytorch import TaskVisionDataset, ExtractBoundingBoxes

# CVAT doesn't train; it hands the labeled task to your training code
${CLIENT}
    dataset = TaskVisionDataset(
        client, task.id,
        label_name_to_index={"product": 0, "price_tag": 1, "gap": 2},
        target_transform=ExtractBoundingBoxes(
            include_shape_types=["rectangle"],
        ),
    )

image, target = dataset[1206]  # PIL image + its boxes and labels

loader = DataLoader(dataset, batch_size=8,
                    collate_fn=lambda batch: tuple(zip(*batch)))
# ...your training loop
`,
    result: () => <PytorchResult />,
  },
];

/* Ember wash behind the demo (brand gradient system, docs/brand/creative-color-system.html). */
const PANEL_SEED = 1414;

export function SdkDemo() {
  const [tab, setTab] = useState(0);
  const [mode, setMode] = useState<Mode>("python");
  const [ref, seen] = useInView<HTMLDivElement>({ threshold: 0.45 });
  const t = TABS[tab];
  const m: Mode = t.cli ? mode : "python";
  return (
    <section aria-label="Code examples" className="bg-white px-gutter pt-[clamp(48px,5vw,72px)] text-surface">
      <div role="tablist" aria-label="Examples" className="mx-auto flex max-w-full gap-1 overflow-x-auto pb-1 [scrollbar-width:none] sm:justify-center">
        {TABS.map((x, i) => (
          <span key={x.id} className="flex flex-none items-center gap-1">
            {i > 0 ? <ChevronRight aria-hidden className="size-3.5 text-surface/30" strokeWidth={2} /> : null}
            <button
              type="button"
              role="tab"
              aria-selected={tab === i}
              onClick={() => setTab(i)}
              className={cn("flex-none rounded-full px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors", tab === i ? "bg-surface text-white" : "text-surface/55 hover:text-surface")}
            >
              {x.label}
            </button>
          </span>
        ))}
      </div>
      <div ref={ref} className="mt-5 overflow-hidden rounded-[4px]">
        <BrandGradient seed={PANEL_SEED} palette="Ember" composition="sweep" className="p-[clamp(12px,3vw,40px)]">
        <div key={`${t.id}-${m}`} className="grid animate-[layer-in_300ms_ease-out_both] gap-3 lg:grid-cols-[1.15fr_1fr] lg:gap-4">
          <div className="flex min-w-0 flex-col gap-2">
            <div className={cn("inline-flex self-start rounded-full bg-white/70 p-0.5 text-[12px]", !t.cli && "invisible")} role="group" aria-label="Language">
              {(["python", "cli"] as const).map((x) => (
                <button
                  key={x}
                  type="button"
                  aria-pressed={m === x}
                  onClick={() => setMode(x)}
                  className={cn("rounded-full px-3 py-1 font-medium transition-colors", m === x ? "bg-surface text-white" : "text-surface/60 hover:text-surface")}
                >
                  {x === "python" ? "Python" : "CLI"}
                </button>
              ))}
            </div>
            {m === "cli" && t.cli ? <TypedTerminal script={t.cli} start={seen} /> : <CodeBlock file={t.file} code={t.code} />}
          </div>
          <div className="flex min-w-0 items-start lg:pt-9">{seen ? t.result(m) : null}</div>
        </div>
        </BrandGradient>
      </div>
    </section>
  );
}

/* --- results, drawn from CVAT's own screens --- */


