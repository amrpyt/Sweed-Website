import { MapPin } from "lucide-react";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { L9SplitForm } from "@/components/sections";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { company, getWhatsappUrl } from "@/content/company";
import { contactCard, contactHero } from "@/content/contact-page";
import { LeadForm } from "@/features/lead-form/lead-form";
import styles from "./contact-public-page.module.css";

/** T14-5 القسم 8.9: تواصل معنا. شكل واحد، L9. */

type ContactRow = {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly href?: string;
  /** الأرقام والإيميل بيتلفوا بـ bdi عشان ما يتقلبوش في سطر عربي. */
  readonly ltr: boolean;
};

const rows: readonly ContactRow[] = [
  { id: "whatsapp", label: contactCard.whatsapp, value: company.whatsapp, href: getWhatsappUrl(), ltr: true },
  { id: "phone", label: contactCard.phone, value: company.phone, href: `tel:+2${company.phone}`, ltr: true },
  { id: "email", label: contactCard.email, value: company.email, href: `mailto:${company.email}`, ltr: true },
  { id: "address", label: contactCard.address, value: company.address, ltr: false },
  { id: "hours", label: contactCard.hours, value: company.hours, ltr: false },
];

export function ContactPublicPage() {
  return (
    <>
      <SiteHeader page="contact" />
      <main id="main">
        {/* على الموبايل زرارين فوق الفورم، بيختفوا من 48rem. */}
        <div className={styles.quick}>
          <a
            className={getBrandActionButtonClassName({ variant: "primary" })}
            href={getWhatsappUrl()}
            rel="noreferrer"
            target="_blank"
          >
            <BrandActionButtonContent>{contactCard.quickWhatsapp}</BrandActionButtonContent>
          </a>
          <a className={getBrandActionButtonClassName({ variant: "secondary" })} href={`tel:+2${company.phone}`}>
            <BrandActionButtonContent>{contactCard.quickCall}</BrandActionButtonContent>
          </a>
        </div>

        <L9SplitForm
          form={<LeadForm hideTitle page="contact" source="contact-main" />}
          headingLevel="h1"
          id="contact"
          lead={contactHero.lead}
          title={contactHero.title}
          tone="lilac"
        >
          <div className={styles.card}>
            <h2>{contactCard.title}</h2>
            <dl className={styles.rows}>
              {rows.map((row) => (
                <div key={row.id}>
                  <dt>{row.label}</dt>
                  <dd>
                    {row.href ? (
                      <a href={row.href} rel={row.id === "whatsapp" ? "noreferrer" : undefined}>
                        {row.ltr ? <bdi dir="ltr">{row.value}</bdi> : row.value}
                      </a>
                    ) : row.ltr ? (
                      <bdi dir="ltr">{row.value}</bdi>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              className={getBrandActionButtonClassName({ variant: "secondary" })}
              href={contactCard.mapHref}
              rel="noreferrer"
              target="_blank"
            >
              <BrandActionButtonContent icon={<MapPin aria-hidden="true" focusable="false" size={18} strokeWidth={1.7} />}>
                {contactCard.mapAction}
              </BrandActionButtonContent>
            </Link>
          </div>
        </L9SplitForm>
      </main>
      <SiteFooter />
    </>
  );
}
