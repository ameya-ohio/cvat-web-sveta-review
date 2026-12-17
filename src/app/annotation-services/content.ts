/*
 * Copy for /annotation-services (Computer Vision Annotation Services), kept word for word from the Webflow page it
 * replaces: the page ranks in search, so only the layout changes. Images are the old page's own.
 */

const A = "/assets/pages/annotation-services";

export const HERO = {
  title: "Professional Data Labeling Services for AI and Machine Learning Teams",
  description: "Fast-track your AI product development with high-quality training data, labeled by the CVAT annotation experts.",
  cta: { label: "Get a quote", href: "/sales#services" },
  formatsLabel: "We label core vision formats and beyond:",
  formats: ["Images", "Videos", "3D point clouds", "Audio"],
  /** The product collage in the hero panel. `tall` tiles span two rows. */
  tiles: [
    { src: `${A}/frame-1036.webp`, alt: "Quality settings with Ground Truth validation selected", fit: "top" },
    { src: `${A}/frame-12246-1.webp`, alt: "Oak leaf with a necrosis region segmented in CVAT", tall: true },
    { src: `${A}/frame-12332.webp`, alt: "World map of annotators across 12 time zones", fit: "contain" },
    { src: `${A}/group-12089-1.webp`, alt: "Knee X-ray with a reviewer's issue on the patella label", tall: true },
    { src: `${A}/untitled.webp`, alt: "Annotation speed chart: 150 objects against 75 objects", fit: "contain" },
    { src: `${A}/group-1-2-1.webp`, alt: "Aerial photo of rooftops with 694 solar panels labeled" },
  ],
} as const;

export const WHY = {
  title: "Why AI teams choose CVAT for labeling their data",
  description: "From Fortune 500 enterprises to world-class research labs to fast-moving AI startups — we help top teams build great AI models, faster.",
  cards: [
    {
      image: `${A}/1-why.webp`,
      title: "300+ expert annotators across 12 time zones",
      body: "Ready to handle projects of any size on your schedule. And scale up easily as your labeling needs grow.",
    },
    {
      image: `${A}/2-why.svg`,
      title: "12+ years of expertise in CV & visual data",
      body: "From images to video to LiDAR, we cover all major CV tasks, including classification, segmentation, tracking, and more.",
    },
    {
      image: `${A}/3-why.svg`,
      title: "Fast project kick-off & on-time delivery",
      body: "We start within 1–2 days after contract signing and deliver high-quality labeled data on your timeline—even for large, complex projects.",
    },
    {
      image: `${A}/4-why.svg`,
      title: "Flexible pricing & volume-based discounts",
      body: "Fixed rates for one-time projects or subscription plans for continuous annotation needs. Up to 30% off for large datasets.",
    },
    {
      image: `${A}/5-why.webp`,
      title: "Dedicated project manager",
      body: "Your single point of contact from project estimation to final delivery with regular updates every step of the way.",
    },
    {
      image: `${A}/6-why.svg`,
      title: "Quality you can measure",
      body: "We define measurable KPIs (like accuracy or precision) and back them with a clear statistical QA process.",
    },
  ],
} as const;

export const TASKS = {
  title: "Quality annotations for every vision task, ready for model training",
  description:
    "We support a wide range of computer vision labeling tasks across image, video, and 3D datasets—delivering production-ready annotations tailored to your AI model’s needs.",
  rows: [
    {
      id: "images",
      title: "Images",
      items: ["Image classification", "Object detection", "Semantic & instance segmentation", "Keypoint detection"],
      images: [
        { src: `${A}/image-classification.webp`, alt: "Sheep classified in a field", position: "object-left" },
        { src: `${A}/object-detection.webp`, alt: "Peppers detected with attributes" },
        { src: `${A}/semantic-segmentation.webp`, alt: "Aerial intersection segmented by class" },
        { src: `${A}/pose-estimation.webp`, alt: "Tennis player with pose keypoints" },
      ],
    },
    {
      id: "videos",
      title: "Videos",
      items: ["Object tracking", "Action recognition", "Event tagging"],
      images: [{ src: `${A}/vision-tasks-labeling-services-1.webp`, alt: "A bee tracked across video frames" }],
    },
    {
      id: "audio",
      title: "Audio",
      items: ["Speech-to-text transcription", "Audio segmentation", "Audio classification & attribution"],
      images: [{ src: `${A}/labeling-audio.webp`, alt: "Waveform split by speaker" }],
    },
    {
      id: "3d",
      title: "3D Point Clouds",
      items: ["3D object detection", "3D object tracking"],
      images: [{ src: `${A}/3d-vision-tasks-labeling-services-1.webp`, alt: "LiDAR point cloud with 3D cuboids" }],
    },
  ],
} as const;

