import type { NewService } from "@content/new-services";
import type { ServicesContent } from "@content/pages/services";
import { CheckIcon, RouteStar } from "@/features/site/art";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { SomeOf } from "@/features/site/some-of";

/** الخدمات المضافة من اللوحة، بنفس كارت الخدمة وبتكمل الترقيم. */
export function NewCards({
  c,
  services,
}: {
  c: ServicesContent["list"];
  services: NewService[];
}) {
  return services.map(
    ({ slug, name, icon, title, text, parts, ...service }, i) => (
      <article
        key={slug}
        className="vx"
        id={`svc-${slug}`}
        aria-labelledby={`t-${slug}`}
      >
        <div className="vx-t">
          <h2 className="vx-h" id={`t-${slug}`}>
            <i>
              <Icon name={icon} />
            </i>
            <span>{name}</span>
            <b aria-hidden="true">{c.cards.length + i + 1}</b>
          </h2>
          <h3>
            {`${title[0]} `}
            <span className="hl">{title[1]}</span>
          </h3>
          <p>{text}</p>
          <ul aria-label={c.ariaLabel2}>
            {parts.slice(0, 4).map((part) => (
              <li key={part}>
                <CheckIcon width="18" height="18" />
                {part}
              </li>
            ))}
          </ul>
          <SomeOf />
          <div>
            <a href={service.route} className="btn btn-primary">
              <PlainActionParts>{c.label}</PlainActionParts>
            </a>
          </div>
        </div>
        <div className="vx-s" aria-hidden="true">
          <RouteStar className="st4" />
          <b>{c.cards.length + i + 1}</b>
        </div>
        <div className="vx-w">
          <div className="wv w1">
            <figure>
              <Pic image={{ file: service.image, alt: "" }} loading="lazy" />
            </figure>
          </div>
        </div>
      </article>
    ),
  );
}
