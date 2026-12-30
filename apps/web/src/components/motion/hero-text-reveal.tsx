"use client";

import gsap from "gsap";
import { useLayoutEffect, useRef, type ReactNode } from "react";

/**
 * Splits children text into word-level spans and animates them in
 * with staggered blur + slide-up on mount.
 *
 * Usage:
 *   <HeroTextReveal>نحوّل أحلامك إلى إنجازات حقيقية</HeroTextReveal>
 *
 * Also animates sibling elements passed via `afterElements` (subtitle, description, buttons).
 */
/* T14-5 §7 الحركة بند 2 و 8: HeroTextReveal كان بيخبي عنوان أول الصفحة
   ويظهره كلمة كلمة. العنوان لازم يبان من أول لحظة، فاتشال. */

export function HeroFadeIn({
  children,
  className,
  delay = 0.55,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(el, { opacity: 0, y: 20 });
    const tween = gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      delay,
      ease: "power3.out",
    });

    return () => {
      tween.kill();
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