export const EXPERT = {
  title: "Expert data labeling service, straight from the source",
  points: [
    { title: "Platform-level Expertise", body: "We know CVAT better than anyone. That means better tooling, faster execution, real-time support and troubleshooting." },
    { title: "Secure, All-in-One Execution", body: "No outsourcing layers. We handle everything — tooling, annotation, QA, and delivery — within one expert ecosystem." },
    { title: "Custom Workflows", body: "Need a specific validation logic, annotation format, or workflow? We can make it happen, directly in the platform." },
    {
      title: "Direct Feedback Loop to the Dev Team",
      body: "Your project feedback doesn’t get passed around. It goes straight to the product team and can influence development.",
    },
    { title: "Early Access to Advanced Features", body: "Get early access to experimental features and automation tools that others won’t see for months." },
    {
      title: "Free Access to the Platform",
      body: "Thanks to CVAT’s open-source nature, after delivery, you can use the Community edition for free to maintain or grow your dataset.",
    },
  ],
} as const;

export const INDUSTRIES = {
  title: "Built for every team working with visual data",
  description:
    "From aerial imagery analysis and infrastructure inspection to insurance damage assessment, thousands of ML teams trust CVAT for labeling and managing their training data.",
  items: [
    {
      title: "Automotive & Mobility",
      href: "/solutions/automotive-mobility",
      body: "Automotive manufacturers and Tier 1 suppliers use CVAT to annotate driving footage and sensor data, such as labeling lane markings and vehicles for driver assistance systems or annotating in-cabin footage for driver monitoring.",
    },
    {
      title: "Geospatial & Remote Sensing",
      href: "/solutions/geospatial-remote-sensing",
      body: "Geospatial analytics companies and urban planning teams use CVAT to annotate aerial imagery, such as outlining buildings, roads, and land use zones for mapping and planning applications.",
    },
    {
      title: "Infrastructure & Utilities",
      href: "/solutions/infrastructure-ai",
      body: "Energy companies and infrastructure inspection teams use CVAT to annotate drone and camera footage, such as identifying defects on solar panels, power lines, or oil and gas pipelines.",
    },
    {
      title: "Transportation & Logistics",
      href: "/solutions/transportation-logistics",
      body: "Logistics companies and warehouse automation teams use CVAT to annotate imagery from robots and cameras, such as identifying packages, reading labels, or detecting obstacles on warehouse floors.",
    },
    {
      title: "Autonomous Vehicles",
      body: "AV companies, drone manufacturers, and robotics teams use CVAT to label camera and LiDAR data, such as marking cars, pedestrians, road signs, and lane boundaries to train self-driving and autonomous flight models.",
    },
    {
      title: "Robotics",
      body: "Robotics companies and research teams use CVAT to annotate imagery and sensor data, such as labeling objects a robot needs to grasp, navigate around, or interact with in real-world environments.",
    },
    {
      title: "Military & Defense",
      body: "Defense contractors and government agencies use CVAT to annotate satellite and drone imagery, such as identifying vehicles, structures, and terrain features in surveillance zones.",
    },
    {
      title: "Manufacturing",
      body: "Quality control and industrial automation teams use CVAT to annotate factory footage and imagery, such as marking surface defects on products or identifying misaligned parts on assembly lines.",
    },
    {
      title: "Healthcare & Medical",
      body: "Medical AI startups and hospital research teams use CVAT to segment anatomical structures, annotate tumors in radiology scans, label facial landmarks for diagnostic and clinical research models.",
    },
    {
      title: "Retail & Ecommerce",
      body: "Retail tech teams and ecommerce platforms use CVAT to annotate in-store and product imagery, such as labeling items on shelves or tagging visual attributes for catalog search.",
    },
    {
      title: "Surveillance & Security",
      body: "Security software companies and smart city teams use CVAT to annotate camera footage, such as marking people, vehicles, and suspicious activity across public and private spaces.",
    },
    {
      title: "Smart Cities",
      body: "City governments and urban technology companies use CVAT to annotate footage from public infrastructure, such as identifying vehicles and pedestrians at intersections or monitoring the usage of public spaces.",
    },
    {
      title: "Agriculture",
      body: "Agtech companies and research institutions use CVAT to label field and drone imagery, such as identifying diseased leaves, counting fruit, or mapping crop coverage across large areas.",
    },
    {
      title: "Construction",
      body: "Construction companies and site safety teams use CVAT to annotate drone and camera footage, such as detecting equipment, monitoring worker safety compliance, or tracking site progress over time.",
    },
    {
      title: "Sports & Media",
      body: "Sports analytics companies and broadcast technology teams use CVAT to annotate video footage, such as tracking players and balls across frames or identifying key moments in a match.",
    },
    {
      title: "Environmental Monitoring",
      body: "Environmental organizations and research teams use CVAT to annotate imagery across land, air, and water, such as tracking wildlife populations, detecting invasive species, or monitoring coral reef health.",
    },
    {
      title: "Research & Academia",
      body: "University labs and research institutions use CVAT to annotate data for a wide range of computer vision research, such as labeling microscopy images or building custom datasets for novel scientific questions.",
    },
  ],
  more: { title: "Didn’t find your use case?", body: "Contact us to discuss your project.", cta: { label: "Contact us", href: "/sales" } },
} as const;

