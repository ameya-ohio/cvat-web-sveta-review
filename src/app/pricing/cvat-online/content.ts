/*
 * Copy for /pricing/cvat-online, kept word for word from the Webflow page it replaces (the page ranks in search;
 * only the layout changes). The comparison tables come from the migrated page data; a value is a string ("✓",
 * "—" or text) or { text, note } when the old page had a footnote on it. Notes are inline markdown.
 */

import type { Comparison } from "@/components/pricing/types";

export const HERO = { title: "CVAT Online plans for solo labelers and teams" } as const;

const start = { label: "Get started", href: "https://app.cvat.ai" };
const seats = { min: 2, max: 50, label: "How many seats do you need for your team?" };

export const TABS = [
  {
    id: "team",
    label: "Team",
    plans: [
      { name: "Team", period: "Monthly", description: "Flexibility for growing teams—pay as you go.", perSeat: 33, seats, cta: start },
      { name: "Team", period: "Yearly", description: "Best value for committed teams.", perSeat: 23, seats, badge: "Save 30%", cta: start },
    ],
    enterprise: {
      title: "CVAT Enterprise",
      body: "For organizations that need secure, self-hosted data annotation with full control over their infrastructure.",
      points: ["Deploy CVAT on-premises or in your private cloud", "Get advanced security, team management, and dedicated support"],
      cta: { label: "Learn more", href: "/pricing/enterprise" },
    },
  },
  {
    id: "solo",
    label: "Solo",
    plans: [
      { name: "Solo", period: "Monthly", description: "Unlimited plan for personal workspace only.", price: 33, cta: start },
      { name: "Solo", period: "Yearly", description: "Unlimited plan for personal workspace only.", price: 23, badge: "Save 30%", cta: start },
    ],
  },
] as const;

