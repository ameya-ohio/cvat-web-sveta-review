/*
 * Copy for /enterprise, kept word for word from the Webflow page it replaces (the page ranks in search; only the
 * layout changes). Images are the old page's own; the FAQ answers are the old markup converted to markdown.
 */

import type { FaqItem } from "@/components/services/ServiceSections";
import type { Comparison } from "@/components/pricing/types";

const A = "/assets/pages/enterprise/v2";
const SALES = { label: "Talk to sales", href: "/sales#enterprise" };

export const HERO = {
  title: "Self-Hosted and Scalable Data Annotation Platform for Enterprise AI Teams",
  description:
    "Annotate images, videos, audio and 3D data within your private infrastructure. Scale across teams, integrate with your ML stack, and establish a robust labeling pipeline without vendor lock-in.",
  cta: SALES,
  secondary: { label: "Compare Enterprise editions", href: "#flexible-plans" },
  points: [
    { icon: `${A}/02-mask-group.svg`, text: "Secure deployment in your VPC or on-prem" },
    { icon: `${A}/03-mask-group-1.svg`, text: "GDPR, CCPA, HIPAA compliant" },
    { icon: `${A}/04-vector.svg`, text: "Built-in auto-annotation with state-of-the-art and custom deep learning models" },
    { icon: `${A}/05-github-build-and-ship-software-on-a-single-collaborative-platform-1.svg`, text: "Backed by a global open-source community, MIT-licensed" },
  ],
} as const;

export const SUITE = {
  title: "A full-fledged, enterprise-ready data annotation suite",
  description:
    "CVAT Enterprise is designed for teams that prioritize control, scalability, and predictable operations in their annotation stack. It offers a full suite of annotation tools for high-throughput labeling workflows on your infrastructure.",
  cards: [
    { image: `${A}/06-frame-880.svg`, title: "Flexible deployment and scaling.", body: "Deploy CVAT in your VPC or on-premises, including air-gapped environments. Comes with dedicated setup support and guidance for multi-instance configurations." },
    { image: `${A}/07-group-489.svg`, title: "Secure access control and authentication.", body: "Secure your annotation platform with Single Sign-On (SSO), LDAP integration, and SSL support. Control access with granular permissions and maintain compliance with enterprise security standards." },
    { image: `${A}/08-group-473.jpg`, title: "Automated annotation, built-in.", body: "Save time on manual labeling with built-in deep learning models for detection, segmentation, and tracking. Connect models from popular model hubs, or integrate custom models via AI Agents." },
    { image: `${A}/09-frame-851-1.svg`, title: "Quality control and verification.", body: "Ensure annotation accuracy with automatic quality checks and verification workflows. Catch errors early and maintain consistent labeling standards across your team." },
    { image: `${A}/10-frame-851.svg`, title: "Analytics and reporting.", body: "Track team performance and annotation quality with detailed analytics and customizable reports. Monitor annotator productivity, task progress, and quality metrics to improve your labeling workflows." },
    { image: `${A}/11-frame-865.svg`, title: "Extendable workflows and integrations.", body: "Connect CVAT to your pipelines via the REST API or Python SDK. Customize workflows and white-label the UI to match your internal tools and brand identity." },
    { image: `${A}/12-group-492.webp`, title: "Dedicated support and SLAs.", body: "Get priority support from a dedicated engineer with 24-hour response SLAs. Includes onboarding assistance and development hours for troubleshooting and custom configuration." },
    { image: `${A}/13-group-491.webp`, title: "Open-source foundation, no vendor lock-in.", body: "Built on top of CVAT's open-source platform, CVAT Enterprise gives you full control over your annotation infrastructure. Migrate, modify, or extend your setup without any dependencies." },
  ],
} as const;

export const DEPLOYMENT = {
  title: "Flexible deployment and infrastructure control",
  description: "Get full control over where and how your data is processed without relying on third-party platforms.",
  blocks: [
    {
      title: "Private & Isolated Deployments",
      body: "Run CVAT wherever your policies require, with zero data exposure.",
      image: { src: `${A}/14-frame-864-1.webp`, width: 1250, height: 790 },
      points: ["Deployment in your VPC or on-premises", "Full support for air-gapped environments", "Compatible with enterprise-grade networking and identity systems"],
    },
    {
      title: "Infrastructure Scalability",
      body: "Scale compute and workflows using your infrastructure.",
      image: { src: `${A}/16-frame-867.svg`, width: 833, height: 527 },
      points: ["Kubernetes-native deployments", "GPU acceleration for large workloads", "Automation via SDK and CLI"],
    },
  ],
} as const;

