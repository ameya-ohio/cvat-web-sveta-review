import type { AbxDemo } from "@/components/abx/types";
import { agility } from "./agility";
import { robotiq } from "./robotiq";

/* Every tailored demo page. Add a company by adding its content file here. */
export const ABX_DEMOS: Record<string, AbxDemo> = {
  [robotiq.slug]: robotiq,
  [agility.slug]: agility,
};
