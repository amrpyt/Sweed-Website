/**
 * T14-5 N8: آراء العملاء.
 *
 * فاضي دلوقتي، فالكلام المؤقت من القسم 10 بيظهر مكانه. وأول ما ينزل
 * رأي هنا، المؤقت بيختفي لوحده من كل الأماكن اللي بتعرض آراء.
 *
 * كل رأي لازم يكون عليه موافقة صاحبه بتاريخها، وما يتكتبش رأي من
 * عندنا. البرومت: "ماتخترعش رأي عميل ولا نتيجة ولا رقم".
 * وبعدين الآراء هتنزل من استبيان الرضا في نظام سويد.
 */

export type Review = {
  readonly id: string;
  readonly text: string;
  readonly name: string;
  /** نشاط العميل، زي "مطعم" أو "معرض عربيات". */
  readonly activity: string;
  /** تاريخ موافقة صاحب الرأي على النشر، بصيغة YYYY-MM-DD. */
  readonly approvedOn: string;
};

export const reviews: readonly Review[] = [];

export function hasReviews() {
  return reviews.length > 0;
}
