/*
 * موافقة صاحب المشروع أو الرأي أو الشعار على ظهور اسمه. من غير موافقة بتاريخ
 * العنصر بيظهر في لينك المراجعة بس، وبيختفي لوحده بعد فتح الموقع للجمهور.
 */
export type Approval = { date: string; scope: string } | null;

/** الموقع اتفتح للجمهور بكلمة صاحب المشروع. */
export const launched = () =>
  process.env.SITE_LAUNCHED?.trim().toLowerCase() === "true";

export const publicOnly = <T extends { approval: Approval }>(
  items: T[],
): T[] => (launched() ? items.filter((item) => item.approval) : items);
