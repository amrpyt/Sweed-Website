"use client";

import { carousels } from "@/features/site/behaviors/carousel";
import {
  compass,
  faq,
  hero,
  offers,
  problemsIntro,
  servicesLine,
  video,
} from "@/features/site/behaviors/home";
import {
  fitTitles,
  header,
  reveal,
  scrollTools,
} from "@/features/site/behaviors/shell";
import { useBehaviors } from "@/features/site/behaviors/use-behaviors";

const HOME = [
  fitTitles,
  header,
  scrollTools,
  hero,
  reveal,
  problemsIntro,
  compass,
  offers,
  carousels,
  faq,
  video,
  servicesLine,
];

export function HomeBehaviors() {
  useBehaviors(HOME);
  return null;
}
