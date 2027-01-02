import type { DiagnosisContent } from "@content/pages/service-diagnosis";
import {
  DiagnosisArt,
  DiagnosisStars,
  DiagnosisStars2,
} from "@/features/site/pages/service-diagnosis/art";
import { Pic } from "@/features/site/pic";
import { ServiceTop } from "@/features/site/pages/service/title";

export function HeroSection({ c }: { c: DiagnosisContent["hero"] }) {
  return (
    <section className="xh xh-diag " id="service-hero">
      <DiagnosisStars className="sk-stars xn xn-w " />
      <DiagnosisStars2 className="sk-stars xn xn-m " />
      <i className="xh-sh" aria-hidden="true" />
      <div className="container">
        <ServiceTop c={c} />
        <div className="xh-a">
          <div className="dg-a">
            <div className="dg-p">
              <Pic image={c.image} priority />
            </div>
            <DiagnosisArt />
            <div className="dg-m">
              <p aria-live="off">
                <b>{c.strong2}</b>
                <span>{c.label}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
