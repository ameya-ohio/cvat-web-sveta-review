import type { AbxDemo } from "@/components/abx/types";

export const agility: AbxDemo = {
  slug: "agility",
  company: "Agility Robotics",
  prospect: { name: "Pras Velagapudi", title: "CTO" },
  // TODO: Cam's title, photo and booking link
  rep: { name: "Cam Barcus", title: "Account Executive, CVAT", bookingUrl: "#book" },
  hero: {
    title: "Perception data for cooperatively safe humanoids",
    description: "Label people, totes and new skills from Digit's own cameras, with quality evidence you can audit.",
  },
  whyNow: {
    title: "Every October announcement runs on perception data",
    description: "Here's where CVAT fits in what Agility shipped this month.",
    signals: [
      {
        title: "Digit 5 and NVIDIA Halos",
        line: "Safe human detection learns from people labelled in every pose, vest and partial view your sites produce.",
        source: {
          name: "Agility Robotics",
          date: "Oct 22, 2026",
          url: "https://www.agilityrobotics.com/content/agility-robotics-expands-nvidia-collaboration-as-it-prepares-digit-5-for-commercial-scale",
        },
      },
      {
        title: "Two new GXO sites",
        line: "New sites bring new totes, conveyors and layouts to label, at the pace of each deployment.",
        source: {
          name: "Agility Robotics",
          date: "Oct 26, 2026",
          url: "https://www.agilityrobotics.com/content/gxo-and-agility-robotics-expand-partnership-to-accelerate-deployment-of-humanoids-in-u-s-operations",
        },
      },
      {
        title: "Pittsburgh software and AI center",
        line: "Real-robot episodes, segmented and tracked frame by frame, show how each new skill performs beyond simulation.",
        source: {
          name: "Agility Robotics",
          date: "Oct 21, 2026",
          url: "https://www.agilityrobotics.com/content/agility-robotics-expands-pittsburgh-presence-to-support-growing-customer-deployments",
        },
      },
    ],
  },
  demo: {
    scenario: "shared-aisle",
    title: "See it on a shared‑aisle dataset",
    description: "Six steps from raw head-camera video to a training-ready export.",
  },
  help: {
    title: "One data layer from the aisle to Digit 5",
    description: "The same projects, QA and exports serve every team taking Digit into shared spaces.",
    points: [
      {
        title: "People labelled for safety",
        body: "Boxes and full-body skeletons on every worker, scored against Ground Truth before they reach your human-detection model.",
      },
      {
        title: "Capacity for every new site",
        body: "CVAT Labeling annotators join your team's projects, so each new site is labelled at the pace of its deployment.",
      },
      {
        title: "Real episodes for new skills",
        body: "Robot-camera video, tracked and segmented frame by frame, exported straight to training.",
      },
    ],
  },
};
