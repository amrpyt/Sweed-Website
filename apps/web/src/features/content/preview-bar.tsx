import { draftMode } from "next/headers";
import styles from "./preview-bar.module.css";

/** بيظهر للمحرر وهو بيعاين بس. */
export async function PreviewBar() {
  if (!(await draftMode()).isEnabled) return null;
  return (
    <aside className={styles.bar} aria-label="معاينة">
      <span>معاينة قبل النشر، الزوار مش شايفينها</span>
      <a href="/api/admin/preview?off=1">اقفل المعاينة</a>
    </aside>
  );
}
