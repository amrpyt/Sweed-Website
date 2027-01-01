import type { ContactContent } from "@content/pages/contact";
import { FreeTag } from "@/features/site/action-parts";
import { ChevronIcon, ForwardArrow, SkNorth } from "@/features/site/art";
import { ContactStars } from "@/features/site/pages/contact/art";
import { Icon } from "@/features/site/icon";

export function HeroSection({ c }: { c: ContactContent["hero"] }) {
  const { whatsapp, call, book } = c.ways;
  return (
    <section className="kh" id="contact-hero">
      <ContactStars className="sk-stars " />
      <SkNorth uid="k14" className="sk-north kh-n" />
      <div className="container">
        <nav className="crumb" aria-label={c.ariaLabel}>
          <a href="/">{c.link}</a>
          <ChevronIcon width="15" height="15" />
          <b>{c.strong}</b>
        </nav>
        <h1 data-fit="" suppressHydrationWarning>
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h1>
        <p>{c.text}</p>
        <div className="kh-g">
          <a href={whatsapp.href} target="_blank" rel="noreferrer">
            <i className="fab fa-whatsapp" aria-hidden="true" />
            <span>
              <b>{whatsapp.strong}</b>
              <small dir="ltr">{whatsapp.small}</small>
            </span>
            <ForwardArrow width="22" height="22" />
          </a>
          <a href={call.href}>
            <i className="fas fa-phone" aria-hidden="true" />
            <span>
              <b>{call.strong}</b>
              <small dir="ltr">{call.small}</small>
            </span>
            <ForwardArrow width="22" height="22" />
          </a>
          <a href={book.href}>
            <i>
              <Icon name="calendar" />
            </i>
            <span>
              <b data-fit="">
                {`${book.strong} `}
                <span className="hl">{book.highlight}</span>
                <FreeTag />
              </b>
              <small>{book.small}</small>
            </span>
            <ForwardArrow width="22" height="22" />
          </a>
        </div>
        <p className="kh-o" id="kOpen" data-open={c.open}>
          <i />
          <span>{c.label}</span>
        </p>
      </div>
    </section>
  );
}
