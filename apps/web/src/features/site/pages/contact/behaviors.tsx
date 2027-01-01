"use client";

import { openNow } from "@/features/site/behaviors/open-now";
import {
  fitTitles,
  header,
  scrollTools,
} from "@/features/site/behaviors/shell";
import { useBehaviors } from "@/features/site/behaviors/use-behaviors";

const CONTACT = [fitTitles, header, scrollTools, openNow];

export function ContactBehaviors() {
  useBehaviors(CONTACT);
  return null;
}
