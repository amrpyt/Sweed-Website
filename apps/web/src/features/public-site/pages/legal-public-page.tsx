import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { L2CompactPageHeader } from "@/components/sections";
import styles from "./legal-public-page.module.css";

/**
 * T14-5 القسم 8.13: الخصوصية والشروط. L2 وبعده نص بعرض 62 حرف، من غير
 * حركة. اتشال منه الكلام الداخلي واللي بيقول إن النص مش نهائي.
 */
export function LegalPublicPage({
  title,
  lead,
  paragraphs,
}: {
  title: string;
  lead: string;
  paragraphs: readonly string[];
}) {
  return (
    <>
      <SiteHeader page="home" />
      <main id="main">
        <L2CompactPageHeader id="top" lead={lead} title={title} tone="panel" />
        <section className={styles.body} data-sweed-tone="light" id="text">
          <div className={styles.column}>
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