export const PROCESS = {
  title: "Our process",
  steps: [
    {
      id: "pilot",
      title: "Free Pilot Project",
      body: "Submit a small sample of your data for a free proof of concept. We label it using an agreed scope and guidelines, so you can review quality, turnaround time, and deliverables before committing.",
      image: { src: `${A}/free-pilot-project-annotations.webp`, alt: "An annotator labeling a fish in a reef photo" },
    },
    {
      id: "proposal",
      title: "Proposal and Delivery Plan",
      body: "We prepare a detailed proposal based on the confirmed scope. It includes pricing, delivery schedule, batch structure, and the exact output formats you will receive.",
      image: { src: `${A}/proposal-and-delivery-plan-annotations.webp`, alt: "Service agreement covering pricing, guidelines, schedule and output formats" },
    },
    {
      id: "production",
      title: "Production Labeling",
      body: "Our annotation team labels your full dataset at scale, following the approved guidelines. You get regular updates and staged deliveries based on the agreed cadence.",
      image: { src: `${A}/production-labeling-annotations.webp`, alt: "Two annotation jobs in progress" },
    },
    {
      id: "qa",
      title: "Quality Assurance",
      body: "We run manual and automated quality checks to verify consistency and accuracy against the agreed criteria. You receive clear QA reporting with each delivery stage.",
      image: { src: `${A}/quality-assurance-annotations.webp`, alt: "Quality control page with mean annotation quality of 90.2%" },
    },
    {
      id: "delivery",
      title: "Dataset Delivery",
      body: "We deliver the complete labeled dataset in the agreed format, along with a QA summary and final project notes for handoff to your ML team.",
      image: { src: `${A}/dataset-delivery-annotations.webp`, alt: "Final dataset exported to local and cloud storage" },
    },
  ],
} as const;

export const QUALITY = {
  title: "How we ensure quality",
  description: "We use layered validation methods and detailed QA reports to ensure consistently accurate results.",
  cards: [
    {
      image: `${A}/1-how-we-ensure-quality.webp`,
      title: "Manual Review & Cross-Checking",
      body: "Every dataset is reviewed by experts and, when needed, cross-validated by a second annotator.",
    },
    {
      image: `${A}/2-how-we-ensure-quality.svg`,
      title: "Automated QA Techniques",
      body: "We use Ground Truth, Honeypots, and Consensus to catch & fix frequent errors, cover edge cases, and ensure consistent quality.",
    },
    {
      image: `${A}/3-how-we-ensure-quality.svg`,
      title: "Detailed QA Reports",
      body: "You get full performance reports with a confusion matrix and key accuracy metrics (accuracy, precision, recall).",
    },
  ],
} as const;

