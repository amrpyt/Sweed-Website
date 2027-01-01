"use client";

import {
  tryIdentity,
  beforeAfter,
  guideBook,
  rightOrWrong,
} from "@/features/site/behaviors/service-identity";
import { workFan, workSteps } from "@/features/site/behaviors/service-parts";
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
  workFan,
  tryIdentity,
  beforeAfter,
  guideBook,
  rightOrWrong,
];

export function IdentityBehaviors() {
  useBehaviors(RUN);
  return null;
}
