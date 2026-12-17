/*
 * Copy for /cvat-online, kept word for word from the Webflow page it replaces (the page ranks in search; only the
 * layout changes). Images are the old page's own; videos stay on CVAT's own Cloudflare R2 storage, where the old
 * page played them from. FAQ answers are the old markup converted to markdown.
 */

import type { FaqItem } from "@/components/services/ServiceSections";

const A = "/assets/pages/cvat-online/v2";
const R2 = "https://pub-1b8d01dbb310489494b49cb3bc1b621e.r2.dev";
const SIGNUP = { label: "Try CVAT Online", href: "https://app.cvat.ai/auth/register" };

export const HERO = {
  title: "Cloud Data Annotation Platform for Vision & Audio AI",
  description:
    "Turn raw images, videos, 3D point clouds and audio into model-ready datasets. Run the full workflow from dataset distribution to AI-assisted labeling to quality review, all in one managed workspace.",
  cta: SIGNUP,
  secondary: { label: "Compare plans", href: "#flexible-plans" },
  video: `${R2}/Product_CVAT%20Online/CVAT%20Online_User%20Journey_Demo.mp4`,
} as const;

/** The old page's in-page feature menu. */
export const FEATURE_NAV = [
  { label: "Annotation Editor", href: "#editor" },
  { label: "AI Labeling", href: "#labeling" },
  { label: "Project Management", href: "#collab" },
  { label: "Quality Control", href: "#qa" },
  { label: "Analytics", href: "#analytics" },
  { label: "Integrations", href: "#integrations" },
] as const;

export const PLATFORM = {
  title: "All-in-one data annotation platform for AI teams",
  rows: [
    {
      id: "images",
      title: "Images",
      items: ["Detect objects with bounding boxes", "Segment scenes with pixel-level masks", "Segment instances with polygons", "Estimate poses with keypoints & skeletons"],
      images: [{ src: `${R2}/Home%20Page_Product/decoded/1.%20Image%20Bbox%20250%20.mp4`, alt: "Bounding boxes drawn on an image in CVAT" }],
    },
    {
      id: "videos",
      title: "Videos",
      items: ["Track any object across every frame", "Track skeleton graphs through movement"],
      images: [{ src: `${R2}/Home%20Page_Product/decoded/6.%20Video%20Skeleton%20Tracking2.mp4`, alt: "A skeleton tracked through a video in CVAT" }],
    },
    {
      id: "3d",
      title: "3D point clouds",
      items: ["Detect and classify objects in 3D spaces", "Track objects through point cloud sequences"],
      images: [{ src: `${R2}/Home%20Page_Product/decoded/8.%20Point%20Cloud%203D%20Tracking.mp4`, alt: "Cuboids tracked through a point cloud sequence in CVAT" }],
    },
    {
      id: "audio",
      title: "Audio",
      items: ["Transcribe multilingual speech into time-aligned text", "Detect and segment speech and sound events"],
      images: [{ src: `${R2}/Home%20Page_Product/decoded/9.%20Audio%20Transcription.mp4`, alt: "Speech transcribed on a waveform in CVAT" }],
    },
  ],
} as const;

export const EDITOR = {
  id: "editor",
  title: "Full-featured annotation editor for simple and complex vision tasks",
  description: "Create accurate labels with dedicated shapes, modes, and editing controls for classification, segmentation, and tracking.",
  image: { src: `${A}/01-screen-9.webp`, width: 2760, height: 1551 },
  points: [
    { title: "Multimodal data support", body: "Annotate images, videos, 3D LiDAR point clouds, and audio directly in your browser." },
    { title: "Diverse labeling shapes & tools", body: "Use the right annotation type for the task, from bounding boxes and polygons to pixel masks, skeletons, and 3D cuboids." },
    { title: "Multiple annotation modes", body: "Switch between dedicated modes for standalone objects, sequences, frame-level classes, and object attributes." },
    { title: "Advanced shape and track editing", body: "Refine and restructure annotations without redrawing them using snap, merge, group, split, join, and slice tools." },
    { title: "Video tracking and interpolation", body: "Track objects across frames with automatic shape interpolation between keyframes." },
    { title: "Purpose-built tools for 3D data", body: "Place, resize, rotate, and track cuboids in point clouds with projection views for precise positioning and orientation." },
    { title: "Bulk shape conversion", body: "Convert masks, polygons, and rectangles in bulk without recreating existing annotations." },
    { title: "Layers, filters, and canvas controls", body: "Organize the canvas to match your workflow with layers, object filters, visibility controls, image adjustments, and customizable shortcuts." },
  ],
} as const;

