"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { getWhatsappUrl } from "@/content/company";
import styles from "./floating-whatsapp.module.css";

/**
 * T14-5 N6: زرار واتساب ثابت.
 *
 * دايرة 52، أسفل الشمال، على 16 من الحواف ومن
 * env(safe-area-inset-bottom)، خلفية #17694a وأيقونة بيضا، واسمه
 * لقارئ الشاشة "كلمنا واتساب". بيظهر بـ M15، ومش موجود في صفحات /go
 * على الموبايل. والرسالة فيها اسم الصفحة.
 *
 * شرط القبول: ما يغطيش أي زرار ولا خانة على 360. فبيختفي في حالتين:
 * لما أي فورم يبان على الشاشة، ولما يبقى فيه زرار أو لينك أو خانة
 * تحته بالظبط. التانية دي اتكشفت بالقياس على 360: الفورم لوحده
 * مكانش كفاية، كان لسه بيغطي زراير في الباقات والمنتجات والشركات
 * الكبيرة والاستشارات.
 */

const label = "كلمنا واتساب";

export function FloatingWhatsapp({ context }: { context?: string }) {
  const pathname = usePathname() ?? "/";
  const [shown, setShown] = useState(false);
  const updateRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    /* بيختفي لما أي فورم في الصفحة يبان على الشاشة. */
    const forms = document.querySelectorAll("form");
    let formVisible = false;

    const observer = new IntersectionObserver(
      (entries) => {
        formVisible = entries.some((entry) => entry.isIntersecting);
        updateRef.current?.();
      },
      { threshold: 0.05 },
    );
    for (const form of forms) observer.observe(form);

    /* فيه زرار أو خانة تحت الدايرة؟ بنقارن المستطيلات نفسها، مش
       نقط عينة: زرار ممكن يلمس الدايرة من غير ما يعدي على أي نقطة
       بنختارها. وده اللي حصل فعلا مع "اطلب الباقة" في الباقات. */
    const coversAControl = () => {
      const size = 52;
      const edge = 16;
      const left = edge;
      const right = edge + size;
      const bottom = window.innerHeight - edge;
      const top = bottom - size;

      const controls = document.querySelectorAll(
        "main a, main button, main input, main select, main textarea, main [role='button'], main [role='tab']",
      );

      for (const control of controls) {
        const box = control.getBoundingClientRect();
        if (box.width === 0 || box.height === 0) continue;
        /* بره الشريط السفلي خالص؟ ما يهمناش. */
        if (box.bottom < top || box.top > bottom) continue;
        if (box.right < left || box.left > right) continue;
        return true;
      }

      return false;
    };

    const update = () => {
      const scrolled = window.scrollY > window.innerHeight * 0.5;
      setShown(scrolled && !formVisible && !coversAControl());
    };

    updateRef.current = update;
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  /* صفحات الحملات على الموبايل ليها شريطها الثابت، فمفيش زرارين فوق بعض. */
  if (pathname.startsWith("/go/")) return null;

  const message = `أهلا سويد، أنا جاي من ${context ?? pathname}`;

  return (
    <a
      aria-label={label}
      className={styles.button}
      data-shown={shown ? "true" : "false"}
      data-sweed-whatsapp=""
      href={getWhatsappUrl(message)}
      rel="noreferrer"
      target="_blank"
    >
      <svg aria-hidden="true" focusable="false" height="24" viewBox="0 0 24 24" width="24">
        <path
          d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2m0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 8.24 8.24c0 4.54-3.7 8.23-8.24 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.12.25-.29.37-.44.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43h-.47c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.17 1.74 2.65 4.21 3.72.59.25 1.05.4 1.4.52.59.18 1.13.16 1.55.1.47-.07 1.46-.6 1.67-1.18.2-.57.2-1.07.14-1.17-.06-.11-.22-.17-.47-.29"
          fill="currentColor"
        />
      </svg>
    </a>
  );
}
