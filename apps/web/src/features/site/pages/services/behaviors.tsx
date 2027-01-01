"use client";

import { inlineVideo } from "@/features/site/behaviors/inline-video";
import {
  serviceCards,
  serviceDial,
  serviceReveal,
  serviceRoute,
} from "@/features/site/behaviors/services";
import {
  fitTitles,
  header,
  scrollTools,
} from "@/features/site/behaviors/shell";
import { useBehaviors } from "@/features/site/behaviors/use-behaviors";

const SERVICES = [
  fitTitles,
  header,
  scrollTools,
  serviceDial,
  serviceRoute,
  serviceReveal,
  serviceCards,
  inlineVideo,
];

export function ServicesBehaviors() {
  useBehaviors(SERVICES);
  return null;
}
