"use client";

import { useEffect } from "react";
import { start, type Behavior } from "./core";

/** القايمة بتتكتب برة المكون، فبتشتغل مرة واحدة مع الصفحة وتقف معاها. */
export function useBehaviors(behaviors: Behavior[]) {
  useEffect(() => start(behaviors), [behaviors]);
}
