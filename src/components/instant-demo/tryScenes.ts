import type { DemoScenario } from "@/components/abx/scenarios";

/* The /try page's data-type chips (shared by the server page and the client demo). */
export const TRY_SCENES: { key: DemoScenario; label: string; thumb: string }[] = [
  { key: "defect-inspection", label: "Factory defects", thumb: "mfg" },
  { key: "driving-camera", label: "Driving and robots", thumb: "driving-camera" },
  { key: "roof-inspection", label: "Drone and aerial", thumb: "geo" },
  { key: "weed-detection", label: "Crops and food", thumb: "ag" },
  { key: "thermal-inspection", label: "Thermal and sensors", thumb: "sen" },
];
