import { MediaBlock } from "@/components/ui/media-block";
import Link from "next/link";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { homepageContent } from "@/content/homepage";
import styles from "./home-services-section.module.css";
import { ArrowLeft } from "lucide-react";
import { Icon } from "@/components/ui/icon";

export function HomeServicesScrollSection() {
  return (
    <section aria-labelledby="home-services-title" className={styles.section} id="services">
      <div className={styles.container}>
        <div className={styles.intro}>
          <div className={styles.introInner}>
            <span className={styles.sectionLabel}>خدمات SWEED</span>
            <h2 id="home-services-title">خدماتنا... كلها بتشتغل في اتجاه واحد: نمو مشروعك</h2>
            <span className={styles.scope}>استشارات · هوية · تسويق · تطوير · إعلان · ميديا</span>
          </div>
        </div>

        <div className={styles.servicesContent}>
          <ol className={styles.serviceList} data-testid="home-services-list">
            {homepageContent.services.map((service, index) => (
              <li key={service.title}>
                <Link
                  className={styles.serviceItem}
                  data-service-index={index + 1}
                  data-testid="home-service-panel"
                  href={service.href ?? "/services"}
                >
                  <span className={styles.index} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* T14-5 B13 والقسم 9: كانت صورة ستوك واحدة بتتكرر على كل
                      خدمة. صور التنفيذ الحقيقية في قايمة القسم 12. */}
                  <span className={styles.media}>
                    <MediaBlock placeholder="service-media" ratio="project" />
                  </span>

                  <span className={styles.content}>
                    <span className={styles.titleLine}>
                      <span className={styles.icon} aria-hidden="true">
                        <i className={`fas ${service.icon}`} />
                      </span>
                      <strong>{service.title}</strong>
                    </span>
                    <span className={styles.summary}>{service.summary}</span>
                  </span>

                  <span className={styles.actionLabel}>
                    اعرف التفاصيل
                    <Icon icon={ArrowLeft} />
                  </span>
                </Link>
              </li>
            ))}
          </ol>

          <div className={styles.servicesFooter}>
            <Link
              className={getBrandActionButtonClassName({ className: styles.allServicesLink })}
              href="/services"
            >
              <BrandActionButtonContent>شوف كل الخدمات</BrandActionButtonContent>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
