"use client";

import { countReading } from "@/features/analytics/reads";
import { copyLink, reading } from "@/features/site/behaviors/article";
import { inlineVideo } from "@/features/site/behaviors/inline-video";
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
  reading,
  copyLink,
  inlineVideo,
  countReading,
];

export function ArticleBehaviors() {
  useBehaviors(RUN);
  return null;
}
