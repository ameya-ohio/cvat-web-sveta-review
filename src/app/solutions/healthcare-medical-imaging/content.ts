import type { UseCase } from "@/components/solutions/UseCaseTabs";
import type { WorkflowTab } from "@/components/solutions/v2/WorkflowTabs";
import type { Mockups } from "@/components/solutions/v2/workflow-ui";

/* Copy and assets for the healthcare & medical imaging page. */
export const ASSETS = "/assets/solutions/healthcare";
const photo = (name: string, alt: string) => ({ src: `${ASSETS}/${name}.jpg`, width: 1200, height: 1200, alt });

export const HERO = {
  title: ["CVAT for Healthcare", "& Medical Imaging AI"],
  description:
    "CVAT turns surgical video, medical scans, and microscopy into validated training data for detection, segmentation, and clinical decision support, trusted by teams like UIC Urology.",
  cta: { label: "Book a demo", href: "/#demo" },
} as const;

export const USE_CASES_HEADING = "Turn Medical Imagery Into Expert-Verified Training Data";

export const USE_CASES: readonly UseCase[] = [
  {
    label: "Surgery",
    title: "Surgical video and anatomy recognition",
    description: "Segment anatomy and instruments frame by frame in surgical video.",
    image: photo("surgery", "Endoscopic view of two robotic instrument tips dissecting tissue during minimally invasive surgery"),
    annotations: [
      { label: "anatomy", swatch: "bg-[#ef4444]" },
      { label: "instrument", swatch: "bg-[#3b82f6]" },
      { label: "tissue_plane", swatch: "bg-[#facc15]" },
    ],
  },
  {
    label: "Radiology",
    title: "Radiology and medical scans",
    description: "Outline organs, lesions, and nodules across X-ray, CT, and MRI.",
    image: photo("radiology", "Axial brain MRI slice with a small bright lesion in one hemisphere"),
    annotations: [
      { label: "lesion", swatch: "bg-[#ff7300]" },
      { label: "ventricle", swatch: "bg-[#3b82f6]" },
      { label: "white_matter", swatch: "bg-[#14b8a6]" },
    ],
  },
  {
    label: "Microscopy",
    title: "Pathology and cell microscopy",
    description: "Count cells, nuclei, and dividing cells across every slide and well.",
    image: photo("pathology", "Fluorescence microscopy of cultured cells with blue nuclei and green cytoskeleton"),
    annotations: [
      { label: "cell", swatch: "bg-[#22c55e]" },
      { label: "nucleus", swatch: "bg-[#3b82f6]" },
      { label: "mitosis", swatch: "bg-[#ff7300]" },
    ],
  },
  {
    label: "Dental",
    title: "Dental imaging",
    description: "Label teeth, restorations, and caries on dental X-rays.",
    image: photo("dental", "Dental bitewing X-ray of molars and premolars with two metal fillings"),
    annotations: [
      { label: "tooth", swatch: "bg-[#14b8a6]" },
      { label: "restoration", swatch: "bg-[#3b82f6]" },
      { label: "caries", swatch: "bg-[#ef4444]" },
    ],
  },
  {
    label: "Ophthalmology",
    title: "Retinal and eye imaging",
    description: "Mark the optic disc, vessels, and lesions in fundus photos.",
    image: photo("ophthalmology", "Retinal fundus photo with the optic disc, branching vessels, and small yellow exudates"),
    annotations: [
      { label: "optic_disc", swatch: "bg-[#facc15]" },
      { label: "vessel", swatch: "bg-[#ef4444]" },
      { label: "exudate", swatch: "bg-[#ff7300]" },
    ],
  },
];

export const WORKFLOW: readonly WorkflowTab[] = [
  {
    label: "Integrate Seamlessly",
    title: "Start labeling without changing how you work",
    description: "Connect your de-identified imaging archive, existing labels, and review stages as they are. Nothing to re-plumb.",
    ui: "connect",
  },
  {
    label: "Accelerate Validation",
    title: "Clear labeling backlogs faster",
    description: "AI pre-labels every frame and scan. Your clinicians review and fix what it misses.",
    ui: "label",
  },
  {
    label: "Ship with Confidence",
    title: "Catch label errors before they reach training",
    description: "Every job is scored against ground truth, so only clean data reaches training.",
    ui: "review",
  },
];

/* How it works mockups: imaging sources, a chest X-ray (heart corrected, nodule verified), and a pathology honeypot. */
export const MOCKUPS: Mockups = {
  icon: "stethoscope",
  connect: {
    project: "chest-xray-v2",
    sources: [
      { source: "s3://surgical-video/deidentified", done: "Connected" },
      { source: "gs://radiology-archive/cxr-2026", done: "Connected" },
      { source: "azure://pathology/slides-q3", done: "Connected" },
      { source: "labels_v1 · COCO 1.0", done: "3,800 imported" },
      { source: "Annotation → Validation → Acceptance", done: "Mapped as-is" },
      { source: "webhook update:job → training", done: "Active" },
      { source: "annotation_protocol_v2.pdf", done: "Attached" },
    ],
  },
  label: {
    current: "Study 0418",
    frame: { src: `${ASSETS}/labelframe.jpg`, w: 1600, h: 1194 },
    cropX: 150,
    objects: [
      { id: "lung_1", label: "lung", box: [200, 165, 500, 850] },
      { id: "lung_2", label: "lung", box: [890, 165, 490, 850] },
      { id: "trachea_1", label: "trachea", box: [720, 20, 100, 400] },
      { id: "heart_1", label: "heart", box: [580, 560, 640, 500], fixed: [620, 620, 545, 400] },
      { id: "nodule_1", label: "nodule", box: [385, 283, 60, 60] },
    ],
    correct: "heart_1",
    verify: "nodule_1",
  },
  review: {
    honeypot: { src: `${ASSETS}/honeypot.jpg`, w: 1600, h: 1194 },
    crop: [100, 60, 1450, 560],
    boxes: [
      [290, 95, 70, 75],
      [720, 430, 85, 80],
      [1280, 290, 60, 85],
    ],
  },
};

/* UIC Urology has a full case study, so the card leads with results from it. Logo is the UIC roundel from the
   College of Medicine wordmark (the full wordmark is unreadable at tile size); photo is generated. */
export const STORY = {
  company: "UIC Urology",
  logo: { src: "/assets/logos/uic-roundel.svg", width: 31, height: 31 },
  photo: {
    src: `${ASSETS}/uic-story.jpg`,
    width: 2400,
    height: 1028,
    alt: "Operating room with a multi-arm surgical robot over a draped table and the surgeon console behind it",
    position: "object-center",
  },
  statement: "Real-time anatomy recognition in the robotic OR, built on surgeon-reviewed labels.",
  stats: [
    { value: "1,500+", label: "annotated surgical frames" },
    { value: "Live", label: "prototype on the robot console" },
  ],
  href: "https://www.cvat.ai/case-study/uic-urology",
  glass: "dark",
} as const;

export const CLOSING_CTA = {
  title: ["CVAT is how ML teams", "ship medical AI."],
  cta: { label: "Book a demo", href: "/#demo" },
  image: { src: `${ASSETS}/cta-mri.jpg`, alt: "Quiet MRI suite at night with city lights beyond the window" },
} as const;