export const LABELING = {
  id: "labeling",
  title: "AI-assisted labeling with built-in and custom models",
  description: "Speed up annotation by pre-labeling data with native models, models from external hubs, or your own models.",
  image: `${A}/16-screen-1.webp`,
  points: [
    { title: "Segment matching objects with SAM 3", body: "Quickly segment all matching objects in a frame with Segment Anything 3 using a text or visual prompt." },
    { title: "Track objects across frames with SAM 2", body: "Track objects across frames automatically with Segment Anything 2 instead of recreating them frame by frame." },
    { title: "Bring the right pretrained model for the task", body: "Connect any compatible model from supported hubs to pre-label data for your specific use case." },
    { title: "Connect your own models through AI Agents", body: "Generate first-pass annotations with models trained on your own data." },
  ],
} as const;

export const COLLAB = {
  id: "collab",
  title: "Organized annotation workflows and team collaboration",
  description: "Easily organize, manage, and review annotation projects across parallel workstreams for in-house or outsourced annotators.",
  main: {
    title: "Structured workflows for annotation projects",
    body: "Manage the full workflow of setting up projects, splitting datasets, assigning jobs, reviewing, and approving annotations.",
    image: `${A}/18-screen.svg`,
    points: [
      "Define labels and attributes once at the project level and apply them across every task and job.",
      "Automatically split large datasets into manageable jobs and distribute them for parallel annotation.",
      "Track assignees, workflow stages, status, and completion for every project, task and job.",
    ],
  },
  blocks: [
    { title: "Team collaboration", body: "Highlight and discuss annotation issues, share project instructions, and align on labeling decisions.", image: { src: `${A}/19-screen-1-1.webp`, width: 834, height: 500 }, points: [] },
    { title: "Secure role-based controls", body: "Keep your data safe through organization and project-level roles.", image: { src: `${A}/20-screen-2.webp`, width: 834, height: 500 }, points: [] },
    { title: "Team activity audit trail", body: "Monitor user activity and maintain a traceable record across projects, tasks, and jobs.", image: { src: `${A}/21-screen-3.webp`, width: 834, height: 500 }, points: [] },
  ],
} as const;

export const QA = {
  id: "qa",
  title: "Advanced data annotation QA",
  description: "Catch labeling errors before they reach your training set with a comprehensive set of manual and automated validation tools.",
  cards: [
    { image: `${A}/22-screen-4.webp`, title: "Benchmark jobs against Ground Truth.", body: "Automatically spot missing or extra annotations and label mismatches by comparing regular jobs against validated Ground Truth jobs." },
    { image: `${A}/23-screen-5.webp`, title: "Resolve ambiguity through consensus.", body: "Reduce individual bias in ambiguous cases by automatically comparing independent annotations and flagging disagreements for review." },
    { image: `${A}/24-screen-6.webp`, title: "Review and resolve annotation issues.", body: "Use Review mode to open issues on specific objects or frame regions, discuss corrections, and return jobs for rework." },
    { image: `${A}/25-screen-7.webp`, title: "Immediate Job Feedback.", body: "Give job assignees an instant quality score upon completion, so below-threshold work can be corrected immediately." },
  ],
} as const;

export const ANALYTICS = {
  id: "analytics",
  title: "Annotation analytics and reporting",
  description: "Get insights into your labeling team's performance. Spot bottlenecks and balance workloads to keep dataset delivery on track.",
  image: `${A}/27-1.webp`,
  points: [
    { title: "Measure time and annotation speed", body: "Track total working time and average annotation speed to estimate effort and understand labeling throughput." },
    { title: "Find workflow bottlenecks", body: "Break down activity by assignee, workflow stage, job status, and date to see where work slows down or waits for the next handoff." },
    { title: "Analyze annotation output", body: "Review object counts by label and annotation type, along with tracks, keyframes, and interpolation rates, to understand dataset composition and labeling progress." },
    { title: "Export data for deeper analysis", body: "Export annotation statistics and event data for custom reporting and analysis." },
  ],
} as const;

