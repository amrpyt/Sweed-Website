import { sweedBrand } from "@sweed/brand";

/**
 * بيانات شركة سويد، مكتوبة مرة واحدة. أي صفحة محتاجة اسم أو رقم أو ميعاد
 * بتقرا من هنا، وممنوع تتكتب نص في أي ملف تاني.
 */

export type SocialLink = {
  readonly label: string;
  readonly href: string;
};

const sessionOfferEnd = process.env.SESSION_OFFER_END?.trim() ?? "";

export const company = {
  name: sweedBrand.nameAr,
  slogan: sweedBrand.slogan,
  about: sweedBrand.about,
  founder: "محمد سويد، استشاري تسويق دولي وتطوير أعمال",
  since: sweedBrand.since,
  phone: "01068274662",
  whatsapp: "01068274662",
  /** مؤقت لحد ما الإيميل الرسمي النهائي يوصل. القسم 12. */
  email: "info@sweed.com",
  address: "مدينة السادات، المنطقة التالتة، قدام مول بيراميدز",
  hours: "من السبت للخميس، من 10 الصبح لحد 7 بالليل",
  serviceAreas:
    "السادات وأكتوبر وزايد والقاهرة الجديدة والعاصمة والشروق والرحاب، وأونلاين مع أي مكان في مصر ودول الخليج",
  responseTime: "خلال 5 دقايق، وأقصى حاجة 15 دقيقة في مواعيد الشغل",
  /** لينكات السوشيال تظهر بس لما يبقى ليها رابط حقيقي هنا. القسم 12. */
  socialLinks: [] as readonly SocialLink[],
} as const;

/** رقم الواتساب بصيغة دولية للروابط. */
export const whatsappNumber = "201068274662";

export function getWhatsappUrl(message?: string) {
  const base = `https://wa.me/${whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * عرض الجلسة المجانية: مكتوب مرة واحدة، ومعاه تاريخ نهاية من متغير البيئة
 * SESSION_OFFER_END. بعد التاريخ بيختفي لوحده من كل الصفحات.
 */
export const sessionOffer = {
  text: "الجلسة مجانية أول 90 يوم",
  endsAt: sessionOfferEnd,
} as const;

export function isSessionOfferActive(now: Date = new Date(), endsAt: string = sessionOffer.endsAt) {
  if (!endsAt) return true;

  const end = new Date(`${endsAt}T23:59:59+02:00`);
  if (Number.isNaN(end.getTime())) return true;

  return now.getTime() <= end.getTime();
}

export function getSessionOfferText(now: Date = new Date()) {
  return isSessionOfferActive(now) ? sessionOffer.text : "";
}
