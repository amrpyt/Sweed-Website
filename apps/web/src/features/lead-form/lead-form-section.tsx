import { getSessionOfferText } from "@/content/company";
import { LeadForm, type LeadFormProps } from "./lead-form";
import styles from "./lead-form-section.module.css";

/**
 * السيكشن اللي بيلف الفورم الموحد. أي صفحة محتاجة فورم بتركب ده في آخرها،
 * والنص والسياق بيتبعتوا من الصفحة.
 */
export function LeadFormSection({
  id = "lead-form",
  tone = "panel",
  ...formProps
}: LeadFormProps & { id?: string; tone?: "panel" | "surface" }) {
  return (
    <section className={tone === "panel" ? styles.sectionPanel : styles.section} id={id}>
      <div className={styles.inner}>
        <LeadForm {...formProps} note={formProps.note ?? getSessionOfferText()} />
      </div>
    </section>
  );
}
