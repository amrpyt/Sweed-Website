"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { homepageContent } from "@/content/homepage";
import styles from "./home-blit-scroll-section.module.css";
import { MediaBlock } from "@/components/ui/media-block";

function removeStatementLabel(statement: string) {
  return statement.replace(/^[^:]+:\s*/, "");
}

export function HomeBlitScrollSection() {
  const about = homepageContent.about;
  const [lead, ...storyParagraphs] = about.paragraphs;

  return (
    <section className={styles.section} id="about" aria-labelledby="home-about-title">
      <div className={styles.container}>
        <header className={styles.sectionHeader}>
          <Reveal className={styles.introBlock} once variant="soft">
            <p className={styles.sectionLabel}>من نحن</p>
            <h2 id="home-about-title">{about.title}</h2>
            <p className={styles.lead}>{lead}</p>
          </Reveal>
        </header>

        <div className={styles.storyGrid}>
          <div className={styles.mediaColumn} data-about-media>
            <div className={styles.mediaUnit}>
              {/* T14-5 B14: الفيديو 8.8 ميجا اتشال. فيديو سويد الحقيقي في
                  قايمة القسم 12، ولحد ما يوصل البلوك ده مكانه. */}
              <MediaBlock placeholder="project-media" ratio="wide" />

              <div className={styles.mediaMeta} aria-label="نطاق خبرة سويد">
                <span>
                  <strong>2011</strong>
                  <small>بداية الرحلة</small>
                </span>
                <span>
                  <strong>مصر والعالم العربي</strong>
                  <small>سوق نفهم تفاصيله</small>
                </span>
              </div>
            </div>
          </div>

          <div className={styles.copyColumn}>
            <div className={styles.story}>
              {storyParagraphs.map((paragraph, index) => (
                <Reveal delay={index * 70} key={paragraph} once variant="soft">
                  <p className={index === 1 ? styles.storyEmphasis : undefined}>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <ul className={styles.points} aria-label="مبادئ عمل سويد">
              {about.points.map((point, index) => (
                <Reveal as="li" delay={index * 70} key={point.title} once variant="soft">
                  <span className={styles.pointIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.pointIcon} aria-hidden="true">
                    <i className={`fas ${point.icon}`} />
                  </span>
                  <span className={styles.pointCopy}>
                    <strong>{point.title}</strong>
                    <small>{point.summary}</small>
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <Reveal className={styles.directionBand} once variant="soft">
          <div className={styles.directionStatement}>
            <span>رؤيتنا</span>
            <p>{removeStatementLabel(about.vision)}</p>
          </div>
          <div className={styles.directionStatement}>
            <span>رسالتنا</span>
            <p>{removeStatementLabel(about.mission)}</p>
          </div>
          <Link
            className={getBrandActionButtonClassName({ className: styles.aboutLink })}
            href={about.action.href}
          >
            <BrandActionButtonContent>{about.action.label}</BrandActionButtonContent>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
