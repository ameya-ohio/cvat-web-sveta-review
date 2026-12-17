import type { AbxDemo } from "@/components/abx/types";

export const robotiq: AbxDemo = {
  slug: "robotiq",
  company: "Robotiq",
  prospect: { name: "Jean-Philippe Jobin", title: "CTO" },
  // TODO: Cam's title, photo and booking link
  rep: { name: "Cam Barcus", title: "Account Executive, CVAT", bookingUrl: "#book" },
  hero: {
    title: "Train Robotiq's Physical AI on data you can trust",
    description: "Label grasps, contacts and 3D scans in one workspace, then export straight into your simulation and training stack.",
  },
  whyNow: {
    title: "Every launch this year runs on labelled data",
    description: "Here's where CVAT fits in what you've shipped in 2026.",
    signals: [
      {
        title: "TSF-85 tactile fingertips",
        line: "Grasping that generalizes across objects needs grasp points and contact moments labelled across every part family, frame by frame.",
        source: {
          name: "Robotics 24/7",
          date: "Feb 2, 2026",
          url: "https://www.robotics247.com/article/robotiq-launches-tsf-85-tactile-sensor-fingertips-for-2f-85-adaptive-gripper",
        },
      },
      {
        title: "IQ workcell platform",
        line: "Site scans become workcell designs. CVAT labels the 3D point clouds and camera frames that make those scans reliable.",
        source: {
          name: "Robotics 24/7",
          date: "Jun 2, 2026",
          url: "https://www.robotics247.com/article/robotiq-introduces-iq-platform-to-automate-robotic-workcell-integration",
        },
      },
      {
        title: "CES palletizing with UR and Siemens",
        line: "A digital twin is only as good as the real cell data it's checked against: boxes, pallets and layers, segmented from cell cameras.",
        source: {
          name: "Robotics 24/7",
          date: "Jan 8, 2026",
          url: "https://www.robotics247.com/article/ces-2026-universal-robots-robotiq-showcase-palletizing-offering-in-collaboration-with-siemens",
        },
      },
    ],
  },
  demo: {
    scenario: "bin-picking",
    title: "See it on a bin\u2011picking dataset",
    description: "Six steps from raw wrist-camera frames to a training-ready export.",
  },
  help: {
    title: "One data layer for grippers, workcells and twins",
    description: "The same projects, QA and exports serve every team building Physical AI at Robotiq.",
    points: [
      {
        title: "Grasp data at fleet scale",
        body: "SAM 3 pre-labels every part, then your engineers or CVAT Labeling add grasp contacts, the same way for every part family.",
      },
      {
        title: "3D and camera data in one place",
        body: "Label site-scan point clouds with cuboids alongside the cell-camera frames captured with them.",
      },
      {
        title: "Validation you can audit",
        body: "Ground Truth scores, thresholds and issue trails for every dataset your digital twin is checked against.",
      },
    ],
  },
};
