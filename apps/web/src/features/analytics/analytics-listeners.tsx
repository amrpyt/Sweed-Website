"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * T14-5 القسم 11: الأحداث اللي بتتبع من غير ما كل زرار يعرف عن القياس
 * حاجة. مستمع واحد على الصفحة كلها، فأي لينك واتساب في أي مكان
 * بيتحسب، والزرار اللي عليه data-sweed-event كمان.
 *
 * ما بيتبعتش مع أي حدث غير الصفحة واسم الحاجة اللي اتضغطت: مفيش اسم
 * ولا رقم ولا كلام الزائر، وde الدالة track نفسها بتتأكد منه تاني.
 */
export function AnalyticsListeners() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const el = target?.closest?.("a, button");
      if (!el) return;

      const named = el.getAttribute("data-sweed-event");
      if (named) {
        track(named as Parameters<typeof track>[0], {
          page: window.location.pathname,
          item: el.getAttribute("data-sweed-event-item") ?? "",
        });
        return;
      }

      const href = el.getAttribute("href") ?? "";
      if (href.includes("wa.me")) {
        track("whatsapp_click", { page: window.location.pathname });
      }
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  useEffect(() => {
    /* زيارة جاية من كود QR: ?src=qr */
    const src = new URLSearchParams(window.location.search).get("src");
    if (src === "qr") track("qr_visit", { page: window.location.pathname });
  }, []);

  return null;
}
