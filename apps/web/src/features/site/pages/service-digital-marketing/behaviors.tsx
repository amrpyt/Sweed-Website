"use client";

import {
  monthMoon,
  fourQuestions,
  monthPlans,
} from "@/features/site/behaviors/service-marketing";
import { workSteps } from "@/features/site/behaviors/service-parts";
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
  workSteps,
  monthMoon,
  fourQuestions,
  monthPlans,
];

export function DigitalMarketingBehaviors() {
  useBehaviors(RUN);
  return null;
}
