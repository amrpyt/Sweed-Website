"use client";

import { useEffect } from "react";
import { rememberOrigin } from "@/features/requests/origin";
import { start, type Behavior } from "./core";

/** القايمة بتتكتب برة المكون، فبتشتغل مرة واحدة مع الصفحة وتقف معاها. */
export function useBehaviors(behaviors: Behavior[]) {
  useEffect(() => {
    rememberOrigin();
    return start(behaviors);
  }, [behaviors]);
}
