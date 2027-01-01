import type { ReactNode } from "react";
import {
  ConsultingStars,
  ConsultingStars2,
} from "@/features/site/pages/service-consulting/art";
import { Pic } from "@/features/site/pic";

/** أول صفحة الخدمة بصورتها ونجومها، واللي جواها بيتغير. */
export function PlainHero({
  image,
  children,
}: {
  image: { file: string; alt: string };
  children: ReactNode;
}) {
  return (
    <section className="xh xh-biz " id="service-hero">
      <div className="xh-ph" aria-hidden="true">
        <Pic image={image} priority />
      </div>
      <ConsultingStars className="sk-stars xn xn-w " />
      <ConsultingStars2 className="sk-stars xn xn-m " />
      <i className="xh-sh" aria-hidden="true" />
      <div className="container">{children}</div>
    </section>
  );
}