export const SECURITY = {
  title: "Secure access control and auditability",
  description:
    "Open-source tools often fall short of the security and audit requirements of large organizations. CVAT Enterprise provides centralized authentication, fine-grained access controls, and full audit transparency.",
  blocks: [
    {
      title: "Authentication & Role Management",
      body: "Control who can access what, and how.",
      image: { src: `${A}/17-frame-855.webp`, width: 1310, height: 790 },
      points: ["SSO integration (OIDC and SAML)", "Flexible role-based access control (RBAC)", "Object-level permission settings"],
    },
    {
      title: "Audit & Least-Privilege Access",
      body: "Ensure full traceability and enforce internal compliance standards.",
      image: { src: `${A}/18-frame-855-1.webp`, width: 1310, height: 790 },
      points: ["Action and audit logs", "Least-privilege access policy support", "Admin-level visibility into user activity"],
    },
  ],
} as const;

export const MODELS = {
  title: "Automated annotation with AI/ML models",
  description:
    "Annotation is only one part of a larger pipeline, so it needs to be fast and accurate. CVAT Enterprise accelerates labeling with flexible model integration, from foundation models to your own custom solutions.",
  image: `${A}/19-group-497-1.svg`,
  points: [
    { title: "Foundation model support", body: "Built-in Segment Anything Model integration for interactive segmentation and object tracking out of the box." },
    { title: "Model hub connections", body: "Connect models from Hugging Face and Roboflow to leverage pre-trained detection, classification, and segmentation models." },
    { title: "Custom model integration", body: "Deploy your own models via AI Agents and Nuclio for complete control over your annotation automation." },
  ],
} as const;

export const INTEGRATION = {
  title: "Seamless integration into your ML stack",
  description:
    "Use CVAT as a standalone tool or as part of a larger AI ecosystem. Connect through APIs and webhooks to automate critical stages of the annotation workflow without disrupting your existing stack.",
  blocks: [
    {
      title: "APIs and Automation Hooks",
      body: "Connect CVAT to your systems and pipelines programmatically.",
      image: `${A}/23-frame-865.svg`,
      points: ["REST API and Python SDK", "Webhook support for real-time events", "Batch import and export workflows"],
    },
    {
      title: "White-Labeling and Branding",
      body: "Make CVAT look and feel like your product with a fully branded interface, including your logo, color palette, and layout.",
      image: `${A}/24-frame-806.svg`,
      points: [],
    },
    {
      title: "Workflow and Storage Integration",
      body: "Fit CVAT into your broader ML and MLOps environment.",
      image: `${A}/25-frame-866.svg`,
      points: ["Integration with cloud and local storage", "Support for CI/CD workflows and orchestration tools", "Easy adoption into existing DevOps setups"],
    },
  ],
} as const;

export const SUPPORT = {
  title: "Priority support and hands-on training",
  description:
    "Growing teams need more than community forums. CVAT Enterprise delivers dedicated support channels, direct access to core experts, and hands-on training to accelerate your annotation workflows.",
  points: [
    "Email, live chat, and phone support",
    "Private help desk for critical issues with security updates",
    "Direct access to core team and labeling managers",
    "Assigned support engineer with 100 included development hours",
  ],
} as const;

export const OPEN_SOURCE = {
  title: "Open-source foundation, no vendor lock-in",
  description:
    "Most annotation platforms lock you into sales cycles and proprietary systems. CVAT's open-core model lets you experiment immediately, prove value to stakeholders, and scale to Enterprise without vendor lock-in.",
  points: [
    "Start with fully open-source Community edition under MIT license",
    "Deploy locally without contacting sales or procurement",
    "Experiment and validate before scaling to Enterprise",
    "Easily migrate to a full Enterprise suit when ready",
  ],
} as const;

export const PLANS = {
  id: "flexible-plans",
  title: "Flexible plans for enterprise teams",
  description: "Choose the right plan for your workflow—from self-managed deployments to fully supported enterprise setups.",
  link: { label: "View full feature list", href: "/pricing/enterprise" },
  items: [
    {
      name: "CVAT Community",
      description: "Free, self-hosted open-source edition.",
      included: "What`s included:",
      points: [
        "Full manual annotation toolkit",
        "Automatic annotation with custom models via CLI",
        "API and SDK for integrations and automation",
        "Basic analytics",
        "Community-based support (Discord, GitHub)",
      ],
    },
    {
      name: "CVAT Enterprise, Basic",
      description: "Single-instance deployment with essential support for critical issues.",
      included: "Everything in Community, plus:",
      points: [
        "Built-in integration with SAM2 for video tracking",
        "Automatic annotation with custom models via annotation agents",
        "Limited white labeling (logo only), optional feature customization (under separate agreement)",
        "SSO, RBAC, audit logs, preview blurring, advanced analytics",
        "1 private CVAT Enterprise instance",
        "One-time deployment support",
        "Email support with 24h SLA",
        "Security updates and reports",
      ],
    },
    {
      name: "CVAT Enterprise, Premium",
      description: "Advanced deployment, customization, and priority support.",
      included: "Everything in Basic, plus:",
      points: [
        "Full white labeling and feature customization (100 dev hours, dedicated engineer)",
        "Up to 3 CVAT Enterprise instances (e.g., dev / staging / prod)",
        "On-demand and complex deployment support (VPN, proxy, private cloud, etc.)",
        "Private helpdesk and critical issue support",
        "Live chat and expert access",
        "Onboarding and training services",
      ],
    },
  ],
} as const;

