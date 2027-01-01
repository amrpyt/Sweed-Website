import type { MouseEvent } from "react";

/**
 * أي جزء الزائر بيكتب فيه أو بيظهر فيه كلامه. Clarity بيغطي الكلام اللي جواه على جهاز الزائر
 * قبل ما يبعت التسجيل. خانات الكتابة نفسها متغطية عنده من غير كده كمان.
 */
export const unrecorded = { "data-clarity-mask": "true" } as const;

/**
 * لينك واتساب جواه كلام الزائر. خدمات القياس بتقرا عنوان أي لينك، فالعنوان المكتوب في الصفحة
 * من غير الرسالة، والرسالة بتتحط وقت الضغط بس.
 */
export const privateLink = (href: string, inNewTab = false) => ({
  href: href.split("?")[0],
  onClick: (event: MouseEvent) => {
    event.preventDefault();
    if (inNewTab) window.open(href, "_blank", "noopener,noreferrer");
    else location.assign(href);
  },
});
