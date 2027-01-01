import { company } from "@content/company";
import { newServices } from "@content/new-services";
import { shell } from "@content/shell";
import { ActionParts } from "../action-parts";
import { SkNorth, SkRose } from "../art";
import { SocialLinks } from "../social-links";

const text = shell.footer;

/** measured: القياس موصول، فيظهر لينك تغيير الاختيار. */
export function SiteFooter({ measured = false }: { measured?: boolean }) {
  return (
    <footer className="legacy-footer__footer sweed-common-footer">
      <div className="legacy-footer__inner">
        <div className="slg">
          <SkRose className="sk-rose slg-r" />
          <i aria-hidden="true" />
          <p>
            {`${text.promise} `}
            <b>{text.promiseStrong}</b>
          </p>
          <i aria-hidden="true" />
          <SkNorth uid="foot" className="sk-north slg-n" />
        </div>
        <div className="legacy-footer__topGrid">
          <div className="legacy-footer__brandBlock">
            <a href="/" className="legacy-footer__brandName">
              {text.brand}
            </a>
            <p>{text.about}</p>
            <a
              className="brand-action-button__actionButton brand-action-button__secondary brand-action-button__compact legacy-footer__whatsappAction"
              href={text.whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ActionParts>{text.whatsapp}</ActionParts>
            </a>
            <SocialLinks className="soc-foot" />
          </div>
          <div className="legacy-footer__linkGroups">
            {text.groups.map((group) => (
              <nav
                key={group.title}
                className="legacy-footer__linkGroup"
                aria-label={group.ariaLabel}
              >
                <p className="legacy-footer__groupTitle">{group.title}</p>
                {group.links.map((link) => (
                  <a key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
                {group.links.some(({ href }) => href.startsWith("/services/"))
                  ? newServices().map(({ route, name }) => (
                      <a key={route} href={route}>
                        {name}
                      </a>
                    ))
                  : null}
              </nav>
            ))}
            <address className="legacy-footer__contactGroup">
              <p className="legacy-footer__groupTitle">{text.contactTitle}</p>
              <a href="/contact">{text.contactPage}</a>
              <a href={company.phoneUrl} dir="ltr">
                {company.phoneDisplay}
              </a>
              {company.emailConfirmed ? (
                <a href={company.emailUrl}>{company.email}</a>
              ) : null}
              <span>{company.address}</span>
              <span>{company.hours}</span>
            </address>
          </div>
        </div>
        <div className="legacy-footer__legalRow">
          <p>{`© ${new Date().getFullYear()} ${text.rights}`}</p>
          <nav aria-label={text.legalLabel}>
            {text.legal.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            {measured ? (
              <a href="#measurement" data-consent="">
                {shell.consent.change}
              </a>
            ) : null}
          </nav>
        </div>
        <a
          href="/"
          className="legacy-footer__wordmark"
          aria-label={text.wordmarkLabel}
        >
          <span className="legacy-footer__wordmarkAccent">
            {text.brand.slice(0, 1)}
          </span>
          <span>{text.brand.slice(1)}</span>
        </a>
      </div>
    </footer>
  );
}
