"use client";

import {
  envelope,
  finder,
  topicLine,
} from "@/features/site/behaviors/articles";
import { carousels } from "@/features/site/behaviors/carousel";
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
  finder,
  topicLine,
  envelope,
  carousels,
];

export function ArticlesBehaviors() {
  useBehaviors(RUN);
  return null;
}