export const SECURITY = {
  title: "Secure & compliant data labeling",
  description: "We take data protection seriously, from legal safeguards to technical controls.",
  points: [
    { title: "Privacy You Can Rely On", body: "All projects are governed by strict NDAs, and we follow GDPR and CCPA principles for data handling." },
    {
      title: "Secure Data Storage",
      body: "CVAT supports integration with your own cloud storage (AWS S3, Azure Blob, or Google Cloud), so your data never has to leave your environment.",
    },
    {
      title: "Controlled Access",
      body: "Each labeling project has its own isolated workspace with role-based access available to you and your annotation team.",
    },
  ],
} as const;

export const PRICING = {
  title: "Flexible pricing for datasets at any stage",
  description: "From one-time to long-term annotation projects with evolving datasets, we adapt to your workflow, not the other way around.",
  modelsLabel: "Pricing Models",
  models: ["Per object", "Per image or video", "Custom"],
  columns: ["Complete Dataset", "Incomplete Dataset"],
  rows: [
    { label: "Payment terms", values: ["Pay on completion", "Pay upfront, use over time"] },
    { label: "Minimum budget", values: ["$5,000", "$5,000"] },
  ],
  cta: { label: "Get a quote", href: "/sales#services" },
} as const;

export const CONTACT = {
  title: ["Get in Touch with", "Our Experts"],
  points: [
    "Analyze your current project pipeline",
    "Identify data labeling needs and automation opportunities",
    "Calculate potential savings on outsourcing labeling work",
  ],
  cta: { label: "Get a quote", href: "/sales#services" },
  image: { src: `${A}/get-in-touch-labeling-services.webp`, alt: "Annotator reviewing labeled aerial imagery at a monitor" },
} as const;

export const FAQ = {
  title: "Frequently Asked Questions",
  items: [
    {
      q: "What is the minimum amount of data you can label?",
      a: [
        "We don’t have a strict minimum in terms of data volume. Instead, we approach each project based on its complexity, annotation type, and quality requirements.",
        "For example, labeling 100 images with one object per frame using bounding boxes might take just a few hours. But 100 images with 10+ objects per frame, labeled with polygons or instance masks, would be significantly more time-consuming and costly. Because of this variability, we scope projects individually and provide a tailored quote after reviewing your dataset and requirements.",
        "That said, our minimum project budget starts at $5,000. This helps ensure we can allocate the right experts, maintain quality control, and deliver results that meet our standards. If you're unsure whether your project fits, feel free to reach out — we're happy to review your data and advise.",
      ],
    },
    {
      q: "How fast can you deliver annotated data?",
      a: ["Our typical turnaround time for contracted projects is approximately 1 month, though we always strive to deliver results faster when possible."],
    },
    {
      q: "Can you handle large-scale annotation projects?",
      a: [
        "Absolutely. We maintain a team of 300+ qualified annotators that we can scale up or down based on your volume requirements. We can also adjust our resources to match your data collection and training workflow and provide continuous annotation support through our subscription service model.",
      ],
    },
    {
      q: "Who will be labeling my data?",
      a: [
        "Your data will be handled by our in-house team of annotation specialists. Each team member has undergone comprehensive training and has experience with dozens of annotation projects, ensuring consistent, high-quality results.",
      ],
    },
    {
      q: "How do I start a data annotation project with you?",
      // The Webflow answer linked a retired draft page; the contact form now lives at /sales#services.
      a: ["Getting started is simple. Fill out our contact form to discuss your project requirements and timeline."],
      link: { text: "contact form", href: "/sales#services" },
    },
    {
      q: "What data labeling types do you support?",
      a: [
        "We provide comprehensive annotation services for images and video, including classification, object detection, segmentation, keypoint annotation, tracking, and action recognition. Our team adapts to your specific project requirements and data formats.",
      ],
    },
    {
      q: "Can I order a pilot project?",
      a: [
        "Yes, we encourage pilot projects. During the project evaluation stage, we offer a free proof of concept that allows us to assess your data and requirements, define the budget, demonstrate our annotation quality, and introduce you to the CVAT platform where we perform the labeling work.",
      ],
    },
  ],
} as const;

export const RESOURCES = {
  title: "Resources",
  more: { label: "See more", href: "/resources/blog-category/annotation-economics" },
  /** Blog posts, by path under /resources/blog; title, image and date come from the post itself. */
  posts: ["how-to-choose-data-annotation-service-provider", "cloud-vs-on-premise-annotation-infrastructure", "annotation-services-pricing"],
} as const;
