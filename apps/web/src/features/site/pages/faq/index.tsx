import { company } from "@content/company";
import { faq, faqPage } from "@content/faq";
import { ShellBehaviors } from "@/features/site/pages/paper/behaviors";
import { FaqSection } from "@/features/site/pages/service/faq";
import { PlainHero } from "@/features/site/pages/service/plain-hero";
import { PlainTop } from "@/features/site/pages/service/title";

export function FaqPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <PlainHero image={{ file: "service-diagnosis-01", alt: "" }}>
        <PlainTop
          {...faqPage}
          links={[
            { href: "/contact", label: faqPage.book },
            { href: company.whatsappUrl, label: faqPage.ask },
          ]}
        />
      </PlainHero>
      {Object.entries(faq).map(([id, group]) => (
        <FaqSection key={id} c={group} id={`faq-${id}`} />
      ))}
      <ShellBehaviors />
    </main>
  );
}
