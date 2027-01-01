"use client";

import {
  ownerPhone,
  threads,
  drawers,
  calendar,
  handoff,
  growth,
} from "@/features/site/behaviors/service-consulting";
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
  ownerPhone,
  threads,
  drawers,
  calendar,
  handoff,
  growth,
];

export function ConsultingBehaviors() {
  useBehaviors(RUN);
  return null;
}