export const SERVICES = {
  title: "Additional services",
  description: "Extend your team or accelerate your transition to CVAT Enterprise with expert support.",
  items: [
    {
      title: "Professional Labeling Services",
      body: ["Need annotated data fast? Our team of trained annotators delivers high-quality datasets for computer vision projects of any scale."],
      points: ["Industry-trained teams with QA workflows", "Available for one-time projects or ongoing work", "Fully integrated with CVAT infrastructure"],
      cta: { label: "Learn more", href: "/annotation-services" },
    },
    {
      title: "Migration from CVAT Community",
      body: ["Switching from the Community version?", "We make it easy."],
      points: ["Assistance with data conversion and job setup", "Custom scripts and validation to ensure smooth transitions", "Hands-on support from the CVAT team"],
      cta: SALES,
    },
  ],
} as const;

export const PRODUCTS: { title: string; description: string; table: Comparison } = {
  title: "Explore CVAT products",
  description: "Still not sure if CVAT Enterprise is right for your team? See how it stacks up against our other products.",
  table: {
    columns: ["CVAT Enterprise", "CVAT Online, Team", "CVAT Community"],
    groups: [
      {
        title: "",
        rows: [
          { feature: "Number of Users", values: ["On demand (fee applies)", "Up to 50", "Unlimited"] },
          { feature: "Manual Labeling Tools", values: ["✓", "✓", "✓"] },
          { feature: "SAM2 for Images", values: ["✓", "✓", "—"] },
          { feature: "SAM2 for Videos", values: ["✓", "via AI agents", "—"] },
          { feature: "YOLOv3-YOLOv11", values: ["via AI agents", "via AI agents", "—"] },
          { feature: "Models from Hugging Face, Roboflow", values: ["✓", "✓", "—"] },
          { feature: "Custom AI Models", values: ["via AI agents, CLI, Nuclio", "via AI agents, CLI, Nuclio", "via CLI"] },
          { feature: "Access Control & Activity Logs", values: ["✓", "✓", "—"] },
          { feature: "QA & Analytics", values: ["✓", "✓", "—"] },
          { feature: "Integrations", values: ["via API", "via API", "via API"] },
          { feature: "Customization & White Labeling", values: ["✓", "—", "—"] },
          { feature: "Deployment", values: ["Self-hosted", "Hosted by CVAT with AWS", "Self-hosted"] },
          { feature: "Support", values: ["Dedicated Manager", "Helpdesk", "Discord, GitHub"] },
          { feature: "License", values: ["Commercial", "Commercial, from $33/month", "Free, MIT license"] },
        ],
      },
    ],
  },
};

export const CLOSING = {
  title: "Supercharge your ML pipeline with CVAT Enterprise",
  cta: SALES,
  points: [
    "Data annotation platform trusted by leading computer vision and AI teams",
    "Deploy it on-prem, in VPC, or fully air-gapped",
    "Enforce SSO, RBAC, and audit logging for full control",
    "Use standalone or as part of your ML/MLOps stack",
  ],
} as const;

