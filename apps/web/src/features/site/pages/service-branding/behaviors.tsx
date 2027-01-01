"use client";

import {
  oneTeam,
  heroTower,
  towerRooms,
  packageFloors,
} from "@/features/site/behaviors/service-branding";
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
  oneTeam,
  heroTower,
  towerRooms,
  packageFloors,
];

export function BrandingBehaviors() {
  useBehaviors(RUN);
  return null;
}
