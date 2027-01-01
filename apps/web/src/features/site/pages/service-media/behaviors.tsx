"use client";

import {
  camera,
  twoVideos,
  timeline,
  grading,
} from "@/features/site/behaviors/service-media";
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
  camera,
  twoVideos,
  timeline,
  grading,
];

export function MediaBehaviors() {
  useBehaviors(RUN);
  return null;
}