export const FAQ: { title: string; items: FaqItem[] } = {
  title: "Frequently Asked Questions",
  items: [
  {
    "q": "Can you deploy Enterprise edition fully offline and on‑prem?",
    "md": "Yes. We support closed‑network, air‑gapped deployments with no external connectivity. This is often required in government, defense, and industrial settings."
  },
  {
    "q": "What security features are included?",
    "md": "Enterprise edition includes SSO (OIDC/SAML), granular RBAC (Role-Based Access Control), audit logs (system/management events ), and action logging (user operations) for compliance."
  },
  {
    "q": "How does CVAT Enterprise ensure data privacy and regulatory compliance?",
    "md": "CVAT Enterprise is self-hosted, meaning all data stays within your infrastructure. This allows you to maintain compliance with GDPR, CCPA, HIPAA (if configured appropriately), and other regulatory frameworks since no annotation data is transmitted outside your controlled environment."
  },
  {
    "q": "How do you handle customer data and model training concerns?",
    "md": "Enterprise customers self‑host. Data never leaves their environment, we don’t have access to any customer data. We never use any data to train any models. Customers maintain complete control."
  },
  {
    "q": "Does your organization have ISO 27001 or SOC 2 certification?",
    "md": "We currently do not hold these certifications. Customers typically mitigate by running Enterprise Edition on‑prem or within their VPC and validating compliance internally."
  },
  {
    "q": "What is the difference between Community and Enterprise editions?",
    "md": "Community edition provides basic annotation capabilities with manual QA only, no automated quality assurance, no Single Sign-On (SSO), no Segment-Anything Model (SAM) integration, and no built-in AI agent integrations or advanced reporting."
  },
  {
    "q": "What is the difference between CVAT Online and Enterprise editions?",
    "md": "**Online:** SaaS helpdesk, no customizations.  \n**Enterprise:** Support tailored to private deployment; premium includes engineering resources and feature work."
  },
  {
    "q": "What’s included in Premium Enterprise?",
    "md": "- Up to 3 instances (dev/stage/prod).\n- 100 dev hours for features/integrations.\n- Dedicated engineer and priority SLA."
  },
  {
    "q": "Can we deploy both Online and Enterprise at the same time?",
    "md": "Yes. Some customers use Online for less sensitive work and Enterprise for private data."
  },
  {
    "q": "Do you support external storage (S3, Azure, etc.)?",
    "md": "Yes, both Enterprise and Online integrate with external cloud storage."
  },
  {
    "q": "How do you typically engage during deployment?",
    "md": "- **Guided self‑management (common):** Customer engineer deploys with our instructions; we assist with setup, upgrades, and troubleshooting.\n- **Full‑service deployment:** We deploy directly inside the customer’s environment.\n- **Managed service with access (rare):** Customer grants us admin access; uncommon for security reasons."
  },
  {
    "q": "What does Enterprise support include?",
    "md": "**Enterprise Basic:** **Dedicated support for critical issues** – includes 24-hour email support with an SLA (response within 24h) and a private helpdesk channel for urgent matters. CVAT engineers will also assist with standard maintenance (if they have access to your instance) and provide security updates/reports to ensure your self-hosted deployment stays secure.\n\n**Enterprise Premium:Priority support** – you receive a **dedicated support engineer** assigned to your account, with live-chat and even phone support for critical issues. Premium clients also get up to **100 hours/year of consulting or training** from CVAT experts (e.g. onboarding sessions, feature integrations help). In short, Premium offers the highest level of personalized support and fastest response SLA."
  },
  {
    "q": "What hardware resources are required?",
    "md": "Since requirements vary by use case, we provide deployment sizing recommendations based on your specific data volumes, annotation types, and expected concurrency. This ensures you get the right balance of performance and cost efficiency.\n\nCVAT Enterprise is designed to be **flexible and scalable**, so the hardware requirements depend on how you plan to use it.\n\n- **Core Platform:** Enterprise Edition runs on **Kubernetes**, which allows you to scale resources dynamically as your workload grows.\n- **GPU Acceleration:** If you plan to use **AI-powered features** such as auto-annotation or model integrations, we recommend servers equipped with **NVIDIA GPUs**. GPU acceleration significantly speeds up annotation workflows.\n- **Scaling with Workload:** Hardware needs scale with the **size of your datasets**, the **number of concurrent users**, and how intensively AI models are used. For light use cases, a smaller CPU-only cluster may be sufficient, while enterprise-wide deployments often benefit from multi-GPU nodes."
  },
  {
    "q": "Can we migrate data from Community to Enterprise?",
    "md": "Yes. We provide migration support to ensure a smooth transition."
  },
  {
    "q": "Can you provide a demo?",
    "md": "We don’t provide a general demo, since every dataset and use case is unique, and a one-size-fits-all demo doesn’t reflect the value CVAT can bring to your workflow.\n\nIf you’d like to explore the platform on your own, you can try our free Community Edition – it includes the core annotation features and will give you a good sense of the interface and capabilities.\n\nIf you’d like something more tailored, we’d be happy to show you how CVAT works directly with your dataset and your requirements. This way, the demonstration will be relevant to your data privacy needs, team size, and annotation goals."
  },
  {
    "q": "How does the purchase process work?",
    "md": "a. Contact sales  \nb. Complete procurement and security questionnaires.  \nc. Agree on support tier and deployment model.  \nd. Deploy with our guidance."
  }
],
};
