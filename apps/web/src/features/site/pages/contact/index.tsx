import { contact } from "@content/pages/contact";
import { ContactBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { BookingSection } from "./booking";
import { AfterSection } from "./after";
import { OfficeSection } from "./office";

export function ContactPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection c={contact.hero} />
      <BookingSection c={contact.booking} />
      <AfterSection c={contact.after} />
      <OfficeSection c={contact.office} />
      <ContactBehaviors />
    </main>
  );
}
