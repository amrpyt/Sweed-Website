import type { ServicesContent } from "@content/pages/services";
import { CheckIcon } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";

export function DiagCard({ c }: { c: ServicesContent["diagCard"] }) {
  return (
    <div className="wv w1">
      <figure>
        <Pic image={c.image} loading="lazy" />
      </figure>
      <div className="w1-p">
        <Icon name="plan" />
        <b>{c.strong}</b>
        <ul>
          {c.items.map((item, i) => (
            <li key={i}>
              <i>
                <CheckIcon width="18" height="18" />
              </i>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="w1-t">
        <Icon name="clock" />
        <span>{c.label}</span>
      </div>
    </div>
  );
}
