import { launched } from "./approval";

/*
 * كل جزء لسه بصور أو كلام مؤقت. في لينك المراجعة بيظهر وعليه علامة مؤقت.
 * قبل فتح الموقع للجمهور لازم launch يتكتب فيها قرار صاحب المشروع:
 * "show" يعني الحاجة الحقيقية اتحطت ويظهر عادي، و"hide" يعني يتخفى لحد ما توصل.
 * طول ما القرار فاضي البناء بيقف وقت الفتح ويقول اسم الجزء.
 */
type Part = {
  page: string;
  what: string;
  launch: "show" | "hide" | null;
  /** الجزء ده ما ينفعش يتخفى، لازم يخلص. */
  required?: true;
};

const parts = {
  servicesGallery: {
    page: "/services",
    what: "صور الشغل المتحركة في آخر الصفحة",
    launch: null,
  },
  serviceWork: {
    page: "صفحات الخدمات",
    what: "صور من شغلنا في كل خدمة",
    launch: null,
  },
  portfolioConsulting: {
    page: "/portfolio",
    what: "مشروعات الاستشارات",
    launch: null,
  },
  portfolioBranding: {
    page: "/portfolio",
    what: "مشروعات البراندات",
    launch: null,
  },
  portfolioMarketing: {
    page: "/portfolio",
    what: "نماذج التسويق",
    launch: null,
  },
  portfolioMedia: {
    page: "/portfolio",
    what: "صور المحتوى والفيديو",
    launch: null,
  },
  mostRead: {
    page: "/articles",
    what: "ترتيب الأكثر قراءة بالإيد، ولما الأرقام تكفي بيظهر لوحده من غير العلامة دي",
    launch: null,
  },
  shortArticles: {
    page: "/articles",
    what: "5 مقالات لسه مختصرة ومكتوب عليها كده",
    launch: null,
    required: true,
  },
  legalReview: {
    page: "/privacy و/terms",
    what: "مراجعة المحامي، ومعاها كلام تسجيل حركة التصفح",
    launch: null,
    required: true,
  },
} satisfies Record<string, Part>;

export type TemporaryPart = keyof typeof parts;
export const temporary: Record<TemporaryPart, Part> = parts;

/** الجزء مخفي عن الجمهور بقرار صاحب المشروع. */
export const isHidden = (part: TemporaryPart) =>
  launched() && temporary[part].launch === "hide";
