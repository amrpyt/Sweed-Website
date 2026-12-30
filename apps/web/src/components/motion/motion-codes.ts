/**
 * T14-5 القسم 7، جدول الحركة: الحركات من M1 لـ M15.
 *
 * كل سكشن بينادي حركته بكودها، والكود ده بيترجم لـ data-motion على العنصر.
 * الحركة نفسها مكتوبة في motion-codes.module.css أو في مكون جاهز.
 *
 * القاعدة 1: حركة أو اتنين بالكتير في السكشن، ونفس الشكل ليه نفس الحركة في
 * كل الصفحات. M10 و M11 على كل الكروت والزراير ومش محسوبين.
 */

export type MotionCode =
  | "M1"
  | "M2"
  | "M3"
  | "M4"
  | "M5"
  | "M6"
  | "M7"
  | "M8"
  | "M9"
  | "M10"
  | "M11"
  | "M12"
  | "M13"
  | "M14"
  | "M15";

export const motionNames: Record<MotionCode, string> = {
  M1: "Staggered Fade Up",
  M2: "Geometric Assemble",
  M3: "Subtle Parallax",
  M4: "SVG Line Draw",
  M5: "Marker Highlight Sweep",
  M6: "Smooth Accordion",
  M7: "FLIP Filter",
  M8: "Marquee with Pause on Hover",
  M9: "Slide In Drawer",
  M10: "Tint Hover with Arrow Nudge",
  M11: "Press Scale",
  M12: "Success Check Draw",
  M13: "Soft Error Shake",
  M14: "Sliding Tab Pill",
  M15: "Slide Up Bar",
};

/** القسم 7: فرق الـ stagger، 60 مللي كمبيوتر و40 موبايل، ولحد 6 كروت بس. */
export const staggerStepMs = { desktop: 60, mobile: 40 } as const;
export const staggerMaxItems = 6;

/** القسم 7: مسافة الحركة، 16 بكسل كمبيوتر و10 موبايل. */
export const motionDistancePx = { desktop: 16, mobile: 10 } as const;

/**
 * بتحط الـ delay على الكارت رقم كام، وبتقف عند الكارت السادس زي ما القسم 7
 * بيقول، عشان الصفحة ما تستناش الكروت الكتير.
 */
export function staggerDelay(index: number) {
  const step = Math.min(index, staggerMaxItems - 1);
  return { "--stagger-index": step } as Record<string, number>;
}
