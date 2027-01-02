import type { ReactNode } from "react";
import type { OfferPage } from "@content/new-offer-pages";
import { company } from "@content/company";
import { offerPage as text } from "@content/pages/offer-page";
import { Arrow, Whatsapp } from "./art";

export const Logo = () => (
  // eslint-disable-next-line @next/next/no-img-element -- لوجو SVG ثابت
  <img
    src="/approved/images/offer-page-logo.svg"
    alt="SWEED"
    width="300"
    height="80"
  />
);

/** عنوان أي جزء، نصه بلون الكلام ونصه بطيخي، ودايما في سطر واحد. */
export const Title = ({ title }: { title: readonly [string, string] }) => (
  <h2 data-fit="">
    {title[0]} <b>{title[1]}</b>
  </h2>
);

/** الزرار الأساسي، بينزل للفورم. data-pick بيعد الضغطة لو الزائر وافق على القياس. */
export const Ask = ({ offer }: { offer: Pick<OfferPage, "cta" | "free"> }) => (
  <a className="btn" href="#ask" data-pick="">
    <span>
      {offer.cta}
      {offer.free ? (
        <>
          {" "}
          <em>{offer.free}</em>
        </>
      ) : null}
    </span>
    <Arrow />
  </a>
);

export const WhatsappButton = ({ href }: { href: string }) => (
  <a className="btn wa" href={href} target="_blank" rel="noopener noreferrer">
    <span>{text.whatsapp}</span>
    <Whatsapp />
  </a>
);

export const Lead = ({ children }: { children: ReactNode }) =>
  children ? <p className="lead">{children}</p> : null;

export const Foot = () => (
  <footer>
    <div className="in">
      <Logo />
      <div>
        <b>{company.slogan}</b>
        <br />
        {company.name}
      </div>
      <div>
        {company.address}
        <br />
        <a href={company.phoneUrl}>
          <bdi>{company.phone}</bdi>
        </a>
      </div>
      <nav aria-label={text.form.privacy}>
        <a href="/privacy">{text.form.privacy}</a>
        <a href="/terms">{text.form.terms}</a>
      </nav>
    </div>
  </footer>
);
