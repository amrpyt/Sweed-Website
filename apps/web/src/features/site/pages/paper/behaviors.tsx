"use client";

import { reading } from "@/features/site/behaviors/article";
import {
  fitTitles,
  header,
  scrollTools,
} from "@/features/site/behaviors/shell";
import { useBehaviors } from "@/features/site/behaviors/use-behaviors";

const SHELL = [fitTitles, header, scrollTools];
const PAPER = [...SHELL, reading];

export function PaperBehaviors() {
  useBehaviors(PAPER);
  return null;
}

/** الهيدر والعناوين بس، للصفحات اللي مفيهاش حركة خاصة. */
export function ShellBehaviors() {
  useBehaviors(SHELL);
  return null;
}
