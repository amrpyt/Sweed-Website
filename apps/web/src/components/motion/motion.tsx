"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import styles from "./motion-codes.module.css";
import { type MotionCode, staggerDelay } from "./motion-codes";

/**
 * T14-5 القسم 7: مكون واحد بينفذ حركات القسم 7 بكودها.
 *
 * بياخد كود الحركة، وبيحط الكلاس بتاعها و data-motion-visible لما السكشن
 * يبان. العتبة 15 في المية زي ما M1 بيقول، ومرة واحدة بس.
 */

type MotionProps = {
  as?: ElementType;
  /** كود الحركة من جدول القسم 7. */
  code: MotionCode;
  children: ReactNode;
  className?: string;
  /** الكارت رقم كام، عشان فرق الـ stagger. */
  index?: number;
  /** الحركات اللي بتشتغل مع فتح الصفحة مش مع السكرول، زي M2. */
  immediate?: boolean;
  style?: CSSProperties;
  /** بيعدي للعنصر اللي تحت، زي href لما as تبقى Link. */
  href?: string;
  prefetch?: boolean;
} & Record<`data-${string}`, string | undefined>;

const motionClass: Record<MotionCode, string> = {
  M1: styles.m1,
  M2: styles.m2,
  M3: styles.m3,
  M4: styles.m4,
  M5: styles.m5,
  M6: styles.m6,
  M7: styles.m7,
  M8: styles.m8,
  M9: styles.m9,
  M10: styles.m10,
  M11: styles.m11,
  M12: styles.m12,
  M13: styles.m13,
  M14: styles.m14,
  M15: styles.m15,
};

/** M1: "أول ما 15 في المية من السكشن يبان، مرة واحدة". */
const visibilityThreshold = 0.15;

export function Motion({ as, code, children, className, index = 0, immediate = false, style, ...rest }: MotionProps) {
  const Component = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(immediate);

  /**
   * T14-5 B7: المحتوى ما يختفيش أبدا لو الجافاسكربت وقف أو الـ observer
   * ما اشتغلش. الحركة بتتسلّح من الجافاسكربت الأول، وقبل كده الكارت ظاهر.
   * useLayoutEffect عشان التسليح يحصل قبل الرسم فالحركة تفضل ناعمة.
   */
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    node.dataset.motionArmed = "true";
  }, []);

  useEffect(() => {
    if (immediate) {
      /* زي M2: بتشتغل مع فتح الصفحة، بعد ما الكلام يظهر. */
      const frame = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      /* متصفح قديم ما بيعرفش IntersectionObserver: المحتوى يظهر على طول،
         زي ما القاعدة 4 بتقول في حالة prefers-reduced-motion. */
      const frame = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(frame);
    }

    /*
     * العنصر اللي أطول من الشاشة، 15 في المية منه ممكن تبقى أطول من الشاشة
     * نفسها، فالعتبة عمرها ما توصل والكارت يفضل مخفي. فالعتبة بتنزل بحيث
     * نص الشاشة يكفي، وفيه هامش 15 في المية تحت عشان الكارت يبان قبل ما
     * يوصل بالظبط، زي ما بيحصل في الاستخدام العادي.
     */
    const height = node.getBoundingClientRect().height;
    const threshold =
      height > 0 ? Math.min(visibilityThreshold, (window.innerHeight * 0.5) / height) : visibilityThreshold;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px 15% 0px", threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <Component
      className={[motionClass[code], className].filter(Boolean).join(" ")}
      data-motion={code}
      data-motion-visible={isVisible ? "true" : "false"}
      ref={ref}
      style={{ ...staggerDelay(index), ...style } as CSSProperties}
      {...rest}
    >
      {children}
    </Component>
  );
}

/** الكلاسات نفسها، للحالات اللي محتاجة تتركب على مكون موجود. */
export const motionClassName = motionClass;
export const motionScrimClassName = styles.m9Scrim;
