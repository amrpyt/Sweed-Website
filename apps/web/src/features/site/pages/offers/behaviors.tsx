"use client";

import { carousels } from "@/features/site/behaviors/carousel";
import {
  countdowns,
  offerPick,
  offerQuiz,
  offerTabs,
  packageCompare,
} from "@/features/site/behaviors/offers";
import {
  fitTitles,
  header,
  scrollTools,
} from "@/features/site/behaviors/shell";
import { useBehaviors } from "@/features/site/behaviors/use-behaviors";

const OFFERS = [
  fitTitles,
  header,
  scrollTools,
  offerPick,
  offerQuiz,
  packageCompare,
  offerTabs,
  carousels,
  countdowns,
];

export function OffersBehaviors() {
  useBehaviors(OFFERS);
  return null;
}
