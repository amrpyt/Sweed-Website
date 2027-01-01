import type { Article } from "@content/articles";
import { articlePage } from "@content/pages/article";
import { PlainActionParts } from "@/features/site/action-parts";
import { Icon } from "@/features/site/icon";

export function ServiceSection({ service }: { service: Article["service"] }) {
  const c = articlePage.service;
  return (
    <HelpCard
      icon={service.icon}
      label={c.label}
      title={service.title}
      text={service.text}
      links={[
        { href: "/contact", label: c.book },
        { href: service.href, label: c.more },
      ]}
    />
  );
}

type HelpCardProps = {
  icon: string;
  label: string;
  title: string;
  text: string;
  links: { href: string; label: string }[];
};

/** الكارت اللي بعد الكلام: خطوة جاية وزرارين. */
export function HelpCard({ icon, label, title, text, links }: HelpCardProps) {
  return (
    <section className="rv1" id="related-service">
      <div className="container">
        <div className="rvc">
          <span>
            <Icon name={icon} />
          </span>
          <div>
            <small>{label}</small>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="btns">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                className={i === 0 ? "btn btn-primary" : "btn btn-ghost"}
              >
                <PlainActionParts>{link.label}</PlainActionParts>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
