"use client";

import {
  heroBoard,
  distance,
  street,
  handover,
} from "@/features/site/behaviors/service-advertising";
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
  heroBoard,
  distance,
  street,
  handover,
];

export function AdvertisingBehaviors() {
  useBehaviors(RUN);
  return null;
}
