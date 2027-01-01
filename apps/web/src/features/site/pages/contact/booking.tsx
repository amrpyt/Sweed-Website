import type { ContactContent } from "@content/pages/contact";
import { FreeTag } from "@/features/site/action-parts";
import { SkNorth } from "@/features/site/art";
import { Cue } from "@/features/site/cue";
import { isBookingLive } from "@/lib/booking-flag";
import { ContactArt as Street, ContactStars2, SkDove } from "./art";
import { BookingDesk } from "./booking-desk";

export function BookingSection({ c }: { c: ContactContent["booking"] }) {
  return (
    <section className="kf" id="booking">
      <ContactStars2 className="sk-stars " />
      <div className="container">
        <span className="eyebrow">{c.label}</span>
        <h2 className="sec-title" data-fit="">
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
          <FreeTag />
        </h2>
        <p className="sec-lead">{c.text}</p>
      </div>
      <div className="container">
        <Cue say="choose" of=".kq-g" />
        <BookingDesk
          c={c}
          live={isBookingLive()}
          dove={<SkDove uid="k15a" className="sk-dove kl-d" />}
          street={
            <div className="kt" aria-hidden="true">
              <Street />
              <SkNorth uid="k16" className="sk-north kt-n" />
              <div className="kt-d">
                <SkDove uid="k17a" className="sk-dove " />
              </div>
            </div>
          }
        />
      </div>
    </section>
  );
}
