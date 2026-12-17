/*
 * Copy for /pricing/enterprise, kept word for word from the Webflow page it replaces (the page ranks in search;
 * only the layout changes). The comparison table comes from the migrated page data.
 */

import type { Comparison } from "@/components/pricing/types";

export const HERO = { title: "Flexible plans for enterprise teams" } as const;

export const PLANS = [
  { name: "Community", description: "Free, self-hosted open-source edition.", cta: { label: "Get started", href: "https://docs.cvat.ai/docs/administration/basics/installation/" } },
  { name: "Enterprise Basic", description: "Single-instance deployment with essential support for critical issues.", cta: { label: "Contact sales", href: "/sales" } },
  { name: "Enterprise Premium", description: "Advanced deployment, customization, and priority expert support.", cta: { label: "Contact sales", href: "/sales" } },
] as const;

export const COMPARE_TITLE = "Compare plans & features";

export const COMPARE: Comparison = {
  "columns": [
    "Community",
    "Enterprise Basic",
    "Enterprise Premium"
  ],
  "groups": [
    {
      "title": "Features",
      "rows": [
        {
          "feature": "Feature boost",
          "note": "Custom feature development for CVAT. For more details, see [Feature Request](/resources/blog/request-features).",
          "values": [
            "—",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Image, video, 3D point clouds, audio",
          "note": "Image and video annotation [supporting all formats](https://docs.cvat.ai/docs/getting_started/overview/#supported-formats) and [all annotation tools](https://docs.cvat.ai/docs/getting_started/overview/#annotation-tools).",
          "values": [
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Team collaboration",
          "note": "[Invite users to join your organization](https://docs.cvat.ai/docs/manual/advanced/organization/#invite-members-into-organization) within CVAT to collaborate on the project.",
          "values": [
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Projects & tasks",
          "note": "Create and clarify a limited number of projects and add as many tasks as needed.",
          "values": [
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Manual annotator assignment",
          "note": "Assign annotators and reviewers to specific tasks or jobs.",
          "values": [
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Cloud storage integration",
          "note": "CVAT supports integration with cloud storages like AWS S3, Azure Blob Storage, and Google Cloud Storage.",
          "values": [
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "API access",
          "note": "CVAT provides API access, allowing developers to integrate and automate workflows programmatically.",
          "values": [
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Data import/export",
          "note": "Upload datasets for annotation and download the annotated datasets for use in training your models.",
          "values": [
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Manual verification and QA",
          "note": "Allocate reviewers to assess the accuracy of annotations.",
          "values": [
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Automatic verification and QA",
          "note": "Automatically verify annotation quality using a [Ground Truth](https://docs.cvat.ai/docs/manual/advanced/analytics-and-monitoring/auto-qa/) job.",
          "values": [
            "—",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Analytics and reports",
          "values": [
            "—",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "SSO support",
          "note": "Single sign-on (SSO) allows users to access multiple applications with just one set of credentials. CVAT supports SAML and OIDC.",
          "values": [
            "—",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "LDAP support",
          "note": "Lightweight Directory Access Protocol (LDAP) is a protocol used to manage directory information over IP networks. It facilitates user management by centralizing data such as credentials and emails, ensuring consistency and scalability across organizations of all sizes.",
          "values": [
            "—",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Integration with Hugging Face and Roboflow",
          "values": [
            "—",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Blurring images for task previews",
          "values": [
            "—",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "SAM 2 & SAM 3 for images",
          "values": [
            "—",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "SAM 2 for videos",
          "values": [
            "—",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "AI agents",
          "values": [
            "—",
            "✓",
            "✓"
          ]
        }
      ]
    },
    {
      "title": "Deployment",
      "note": "The service price does not cover hardware costs.",
      "rows": [
        {
          "feature": "Private CVAT Enterprise instances",
          "values": [
            "—",
            "1",
            {
              "text": "Up to 3",
              "note": "Usually dev/staging/prod"
            }
          ]
        },
        {
          "feature": "Deployment",
          "note": "Typical deployment assisted by CVAT.ai engineers if private instance access is unavailable for the CVAT.ai team.",
          "values": [
            "—",
            "One-time",
            "On demand"
          ]
        },
        {
          "feature": "Complex deployment",
          "note": "Complex deployment in the customer’s enterprise environment (VPN, proxy, IDM, private cloud infrastructure, limited access to Amazon Elastic Container Registry, etc)",
          "values": [
            "—",
            "—",
            "On demand"
          ]
        },
        {
          "feature": "Customisation & modifications",
          "note": "Enterprise version with custom alterations approved by the CVAT.ai team.",
          "values": [
            "—",
            "—",
            "On demand, extra fee"
          ]
        }
      ]
    },
    {
      "title": "Support",
      "note": "Full support if CVAT engineers have access to the required IT infrastructure. The client provides working accounts for CVAT support engineers.",
      "rows": [
        {
          "feature": "Email support with 24-hour SLA",
          "values": [
            "—",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Security updates and reports",
          "note": "Our engineers will handle all security updates and provide you with reports. You can be sure that your data is secure.",
          "values": [
            "—",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Private helpdesk support",
          "note": "Private helpdesk channel to answer questions and resolve only critical issues. An issue is critical if no workaround can be provided.",
          "values": [
            "—",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Live chat support for critical issues",
          "note": "Additional support channels include phone support, chat support, and dedicated support contacts.",
          "values": [
            "—",
            "—",
            "✓"
          ]
        },
        {
          "feature": "Access to experts",
          "note": "Access to specialized, highly trained support engineers or technical experts who can provide more in-depth assistance and improvements.",
          "values": [
            "—",
            "—",
            "✓"
          ]
        }
      ]
    },
    {
      "title": "Training and consultation",
      "rows": [
        {
          "feature": "Public channels",
          "note": "Documentation, Youtube Channel, Discord, etc.",
          "values": [
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Professional and Training Services",
          "note": "Up to 100 hours annually with CVAT annotation experts.",
          "values": [
            "—",
            "—",
            "✓"
          ]
        },
        {
          "feature": "Onboarding",
          "values": [
            "—",
            "—",
            "✓"
          ]
        }
      ]
    }
  ]
};

export const CLOSING = {
  title: "Supercharge your ML pipeline with CVAT Enterprise",
  cta: { label: "Contact sales", href: "/sales#enterprise" },
  points: [
    "Data annotation platform trusted by leading computer vision and AI teams",
    "Deploy it on-prem, in VPC, or fully air-gapped",
    "Enforce SSO, RBAC, and audit logging for full control",
    "Use standalone or as part of your ML/MLOps stack",
  ],
} as const;
