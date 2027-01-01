"use client";

import {
  paperToScreen,
  liveFlows,
  twoLanes,
  buildScreens,
  replyDemo,
} from "@/features/site/behaviors/service-software";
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
  paperToScreen,
  liveFlows,
  twoLanes,
  buildScreens,
  replyDemo,
];

export function SoftwareDevelopmentBehaviors() {
  useBehaviors(RUN);
  return null;
}
