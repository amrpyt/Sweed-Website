"use client";

import {
  envelope,
  finder,
  topicLine,
} from "@/features/site/behaviors/articles";
import {
  fitTitles,
  header,
  scrollTools,
} from "@/features/site/behaviors/shell";
import { useBehaviors } from "@/features/site/behaviors/use-behaviors";

const RUN = [fitTitles, header, scrollTools, finder, topicLine, envelope];

export function ArticlesBehaviors() {
  useBehaviors(RUN);
  return null;
}
