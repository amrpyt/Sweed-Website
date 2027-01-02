"use client";

import { workSteps } from "@/features/site/behaviors/service-parts";
import {
  fitTitles,
  header,
  scrollTools,
} from "@/features/site/behaviors/shell";
import { useBehaviors } from "@/features/site/behaviors/use-behaviors";

const RUN = [fitTitles, header, scrollTools, workSteps];

export function EnterpriseBehaviors() {
  useBehaviors(RUN);
  return null;
}
