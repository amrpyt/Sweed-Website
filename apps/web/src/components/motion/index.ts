"use client";

/* T14-5 §7 قواعد الحركة بند 8: اتشال من هنا ومن الموقع كله
   text-signal-reveal و horizontal-scroll و preloader و hero-text-reveal و
   magnetic-button و circle-cursor و gradual-blur و smooth-scroll. */
export { Reveal } from "./reveal";
export { HeroFadeIn } from "./hero-text-reveal";

/* T14-5 §7 جدول الحركة: M1 لـ M15، كلهم من مكان واحد. */
export { Motion, motionClassName, motionScrimClassName } from "./motion";
export {
  motionDistancePx,
  motionNames,
  staggerDelay,
  staggerMaxItems,
  staggerStepMs,
  type MotionCode,
} from "./motion-codes";
