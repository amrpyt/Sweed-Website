import { company } from "@content/company";
import { shell } from "@content/shell";
import { ActionParts } from "../action-parts";
import { pad2 } from "../format";
import { Pic } from "../pic";
import { SocialLinks } from "../social-links";

const text = shell.header;

export type NavPage = (typeof text.nav)[number]["page"];

function ProfileLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={company.profileUrl}
      className={`brand-action-button__actionButton brand-action-button__primary brand-action-button__nav${className}`}
      target="_blank"
      rel="noreferrer"
      aria-label={text.profileLabel}
    >
      <ActionParts>{text.profile}</ActionParts>
    </a>
  );
}

export function SiteHeader({ active }: { active?: NavPage }) {
  return (
    <>
      <div aria-hidden="true" className="legacy-header__headerSpacer" />
      <header
        className="legacy-header__header"
        data-testid="sweed-standard-header"
      >
        <nav aria-label={text.navLabel} className="legacy-header__nav">
          <a
            href="/"
            className="legacy-header__logo"
            aria-label={text.logoLabel}
          >
            <Pic
              image={{ file: "home-01", alt: text.brand }}
              width="300"
              height="80"
              loading="eager"
              style={{ color: "transparent" }}
            />
          </a>
          <button
            aria-hidden="true"
            aria-label={text.closeMenu}
            className="legacy-header__menuBackdrop"
            tabIndex={-1}
            type="button"
          />
          <div
            className="legacy-header__menuPanel"
            id="sweed-primary-navigation"
          >
            <span className="legacy-header__sheetHandle" aria-hidden="true" />
            <div className="legacy-header__mobileMenuIntro">
              <div>
                <strong>{text.welcome}</strong>
                <span>{text.welcomeHint}</span>
              </div>
              <span className="legacy-header__sheetStatus">{text.brand}</span>
            </div>
            <ul className="legacy-header__navList">
              {text.nav.map((item, i) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={item.page === active ? "page" : undefined}
                    className={
                      item.page === active
                        ? "legacy-header__activeLink"
                        : undefined
                    }
                  >
                    <span
                      className="legacy-header__navIndex"
                      aria-hidden="true"
                    >
                      {pad2(i + 1)}
                    </span>
                    <span className="legacy-header__navLabel">
                      {item.label}
                    </span>
                    <span
                      className="legacy-header__navArrow"
                      aria-hidden="true"
                    >
                      {"←"}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div
              className="legacy-header__contactBlock"
              aria-label={text.contactLabel}
            >
              <span className="legacy-header__contactTitle">
                {text.contactTitle}
              </span>
              <div className="legacy-header__contactActions">
                {text.contacts.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http") ? "noreferrer" : undefined
                    }
                    aria-label={item.ariaLabel}
                  >
                    <i className={item.icon} aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
              <SocialLinks className="soc-menu" />
            </div>
            <div className="legacy-header__mobileCta">
              <ProfileLink />
            </div>
          </div>
          <ProfileLink className=" legacy-header__desktopCta" />
          <button
            aria-controls="sweed-primary-navigation"
            aria-expanded="false"
            aria-label={text.openMenu}
            className="legacy-header__menuButton"
            type="button"
          >
            <span className="legacy-header__menuGlyphs" aria-hidden="true">
              <i className="fas fa-bars legacy-header__menuGlyph" />
              <i className="fas fa-xmark legacy-header__menuGlyph legacy-header__menuGlyphClose" />
            </span>
          </button>
        </nav>
      </header>
    </>
  );
}