export const STORIES = {
  items: [
    {
      image: `${A}/35-case-study-uicurology-new.webp`,
      country: "USA",
      quote: "CVAT is central to our annotation pipeline for two reasons: SAM-powered labeling that saves critical time for busy surgeons, and multi-user access that enables seamless collaboration for researchers across continents.",
      name: "Luca Morgantini",
      title: "MD Resident, Department of Urology",
      photo: `${A}/36-luca-uicurology.webp`,
      href: "/case-study/uic-urology",
    },
    {
      image: `${A}/37-case-study-robonotic.webp`,
      country: "CANADA",
      quote: "The reason I chose CVAT is because whenever I had a question or an issue, I got a quick response from the team. Unlike other tools, the team behind CVAT was always listening and willing to work with me. The labeling platform is great and user-friendly, but it's the team behind it that makes the difference.",
      name: "Véronica Romero-Rosales",
      title: "Co-founder, Robonotic",
      photo: `${A}/38-image-2189-1.webp`,
      href: "/case-study/robonotic",
    },
    {
      image: `${A}/40-prometronics-1.webp`,
      country: "GERMANY",
      quote: "I love CVAT because it's so hands-on, simple and straightforward. We tried other well-known tools before, but there was a lot of friction when we tried to get them up and running, and the UI was harder to work with.",
      name: "Andre Kempe",
      title: "CEO & Product Owner, ProMetronics",
      photo: `${A}/41-image-1-2.webp`,
      href: "/case-study/prometronics",
    },
    {
      image: `${A}/42-case-study-younalize.webp`,
      country: "NETHERLANDS",
      quote: "The biggest win for us is the model-assisted annotation loop. We run YOLO and SAM2 pre-annotation directly through CVAT Online, so the work is mostly verifying and correcting rather than labeling from scratch. For a small operation producing the computer-vision training data behind our product, that's the difference between a dataset taking weeks versus days.",
      name: "Fabian van Schevikhoven",
      title: "Co-founder, Younalize",
      photo: `${A}/43-fabian-younalize.webp`,
      href: "/case-study/younalize",
    },
  ],
  community: {
    label: "COMMUNITY VOICE",
    quote: "We have a dedicated annotation team within our company, comprising over 50 annotators. For the past four years, we have been using self-hosted CVAT, which has been functioning exceptionally well. Recently, we acquired a project that requires annotating approximately 1 million images and videos monthly. We tried various tools, such as Supervisely, Label Studio etc, especially for video annotation, but CVAT remains the best option.",
    user: "arhmnsh",
    href: "https://www.reddit.com/r/computervision/comments/1i7wtil/comment/m8qnmfk/",
    logo: `${A}/44-reddit-lockup-logo-1.svg`,
  },
} as const;

export const INTEGRATIONS = {
  id: "integrations",
  title: "Built to fit into your ML pipeline, not the other way around",
  description: "Connect CVAT to your existing stack and automate annotation workflows without replacing your current tools or infrastructure.",
  cards: [
    { image: `${A}/45-illustration-2.png`, title: "Automate workflows with the API and SDK", body: "Create projects and tasks, upload data, monitor jobs, and retrieve annotations programmatically." },
    { image: `${A}/47-illustration-3.png`, title: "Script repeatable workflows with the CLI", body: "Script project and task creation, dataset import and export, backups, and auto-annotation from a terminal or CI pipeline." },
    { image: `${A}/48-illustration-4.png`, title: "Trigger downstream steps with webhooks", body: "Send project, task, and job events to external systems for notifications, handoffs, and downstream automation." },
    { image: `${A}/49-illustration-8.png`, title: "Connect your cloud storage", body: "Import and export datasets through Amazon S3, Azure Blob Storage, Google Cloud Storage, and S3-compatible services." },
    { image: `${A}/50-illustration-7.png`, title: "Export in 20+ computer vision formats", body: "Deliver finished annotations in COCO, YOLO, KITTI, Cityscapes, Pascal VOC, and other formats used by downstream ML tools." },
    { image: `${A}/51-illustration-5.png`, title: "Use prebuilt integrations", body: "Connect CVAT to supported model hubs, dataset tools, and crowdsourcing workflows without building every connection from scratch." },
  ],
} as const;

export const PLANS = {
  id: "flexible-plans",
  title: "Plans for individuals and teams",
  description: "Start free and upgrade as your annotation workload or team grows.",
  link: { label: "Compare all plans and features", href: "/pricing/cvat-online" },
  items: [
    {
      name: "Free",
      price: "$0",
      prefix: "",
      suffix: "",
      description: "For exploring CVAT and small projects",
      included: "What`s included:",
      points: ["Core annotation editor", "Manual review", "Ground Truth and Honeypot QA", "API access", "Annotation export"],
    },
    {
      name: "Solo",
      price: "$23",
      prefix: "From",
      suffix: "/month",
      description: "For individual professionals with ongoing labeling work",
      included: "Everything in Free, plus:",
      points: ["Full dataset export", "Analytics and reporting", "Batch auto-annotation", "SAM 2 and SAM 3 image segmentation"],
    },
    {
      name: "Team",
      price: "$23",
      prefix: "From",
      suffix: "/user/month",
      description: "For in-house teams and outsourced labelers",
      included: "Everything in Solo, plus:",
      points: ["Shared organization workspace", "Team assignments and reviews", "Role-based access controls", "SSO and audit logs"],
    },
  ],
} as const;

