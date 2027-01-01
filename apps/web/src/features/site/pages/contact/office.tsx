import type { ContactContent } from "@content/pages/contact";
import { ForwardArrow, SkNorth } from "@/features/site/art";
import { ContactArt2 } from "@/features/site/pages/contact/art";
import { Icon } from "@/features/site/icon";
import { SocialLinks } from "@/features/site/social-links";

const blocksLook = [{ icon: "pin" }, { icon: "clock" }];

const linksLook = [{ icon: "chat" }, { icon: "plan" }];

export function OfficeSection({ c }: { c: ContactContent["office"] }) {
  return (
    <section className="ki" id="office">
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
      </div>
      <div className="container">
        <div className="ki-g">
          <div className="km">
            <ContactArt2 />
            <div className="km-p">
              <SkNorth uid="k18" className="sk-north km-n" />
              <b>{c.strong}</b>
            </div>
            <span className="km-t">{c.label2}</span>
            <a href={c.href} target="_blank" rel="noreferrer" className="km-b">
              {c.link}
              <ForwardArrow width="22" height="22" />
            </a>
          </div>
          <div className="ki-l">
            {c.blocks.map((item, i) => {
              const look = blocksLook[i % blocksLook.length];
              return (
                <div key={i}>
                  <Icon name={look.icon} />
                  <span>
                    <b>{item.strong}</b>
                    {item.label}
                  </span>
                </div>
              );
            })}
            {c.links.map((item, i) => {
              const look = linksLook[i % linksLook.length];
              return (
                <a key={i} href={item.href}>
                  <Icon name={look.icon} />
                  <span>
                    <b>{item.strong}</b>
                    <em dir="ltr">{item.em}</em>
                  </span>
                </a>
              );
            })}
            <div className="ki-s">
              <b>{c.strong2}</b>
              <SocialLinks className="soc-contact" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
