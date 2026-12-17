import type { Scenario } from "../demo/types";
import { binPicking } from "./bin-picking";
import { defectInspection } from "./defect-inspection";
import { drivingCamera } from "./driving-camera";
import { livestockMonitoring } from "./livestock-monitoring";
import { miningShovel } from "./mining-shovel";
import { orchardFruit } from "./orchard-fruit";
import { packageInspection } from "./package-inspection";
import { parcelMapping } from "./parcel-mapping";
import { pcbInspection } from "./pcb-inspection";
import { roofInspection } from "./roof-inspection";
import { securityCamera } from "./security-camera";
import { sharedAisle } from "./shared-aisle";
import { solarInspection } from "./solar-inspection";
import { thermalInspection } from "./thermal-inspection";
import { utilityInspection } from "./utility-inspection";
import { weedDetection } from "./weed-detection";
import { wheelInspection } from "./wheel-inspection";

/* Demo scenarios a company page can pick by key. */
export const SCENARIOS = {
  "bin-picking": binPicking,
  "shared-aisle": sharedAisle,
  // A small library per CVAT vertical, reusable for any prospect in it: "{org}" / "{Company}" are filled at render
  // (GuidedDemo). The demo agent picks the scene closest to the prospect's own data.
  // Mfg QA & machine vision
  "defect-inspection": defectInspection,
  "wheel-inspection": wheelInspection,
  "pcb-inspection": pcbInspection,
  "package-inspection": packageInspection,
  // Precision ag & food
  "weed-detection": weedDetection,
  "orchard-fruit": orchardFruit,
  "livestock-monitoring": livestockMonitoring,
  // Inspection & geospatial
  "roof-inspection": roofInspection,
  "utility-inspection": utilityInspection,
  "solar-inspection": solarInspection,
  "parcel-mapping": parcelMapping,
  // Sensors & cameras
  "thermal-inspection": thermalInspection,
  "security-camera": securityCamera,
  "driving-camera": drivingCamera,
  "mining-shovel": miningShovel,
} satisfies Record<string, Scenario>;

export type DemoScenario = keyof typeof SCENARIOS;