export const EXPLORE = {
  title: "Explore more from CVAT",
  groups: [
    {
      title: "CVAT Online vs. alternatives",
      links: [
        { label: "CVAT vs. Label Studio", href: "/resources/blog/cvat-or-label-studio-which-one-to-choose" },
        { label: "CVAT vs. Azure ML Data Labeling", href: "/resources/blog/cvat-vs-azure-machine-learning-data-labeling" },
        { label: "CVAT vs. Dataloop", href: "/resources/blog/cvat-ai-vs-dataloop-which-one-to-choose" },
      ],
    },
    {
      title: "Learn and stay up to date",
      links: [
        { label: "CVAT Academy", href: "/resources/academy" },
        { label: "Documentation", href: "https://docs.cvat.ai/docs/" },
        { label: "Changelog", href: "/resources/changelog" },
      ],
    },
    {
      title: "Explore other CVAT solutions",
      links: [
        { label: "CVAT Community", href: "https://github.com/cvat-ai/cvat" },
        { label: "CVAT Enterprise", href: "/enterprise" },
        { label: "CVAT Labeling Services", href: "/annotation-services" },
      ],
    },
  ],
} as const;

export const CLOSING = {
  title: "Get Started Today",
  description: "Build, scale, and deliver high-quality training data for your AI models with CVAT.",
  ctas: [SIGNUP, { label: "Talk to sales", href: "/sales" }],
  note: "Free plan available • No credit card required • GDPR & CCPA compliant",
} as const;

export const FAQ: { title: string; items: FaqItem[] } = {
  title: "Frequently Asked Questions",
  items: [
  {
    "q": "How much does CVAT Online cost?",
    "md": "CVAT Online offers a Free, Solo, and Team plans.\n\n- **The Solo plan** is $33/month or $23/month billed annually (30% off).\n- **The Team plan** starts at $66/month or $46/month if billed annually (minimum 2 users). Additional seats are $33 per user/month or $23 per user/month billed annually (30% off).\n\nSee the full pricing and feature limits (projects, tasks, storage, API/export, security options like SSO/RBAC) on the [pricing page](/pricing/cvat-online).\n\nFor larger organizations that need private hosting and advanced controls, CVAT Enterprise is available and typically starts at $10,000/year."
  },
  {
    "q": "Is it possible to deploy CVAT on-premises?",
    "md": "Yes.\n\nCVAT offers on-premises deployment via two products:\n\n- **CVAT Enterprise**, a commercial, supported edition with SSO/SAML, role-based access control, workspace/org management, and enterprise support (deployable in your data center or private cloud). [Learn more](/pricing/enterprise).\n- **CVAT Community**, a free, open-source edition you can self-host with your preferred stack. [Learn more](https://github.com/cvat-ai/cvat)."
  },
  {
    "q": "If you have a free plan, does it mean you’re selling my data somewhere else?",
    "md": "No.\n\nWe don’t sell your data. The free plan is only supported by feature and usage limits, e.g., AI calls, compute/bandwidth (see our [Fair Usage Policy](/fair-usage-policy)), not by data monetization."
  },
  {
    "q": "Who can access my data when I use CVAT products or services?",
    "md": "**CVAT Online / Enterprise:** You own your content and control who you invite. We only process your data to operate and support the service. Limited, audited access may occur for support or compliance needs and only under confidentiality.\n\n**Labeling Services:** Only the assigned, NDA-bound project team has access, using least-privilege principles and project-level isolation."
  },
  {
    "q": "Do you offer professional data labeling services?",
    "md": "Yes.\n\nCVAT provides professional annotation services run by our in-house team (300+ annotators across time zones) with NDAs, layered QA (manual + automated), and flexible pricing (project-based or subscription). Minimum project budgets typically start at $5,000.  \n[Learn more](/annotation-services)."
  },
  {
    "q": "How secure are CVAT’s products and services?",
    "md": "We apply technical and organizational safeguards (e.g., encryption in transit, role-based access, SSO options, access logging). Enterprise deployments add controls aligned to your environment and policies.We respect your privacy, do not sell personal information, and provide controls for access, export, and deletion as outlined in our policies:\n\n- [Privacy Policy](/privacy)\n- [Terms of Service](/terms-of-service)\n- [Fair Usage Policy](/fair-usage-policy)"
  }
],
};
