/**
 * §10: الكلام المؤقت. الأقسام دي بتفضل ظاهرة ومنظمة، وجواها كلام واضح إنه
 * مؤقت لحد ما محمد سويد يبعت البيانات الرسمية. كل عنصر مؤقت في الصفحة عليه
 * data-placeholder باسمه هنا، و"bun run placeholders" بيطبع القايمة كلها.
 *
 * ممنوع: نجوم، أو علامات تنصيص حوالين الكلام المؤقت، أو كلمة موثق، أو أي
 * اسم شخص أو شركة من عندنا.
 */

export type PlaceholderId =
  | "client-logo"
  | "partner-logo"
  | "partner-field"
  | "testimonial-quote"
  | "testimonial-name"
  | "testimonial-activity"
  | "sweed-number"
  | "sweed-number-projects"
  | "sweed-number-clients"
  | "sweed-number-cities"
  | "project-problem"
  | "project-result"
  | "project-name"
  | "project-media"
  | "team-photo"
  | "email";

export const placeholders: Readonly<Record<PlaceholderId, string>> = {
  "client-logo": "شعار العميل",
  "partner-logo": "شعار الشريك",
  "partner-field": "تخصص الشريك",
  "testimonial-quote": "نص رأي العميل هنا",
  "testimonial-name": "اسم العميل",
  "testimonial-activity": "النشاط",
  "sweed-number": "00",
  "sweed-number-projects": "مشروع",
  "sweed-number-clients": "عميل",
  "sweed-number-cities": "مدينة",
  "project-problem": "مشكلة العميل هتتكتب هنا",
  "project-result": "النتيجة هتتكتب هنا بعد موافقة العميل",
  "project-name": "اسم المشروع",
  "project-media": "MediaBlock",
  "team-photo": "دايرة لون فيها حرفين",
  email: "info@sweed.com",
};

/** عدد العناصر المؤقتة المتوقعة في كل مكان، من جدول القسم 10. */
export const placeholderCounts = {
  clientLogos: 8,
  partnerLogosServices: 6,
  partnerLogosAbout: 4,
  testimonials: 3,
  sweedNumbers: 3,
  teamPhotos: 4,
} as const;

export function getPlaceholder(id: PlaceholderId): string {
  return placeholders[id];
}
