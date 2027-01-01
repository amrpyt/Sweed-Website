"use client";

import {
  monthMoon,
  fourQuestions,
  monthPlans,
} from "@/features/site/behaviors/service-marketing";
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
  monthMoon,
  fourQuestions,
  monthPlans,
];

export function DigitalMarketingBehaviors() {
  useBehaviors(RUN);
  return null;
}
