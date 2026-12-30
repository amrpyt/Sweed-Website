import Link from "next/link";
import { Motion } from "@/components/motion";
import {
  L10LogoStrip,
  L11ScrollSnapCarousel,
  L14TeamCards,
  L16ChecklistSplit,
  L1ColorBlockSplitHero,
  L20SplitSection,
  L5NumberedTimeline,
  L9SplitForm,
} from "@/components/sections";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import {
  aboutClients,
  aboutForm,
  aboutHero,
  aboutPromise,
  aboutStory,
  aboutTeam,
} from "@/content/about-page";
import { homeProcess } from "@/content/home-page";
import { getPlaceholder, placeholderCounts } from "@/content/placeholders";
import { team } from "@/content/team";
import { LeadForm } from "@/features/lead-form/lead-form";
import { LegacyFooter } from "@/features/legacy-site/legacy-footer";
import { LegacyHeader } from "@/features/legacy-site/legacy-header";
import styles from "./about-public-page.module.css";

/** T14-5 القسم 8.4: من نحن، 7 أقسام بدل 14. */

export function AboutPublicPage() {
  return (
    <>
      <LegacyHeader page="about" />
      <main id="main">
        {/* ——— 1 أول الصفحة، L1، M2 و M3 ——— */}
        <L1ColorBlockSplitHero
          actions={
            <Link
              className={getBrandActionButtonClassName({ variant: "primary" })}
              href="/diagnosis"
              prefetch={false}
            >
              <BrandActionButtonContent>احجز جلسة التشخيص</BrandActionButtonContent>
            </Link>
          }
          blockSurface={aboutHero.blockSurface}
          id="top"
          lead={aboutHero.lead}
          title={aboutHero.title}
        />

        {/* ——— 2 الحكاية، L20، M4 ——— */}
        <L20SplitSection
          aside={
            <ol className={styles.stations}>
              {aboutStory.stations.map((station, index) => (
                <Motion as="li" className={styles.station} code="M1" index={index} key={station.year}>
                  <span className={styles.stationYear}>{station.year}</span>
                  <span className={styles.stationLabel}>{station.label}</span>
                </Motion>
              ))}
            </ol>
          }
          id="story"
          title={aboutStory.title}
          tone="panel"
        >
          <p className={styles.storyBody}>{aboutStory.body}</p>
        </L20SplitSection>

        {/* ——— 3 بنشتغل إزاي، L5، M4 ——— */}
        <L5NumberedTimeline id="process" steps={homeProcess.steps} title={homeProcess.title} tone="light" />

        {/* ——— 4 اللي بنلتزم بيه، L16، M5 و M1 ——— */}
        <L16ChecklistSplit
          highlight={aboutPromise.highlight}
          id="promise"
          items={aboutPromise.points}
          title={aboutPromise.title}
          tone="panel"
        >
          <ul className={styles.numbers}>
            {/* القسم 10 بند 6: سنة البداية حقيقية، والتلاتة الباقيين مؤقتين */}
            <Motion as="li" className={styles.number} code="M1" index={0}>
              <span className={styles.numberValue}>2011</span>
              <span className={styles.numberLabel}>سنة البداية</span>
            </Motion>
            {(["sweed-number-projects", "sweed-number-clients", "sweed-number-cities"] as const).map(
              (id, index) => (
                <Motion as="li" className={styles.number} code="M1" index={index + 1} key={id}>
                  <span className={styles.numberValue} data-placeholder="sweed-number">
                    {getPlaceholder("sweed-number")}
                  </span>
                  <span className={styles.numberLabel} data-placeholder={id}>
                    {getPlaceholder(id)}
                  </span>
                </Motion>
              ),
            )}
          </ul>
        </L16ChecklistSplit>

        {/* ——— 5 الناس اللي هتشتغل معاك، L14، M1 ——— */}
        <L14TeamCards id="team" members={team} title={aboutTeam.title} tone="light" />

        {/* ——— 6 ناس اشتغلنا معاهم، L10 ثم L11، M8 على العملاء بس ——— */}
        <L10LogoStrip
          id="clients"
          items={Array.from({ length: placeholderCounts.clientLogos }, () => getPlaceholder("client-logo"))}
          label={aboutClients.title}
          tone="panel"
        />
        <section aria-labelledby="about-partners" className={styles.partners}>
          <h2 className={styles.partnersTitle} id="about-partners">
            {aboutClients.partnersTitle}
          </h2>
          <ul className={styles.partnerGrid}>
            {Array.from({ length: placeholderCounts.partnerLogosAbout }, (_unused, index) => (
              <Motion as="li" className={styles.partnerCard} code="M1" index={index} key={`partner-${index}`}>
                <span data-placeholder="partner-logo">{getPlaceholder("partner-logo")}</span>
                <span className={styles.partnerField} data-placeholder="partner-field">
                  {getPlaceholder("partner-field")}
                </span>
              </Motion>
            ))}
          </ul>
        </section>
        <L11ScrollSnapCarousel hideTitle title={aboutClients.title} tone="light">
          {Array.from({ length: placeholderCounts.testimonials }, (_unused, index) => (
            <div className={styles.testimonialCard} key={`testimonial-${index}`}>
              {/* القسم 10 بند 3: الرأي كلام مؤقت لحد موافقة صاحبه */}
              <blockquote data-placeholder="testimonial-quote">{getPlaceholder("testimonial-quote")}</blockquote>
              <footer>
                <span data-placeholder="testimonial-name">{getPlaceholder("testimonial-name")}</span>
                {". "}
                <span data-placeholder="testimonial-activity">{getPlaceholder("testimonial-activity")}</span>
              </footer>
            </div>
          ))}
        </L11ScrollSnapCarousel>

        {/* ——— 7 الفورم، L9، M12 و M13 ——— */}
        <L9SplitForm
          form={<LeadForm page="about" source="about-final" />}
          id="contact"
          lead={aboutForm.lead}
          title={aboutForm.title}
          tone="lilac"
        />
      </main>
      <LegacyFooter />
    </>
  );
}
