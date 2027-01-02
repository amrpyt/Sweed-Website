import { contact } from "@content/pages/contact";
import { landing, type Campaign } from "@content/pages/landing";
import { PlainActionParts } from "@/features/site/action-parts";
import { SkNorth } from "@/features/site/art";
import { Icon } from "@/features/site/icon";
import { ContactStars } from "@/features/site/pages/contact/art";
import { BookingSection } from "@/features/site/pages/contact/booking";
import { ShellBehaviors } from "@/features/site/pages/paper/behaviors";

/** صفحة حملة واحدة، بكروت وفورم صفحة اتصل بنا المعتمدة. */
export function LandingPage({ campaign }: { campaign: Campaign }) {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <section className="kh" id="landing-hero">
        <ContactStars className="sk-stars " />
        <SkNorth uid="landing-hero" className="sk-north kh-n" />
        <div className="container">
          <h1 data-fit="" suppressHydrationWarning>
            {`${campaign.title[0]} `}
            <span className="hl">{campaign.title[1]}</span>
          </h1>
          <p>{campaign.text}</p>
          <p>{landing.why}</p>
          <p className="landing-act">
            <a href="#booking" className="btn btn-primary">
              <PlainActionParts>{landing.action}</PlainActionParts>
            </a>
          </p>
        </div>
      </section>
      <Cards id="problem" c={landing.problem} />
      <BookingSection c={contact.booking} />
      <Cards id="outcome" c={landing.outcome} />
      <ShellBehaviors />
    </main>
  );
}

function Cards({ id, c }: { id: string; c: typeof landing.problem }) {
  return (
    <section className="ka" id={id}>
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h2>
      </div>
      <div className="container">
        <ol>
          {c.items.map((item) => (
            <li key={item.text}>
              <span>
                <Icon name={item.icon} />
              </span>
              <b>{item.text}</b>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
