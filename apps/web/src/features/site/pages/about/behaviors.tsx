"use client";

import { method, promiseCompass } from "@/features/site/behaviors/about";
import { counters } from "@/features/site/behaviors/counters";
import { inlineVideo } from "@/features/site/behaviors/inline-video";
import {
  fitTitles,
  header,
  scrollTools,
} from "@/features/site/behaviors/shell";
import { useBehaviors } from "@/features/site/behaviors/use-behaviors";

const ABOUT = [
  fitTitles,
  header,
  scrollTools,
  counters,
  method,
  promiseCompass,
  inlineVideo,
];

export function AboutBehaviors() {
  useBehaviors(ABOUT);
  return null;
}
