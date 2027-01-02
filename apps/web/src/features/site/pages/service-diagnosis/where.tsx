import type { DiagnosisContent } from "@content/pages/service-diagnosis";
import { CheckIcon, CloseIcon2, ForwardArrow } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SectionTitle } from "@/features/site/pages/service/title";

const linksLook = [{ icon: "camera" }, { icon: "map" }];

export function WhereSection({ c }: { c: DiagnosisContent["where"] }) {
  return (
    <section className="xg" id="x-where">
      <SectionTitle c={c} />
      <div className="container">
        <div className="dg-w">
          {c.links.map((item, i) => {
            const look = linksLook[i % linksLook.length];
            return (
              <a key={i} href="/contact">
                <Pic image={item.image} loading="lazy" />
                <i>
                  <Icon name={look.icon} />
                </i>
                <span>
                  <b>{item.strong}</b>
                  <small>{item.small}</small>
                </span>
                <ForwardArrow width="22" height="22" />
              </a>
            );
          })}
        </div>
        <div className="dg-y">
          <article>
            <h3>{c.title2}</h3>
            <ul>
              {c.items.map((item, i) => (
                <li key={i}>
                  <CheckIcon width="18" height="18" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="n">
            <h3>{c.title3}</h3>
            <ul>
              {c.items2.map((item, i) => (
                <li key={i}>
                  <CloseIcon2 width="16" height="16" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