export const COMPARE: Record<"team" | "solo", Comparison> = {
  team: {
  "columns": [
    "Free",
    "Small team",
    "Regular team",
    "Large team"
  ],
  "groups": [
    {
      "title": "Supported data types",
      "rows": [
        {
          "feature": "Image",
          "note": ".jpeg, .png, .bmp, .ppm, .pdf, .tiff, and others.",
          "values": [
            "✓",
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Video",
          "note": ".mp4, .avi, .mov, and others.",
          "values": [
            "✓",
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "3D",
          "note": ".pcd, .bin.",
          "values": [
            "✓",
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Audio",
          "note": ".wav, .mp3, .flac, .opus.",
          "values": [
            "✓",
            "✓",
            "✓",
            "✓"
          ]
        }
      ]
    },
    {
      "title": "Project management",
      "rows": [
        {
          "feature": "Project limits",
          "note": "The project is a container for organizing and managing related tasks, datasets, and annotations.",
          "values": [
            "1",
            "30",
            "50",
            "100"
          ]
        },
        {
          "feature": "Tasks limit",
          "note": "The project is a container for organizing and managing related tasks, datasets, and annotations.",
          "values": [
            "3",
            "750",
            "1250",
            "2500"
          ]
        },
        {
          "feature": "Team collaboration",
          "note": "[Create an organization](https://docs.cvat.ai/docs/manual/advanced/organization/#create-new-organization), then subscribe to the Team plan to work on projects together.",
          "values": [
            "✓",
            "✓",
            "✓",
            "✓"
          ]
        }
      ]
    },
    {
      "title": "Data management",
      "rows": [
        {
          "feature": "Internal storage",
          "note": "The space allocated for datasets uploaded by users directly to the platform.",
          "values": [
            "1 GB",
            "75 GB",
            "125 GB",
            "250 GB"
          ]
        },
        {
          "feature": "Cloud storage limit",
          "note": "(Unlimited storage size)  \nFor more information, see [Cloud Storages](https://docs.cvat.ai/docs/workspace/cloud-storages/).",
          "values": [
            "1",
            "9",
            "15",
            "30"
          ]
        },
        {
          "feature": "API Access",
          "note": "Programmatic access to CVAT.ai API functionality to use in the other systems.",
          "values": [
            "✓",
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Data export",
          "note": "The feature allows you to [export a dataset (annotations + images)](https://docs.cvat.ai/docs/manual/advanced/formats/) that is ready for use in model training.",
          "values": [
            "Annotations only",
            "Annotations & images",
            "Annotations & images",
            "Annotations & images"
          ]
        }
      ]
    },
    {
      "title": "Quality control & reporting",
      "rows": [
        {
          "feature": "Manual review",
          "note": "For more information, see [Manual QA and Review](https://docs.cvat.ai/docs/manual/advanced/analytics-and-monitoring/manual-qa/).",
          "values": [
            "✓",
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Ground truth job",
          "note": "For more information, see [Honey Pot & Ground Truth Job](https://docs.cvat.ai/docs/manual/advanced/analytics-and-monitoring/auto-qa/).",
          "values": [
            "✓",
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Honey pot",
          "note": "For more information, see [Honey Pot & Ground Truth Job](https://docs.cvat.ai/docs/manual/advanced/analytics-and-monitoring/auto-qa/).",
          "values": [
            "✓",
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Reports & analytics",
          "note": "For more information, see [Performance & Monitoring](https://docs.cvat.ai/docs/manual/advanced/analytics-and-monitoring/analytics/).",
          "values": [
            "—",
            "✓",
            "✓",
            "✓"
          ]
        }
      ]
    },
    {
      "title": "Advanced security",
      "rows": [
        {
          "feature": "SSO",
          "note": "Seamlessly log in with a single set of credentials using your organization's identity provider for secure and easy access. Available only for annual plans.",
          "values": [
            "—",
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Role-based access controls",
          "note": "Assign permissions based on user roles to control access to sensitive data and features, ensuring the right people have the right access.",
          "values": [
            "—",
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Audit logs",
          "note": "Track and review user actions with detailed logs, enhancing accountability and security for your team. Available through API.",
          "values": [
            "—",
            "✓",
            "✓",
            "✓"
          ]
        }
      ]
    },
    {
      "title": "Automation",
      "rows": [
        {
          "feature": "Webhooks limit",
          "note": "For more information, see [Webhooks](https://docs.cvat.ai/docs/administration/community/advanced/webhooks/).",
          "values": [
            "1",
            "30",
            "50",
            "100"
          ]
        },
        {
          "feature": "Internal AI agent calls (AI Tools)",
          "note": "For more information, see [OpenCV and AI Tools](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-tools/).",
          "values": [
            "100 /month",
            "30.000 /month",
            "50.000 /month",
            "100.000 /month"
          ]
        },
        {
          "feature": "External AI agent calls",
          "note": "For more information, see [Hugging Face and Roboflow](/resources/blog/request-features).",
          "values": [
            "100 /month",
            {
              "text": "Fair usage",
              "note": "[Fair Usage Policy](/fair-usage-policy)"
            },
            {
              "text": "Fair usage",
              "note": "[Fair Usage Policy](/fair-usage-policy)"
            },
            {
              "text": "Fair usage",
              "note": "[Fair Usage Policy](/fair-usage-policy)"
            }
          ]
        },
        {
          "feature": "Running automatic annotation on a batch of images",
          "note": "For more information, see [Automatic Annotation](https://docs.cvat.ai/docs/annotation/auto-annotation/automatic-annotation/).",
          "values": [
            "—",
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Integration with Hugging Face & Roboflow",
          "note": "Streamline annotation by integrating [Hugging Face and Roboflow models](/resources/blog/request-features).",
          "values": [
            "1",
            "9",
            "15",
            "30"
          ]
        },
        {
          "feature": "SAM 2 and SAM 3 for image segmentation",
          "note": "For more information, see [Automatic Annotation](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-tools/#interactors-models).",
          "values": [
            "—",
            "✓",
            "✓",
            "✓"
          ]
        },
        {
          "feature": "SAM 2 for video segmentation and tracking",
          "note": "For more information, see [Automatic Annotation](https://docs.cvat.ai/docs/annotation/auto-annotation/segment-anything-2-tracker/).",
          "values": [
            "—",
            "✓",
            "✓",
            "✓"
          ]
        }
      ]
    },
    {
      "title": "Community & support",
      "rows": [
        {
          "feature": "Dedicated customer support",
          "values": [
            "Community support on GitHub and Discord",
            "✓",
            "✓",
            "✓"
          ]
        }
      ]
    }
  ]
},
  solo: {
  "columns": [
    "Free",
    "Solo"
  ],
  "groups": [
    {
      "title": "Supported data types",
      "rows": [
        {
          "feature": "Image",
          "note": ".jpeg, .png, .bmp, .ppm, .pdf, .tiff, and others.",
          "values": [
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Video",
          "note": ".mp4, .avi, .mov, and others.",
          "values": [
            "✓",
            "✓"
          ]
        },
        {
          "feature": "3D",
          "note": ".pcd, .bin.",
          "values": [
            "✓",
            "✓"
          ]
        }
      ]
    },
    {
      "title": "Project management",
      "rows": [
        {
          "feature": "Project limits",
          "note": "The project is a container for organizing and managing related tasks, datasets, and annotations.",
          "values": [
            "1",
            "10"
          ]
        },
        {
          "feature": "Tasks limit",
          "values": [
            "3",
            "250"
          ]
        },
        {
          "feature": "Team collaboration",
          "note": "[Create an organization](https://docs.cvat.ai/docs/manual/advanced/organization/#create-new-organization), then subscribe to the Team plan to work on projects together.",
          "values": [
            "—",
            "—"
          ]
        }
      ]
    },
    {
      "title": "Data management",
      "rows": [
        {
          "feature": "Internal storage",
          "note": "The space allocated for datasets uploaded by users directly to the platform.",
          "values": [
            "1 GB",
            "25 GB"
          ]
        },
        {
          "feature": "Cloud storage limit",
          "note": "(Unlimited storage size)  \nFor more information, see [Cloud Storages](https://opencv.github.io/cvat/docs/manual/basics/cloud-storages/).",
          "values": [
            "1",
            "3"
          ]
        },
        {
          "feature": "API Access",
          "note": "Programmatic access to CVAT.ai API functionality to use in the other systems.",
          "values": [
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Data export",
          "note": "The feature allows you to [export a dataset (annotations + images)](https://docs.cvat.ai/docs/manual/advanced/formats/) that is ready for use in model training.",
          "values": [
            "Annotations only",
            "Annotations + images"
          ]
        }
      ]
    },
    {
      "title": "Quality control & reporting",
      "rows": [
        {
          "feature": "Manual review",
          "note": "For more information, see [Manual QA and Review](https://docs.cvat.ai/docs/manual/advanced/analytics-and-monitoring/manual-qa/).",
          "values": [
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Ground truth job",
          "note": "For more information, see [Honey Pot & Ground Truth Job](https://docs.cvat.ai/docs/manual/advanced/analytics-and-monitoring/auto-qa/).",
          "values": [
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Honey pot",
          "note": "For more information, see [Honey Pot & Ground Truth Job](https://docs.cvat.ai/docs/manual/advanced/analytics-and-monitoring/auto-qa/).",
          "values": [
            "✓",
            "✓"
          ]
        },
        {
          "feature": "Reports & analytics",
          "note": "For more information, see [Performance & Monitoring](https://docs.cvat.ai/docs/manual/advanced/analytics-and-monitoring/analytics/).",
          "values": [
            "—",
            "✓"
          ]
        }
      ]
    },
    {
      "title": "Advanced security",
      "rows": [
        {
          "feature": "SSO",
          "values": [
            "—",
            "—"
          ]
        },
        {
          "feature": "Role-based access controls",
          "values": [
            "—",
            "—"
          ]
        },
        {
          "feature": "Audit logs",
          "note": "Available through API.",
          "values": [
            "—",
            "—"
          ]
        }
      ]
    },
    {
      "title": "Automation",
      "rows": [
        {
          "feature": "Webhooks limit",
          "note": "For more information, see [Webhooks](https://opencv.github.io/cvat/docs/administration/advanced/webhooks/).",
          "values": [
            "1",
            "10"
          ]
        },
        {
          "feature": "Internal AI agent calls (AI Tools)",
          "note": "For more information, see [OpenCV and AI Tools](https://opencv.github.io/cvat/docs/manual/advanced/ai-tools/).",
          "values": [
            "100 /month",
            "10.000 /month"
          ]
        },
        {
          "feature": "External AI agent calls",
          "note": "For more information, see [Hugging Face and Roboflow](/resources/blog/request-features).",
          "values": [
            "100 / month",
            {
              "text": "Fair usage",
              "note": "[Fair Usage Policy](/fair-usage-policy)"
            }
          ]
        },
        {
          "feature": "Running automatic annotation on a batch of images",
          "note": "For more information, see [Automatic Annotation](https://opencv.github.io/cvat/docs/manual/advanced/automatic-annotation/).",
          "values": [
            "—",
            "✓"
          ]
        },
        {
          "feature": "Hugging Face & Roboflow integrations",
          "note": "Streamline annotation by integrating [Hugging Face and Roboflow models](/resources/blog/request-features).",
          "values": [
            "1",
            "3"
          ]
        },
        {
          "feature": "SAM 2 and SAM 3 for image segmentation",
          "note": "For more information, see [Automatic Annotation](https://docs.cvat.ai/docs/annotation/auto-annotation/segment-anything-2-tracker/).",
          "values": [
            "—",
            "✓"
          ]
        }
      ]
    },
    {
      "title": "Community & support",
      "rows": [
        {
          "feature": "Dedicated customer support",
          "values": [
            "Community support on GitHub and Discord",
            "✓"
          ]
        }
      ]
    }
  ]
},
};

const D = "https://docs.cvat.ai/docs";
/** Each question links to its answer in the CVAT docs, as on the old page. */
export const FAQ = {
  title: "Frequently Asked Questions",
  items: [
    { q: "How to add VAT/tax and other information to the CVAT.ai invoice before the first payment?", href: `${D}/enterprise/subscription-management/#how-to-add-vattax-and-other-information-to-the-cvatai-invoice-before-the-first-payment` },
    { q: "How do you update VAT/tax information and other details for upcoming invoices from CVAT.ai?", href: `${D}/enterprise/subscription-management/#how-to-update-vattax-information-and-other-details-for-upcoming-invoices-from-cvatai` },
    { q: "Can a paid invoice be modified?", href: `${D}/enterprise/subscription-management/#can-a-paid-invoice-be-modified` },
    { q: "How can I get a quota before I subscribe? How do I add a PO number to my invoices?", href: `${D}/enterprise/subscription-management/#how-can-i-get-a-quote-before-i-subscribe-how-to-add-a-po-number-to-my-invoices` },
    { q: "Can you sign an agreement before I subscribe?", href: `${D}/enterprise/subscription-management/#can-you-sign-an-agreement-before-i-subscribe` },
    { q: "Can you handle a bank transfer with 30-day payment terms?", href: `${D}/enterprise/subscription-management/#can-you-handle-a-bank-transfer-with-30-day-payment-terms` },
    { q: "Where can I find my invoices?", href: `${D}/enterprise/subscription-management/#where-can-i-find-my-invoices` },
    { q: "I am a student, can I have a discount or free access?", href: `${D}/enterprise/subscription-management/#i-am-a-student-can-i-have-a-discount-or-free-access` },
    { q: "Can I pay with a bank transfer?", href: `${D}/enterprise/subscription-management/#paying-with-bank-transfer` },
    { q: "How to change the payment method?", href: `${D}/enterprise/subscription-management/#how-to-change-the-payment-method` },
    { q: "Adding and removing team members", href: `${D}/enterprise/subscription-management/#adding-and-removing-team-members` },
    { q: "How to change the plan from Solo to Team?", href: `${D}/enterprise/subscription-management/#how-to-change-the-plan-from-solo-to-team` },
    { q: "How to switch from a monthly subscription to an annual one?", href: `${D}/enterprise/subscription-management/#how-to-switch-from-a-monthly-subscription-to-an-annual-one` },
    { q: "Can I subscribe to several plans?", href: `${D}/enterprise/subscription-management/#can-i-subscribe-to-several-plans` },
    { q: "Cancel plan: What will happen to my data?", href: `${D}/account_management/subscription-management/#what-will-happen-to-my-data` },
    { q: "How to cancel any plan?", href: `${D}/enterprise/subscription-management/#how-to-cancel-any-plan` },
    { q: "How can I get a refund?", href: `${D}/enterprise/subscription-management/#how-can-i-get-a-refund` },
  ],
} as const;

export const CLOSING = {
  title: "Get Started Today",
  description: "Build, scale, and deliver high-quality training data for your AI models with CVAT.",
  ctas: [
    { label: "Try CVAT Online", href: "https://app.cvat.ai/auth/register" },
    { label: "Talk to sales", href: "/sales" },
  ],
  note: "Free plan available • No credit card required • GDPR & CCPA compliant",
} as const;
