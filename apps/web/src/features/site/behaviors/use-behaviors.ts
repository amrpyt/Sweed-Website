"use client";

import { useEffect } from "react";
import { rememberOrigin } from "@/features/requests/origin";
import { start, type Behavior } from "./core";
import { cues } from "./cues";
import { restOffscreen } from "./rest-offscreen";

/** القايمة بتتكتب برة المكون، فبتشتغل مرة واحدة مع الصفحة وتقف معاها. */
export function useBehaviors(behaviors: Behavior[]) {
  useEffect(() => {
    rememberOrigin();
    return start([...behaviors, cues, restOffscreen]);
  }, [behaviors]);
}
