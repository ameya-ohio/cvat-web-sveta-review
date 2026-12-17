import type { ReactNode } from "react";
import { AnnotationScreen, CreateTaskScreen, QualityScreen, TaskScreen } from "./screens";
import type { Scenario } from "./types";

/* The walkthrough's beats, the same 14 for every scenario: six steps, each made of one or more beats. A beat is one
   screen state and the single element the viewer clicks (by data-target) to move on. Tips come from the scenario. */

export type Beat = { step: number; target: string; side: "top" | "bottom" | "left" | "right"; screen: () => ReactNode };

export function beatsFor(sc: Scenario): readonly (Beat & { tip: string })[] {
  const firstCvat = sc.members.find((m) => m.team === "cvat")!.user;
  const low = sc.scores.find((s) => !s.ok)!.id;
  const beats: Beat[] = [
    { step: 0, target: "submit", side: "top", screen: () => <CreateTaskScreen sc={sc} /> },

    { step: 1, target: "assignee-0", side: "bottom", screen: () => <TaskScreen sc={sc} assigned={0} /> },
    { step: 1, target: `member-${firstCvat}`, side: "right", screen: () => <TaskScreen sc={sc} assigned={0} dropdown /> },
    { step: 1, target: "job-0", side: "right", screen: () => <TaskScreen sc={sc} assigned={sc.jobIds.length} stagger /> },

    { step: 2, target: "ai-tools", side: "right", screen: () => <AnnotationScreen sc={sc} /> },
    { step: 2, target: "annotate", side: "right", screen: () => <AnnotationScreen sc={sc} aiOpen /> },

    { step: 3, target: "extra-shape", side: "top", screen: () => <AnnotationScreen sc={sc} masks stagger /> },
    { step: 3, target: "save", side: "bottom", screen: () => <AnnotationScreen sc={sc} masks extra /> },

    { step: 4, target: "qc-jobs", side: "bottom", screen: () => <QualityScreen sc={sc} tab="requirements" /> },
    { step: 4, target: `qc-job-${low}`, side: "right", screen: () => <QualityScreen sc={sc} tab="jobs" /> },
    { step: 4, target: "resolve", side: "bottom", screen: () => <AnnotationScreen sc={sc} masks review /> },

    { step: 5, target: "actions", side: "left", screen: () => <TaskScreen sc={sc} assigned={sc.jobIds.length} accepted /> },
    { step: 5, target: "export-item", side: "bottom", screen: () => <TaskScreen sc={sc} assigned={sc.jobIds.length} accepted actions /> },
    { step: 5, target: "export-ok", side: "right", screen: () => <TaskScreen sc={sc} assigned={sc.jobIds.length} accepted exportOpen /> },
  ];
  return beats.map((b, i) => ({ ...b, tip: sc.tips[i] }));
}

/** The closing state, after the last click. */
export const EndScreen = ({ sc }: { sc: Scenario }) => <TaskScreen sc={sc} assigned={sc.jobIds.length} accepted exported />;
