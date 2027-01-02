"use client";

import { counters } from "@/features/site/behaviors/counters";
import { inlineVideo } from "@/features/site/behaviors/inline-video";
import {
  advertWall,
  filmStrip,
  foundationSteps,
  phoneStories,
  sectionFilters,
  systemSlider,
} from "@/features/site/behaviors/portfolio";
import {
  fitTitles,
  header,
  scrollTools,
} from "@/features/site/behaviors/shell";
import { useBehaviors } from "@/features/site/behaviors/use-behaviors";

const PORTFOLIO = [
  fitTitles,
  header,
  scrollTools,
  counters,
  foundationSteps,
  sectionFilters,
  phoneStories,
  filmStrip,
  advertWall,
  systemSlider,
  inlineVideo,
];

export function PortfolioBehaviors() {
  useBehaviors(PORTFOLIO);
  return null;
}
