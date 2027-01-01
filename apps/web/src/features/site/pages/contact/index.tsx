import { newServices } from "@content/new-services";
import { contact, type ContactContent } from "@content/pages/contact";
import { ContactBehaviors } from "./behaviors";
import { HeroSection } from "./hero";
import { BookingSection } from "./booking";
import { AfterSection } from "./after";
import { OfficeSection } from "./office";

/** الخدمات الجديدة بتتحط قبل آخر اختيار، اللي هو مش عارف محتاج تشخيص. */
function withNewServices(
  booking: ContactContent["booking"],
): ContactContent["booking"] {
  const added = newServices().map(({ slug, name, icon }) => ({
    label: name,
    icon,
    letter: name,
    slug,
  }));
  if (!added.length) return booking;
  return {
    ...booking,
    questions: booking.questions.map((question) =>
      question.key === "need"
        ? { ...question, options: question.options.toSpliced(-1, 0, ...added) }
        : question,
    ),
  };
}

export function ContactPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection c={contact.hero} />
      <BookingSection c={withNewServices(contact.booking)} />
      <AfterSection c={contact.after} />
      <OfficeSection c={contact.office} />
      <ContactBehaviors />
    </main>
  );
}
