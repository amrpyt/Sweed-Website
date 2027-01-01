"use client";

import {
  sessionClock,
  startFrom,
  sessionStops,
  sessionSheet,
} from "@/features/site/behaviors/service-diagnosis";
import {
  fitTitles,
  header,
  scrollTools,
} from "@/features/site/behaviors/shell";
import { useBehaviors } from "@/features/site/behaviors/use-behaviors";

const RUN = [
  fitTitles,
  header,
  scrollTools,
  sessionClock,
  startFrom,
  sessionStops,
  sessionSheet,
];

export function DiagnosisBehaviors() {
  useBehaviors(RUN);
  return null;
}
