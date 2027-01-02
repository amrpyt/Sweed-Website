"use client";

import { useEffect } from "react";
import { rememberOrigin } from "@/features/requests/origin";
import { start, type Behavior } from "./core";
import { cues } from "./cues";
import { restOffscreen } from "./rest-offscreen";
import { strips } from "./strips";

/** القايمة بتتكتب برة المكون، فبتشتغل مرة واحدة مع الصفحة وتقف معاها. */
export function useBehaviors(behaviors: Behavior[]) {
  useEffect(() => {
    rememberOrigin();
    const stop = start(behaviors);
    /* الحركات بتبدأ بعد ما الصفحة ترد على الزائر، عشان الموبايل الضعيف ما يقفش وهي بتفتح. */
    let rest: (() => void) | undefined;
    const later = setTimeout(
      () => (rest = start([strips, cues, restOffscreen])),
    );
    return () => {
      clearTimeout(later);
      rest?.();
      stop();
    };
  }, [behaviors]);
}
