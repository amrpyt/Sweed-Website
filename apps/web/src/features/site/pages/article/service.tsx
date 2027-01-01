import type { Article } from "@content/articles";
import { articlePage } from "@content/pages/article";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";

export function ServiceSection({ service }: { service: Article["service"] }) {
  const c = articlePage.service;
  return (
    <section className="rv1" id="related-service">
      <div className="container">
        <div className="rvc">
          <span>
            <Icon name={service.icon} />
          </span>
          <div>
            <small>{c.label}</small>
            <h2>{service.title}</h2>
            <p>{service.text}</p>
          </div>
          <div className="btns">
            <a href="/contact" className="btn btn-primary">
              <PlainActionParts>{c.book}</PlainActionParts>
            </a>
            <a href={service.href} className="btn btn-ghost">
              <PlainActionParts>{c.more}</PlainActionParts>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
