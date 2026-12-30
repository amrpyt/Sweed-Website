import { z } from "zod";
import { OTHER_MAX_LENGTH, OTHER_OPTION, qualificationQuestions } from "@/content/qualification";

/**
 * قواعد التحقق للفورم الموحد. الملف ده بيستخدمه المتصفح والسيرفر سوا،
 * عشان نفس القاعدة تتطبق في المكانين.
 */

/** نص الموافقة بالحرف. أي تعديل عليه لازم يرفع رقم النسخة. */
export const CONSENT_TEXT =
  "موافق سويد تبعتلي متابعة ومعلومات تخص مشروعي على واتساب، وأقدر أوقفها في أي وقت.";
export const CONSENT_TEXT_VERSION = "2026-12-30";

const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
const easternDigits = "۰۱۲۳۴۵۶۷۸۹";

/** بيشيل المسافات والشرط والأقواس، وبيحول الأرقام العربي لإنجليزي. */
export function normalisePhoneInput(value: string): string {
  return value
    .replace(/[٠-٩]/g, (digit) => String(arabicDigits.indexOf(digit)))
    .replace(/[۰-۹]/g, (digit) => String(easternDigits.indexOf(digit)))
    .replace(/[\s\-()]/g, "");
}

export const phonePattern = /^(01[0125]\d{8}|(\+|00)\d{10,15})$/;

/** الرقم المصري بيتحفظ بصيغة +20. */
export function toStoredPhone(value: string): string {
  const cleaned = normalisePhoneInput(value);

  if (/^01[0125]\d{8}$/.test(cleaned)) return `+20${cleaned.slice(1)}`;
  if (cleaned.startsWith("00")) return `+${cleaned.slice(2)}`;
  return cleaned;
}

const phoneField = z
  .string()
  .transform(normalisePhoneInput)
  .refine((value) => phonePattern.test(value), { message: "اكتب رقم موبايل صحيح" });

const answerKeys = qualificationQuestions.map((item) => item.key);

export const leadFormSchema = z.object({
  name: z.string().trim().min(2, "اكتب اسمك").max(80, "اكتب اسمك"),
  phone: phoneField,
  activity: z.string().trim().min(2, "اكتب نشاطك").max(120, "اكتب نشاطك"),
  city: z.string().trim().min(2, "اكتب المدينة").max(60, "اكتب المدينة"),
  service: z.string().trim().max(60).optional(),
  note: z.string().trim().max(600, "الكلام أطول من 600 حرف").optional(),
  consent: z.boolean().optional(),
  /** خانة مخفية للبوتات. لو اتملت بيرجع رد نجاح عادي وما يتحفظش حاجة. */
  website: z.string().max(200).optional(),
  page: z.string().max(200).optional(),
  source: z.string().max(80).optional(),
  referrer: z.string().max(300).optional(),
  qr: z.string().max(60).optional(),
  utm: z
    .object({
      source: z.string().max(100).optional(),
      medium: z.string().max(100).optional(),
      campaign: z.string().max(100).optional(),
      content: z.string().max(100).optional(),
      term: z.string().max(100).optional(),
    })
    .optional(),
  /** خانات زيادة في صفحة جلسة التشخيص والشركات الكبيرة، كلها اختياري. */
  extras: z.record(z.string().max(40), z.string().max(200)).optional(),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;

export const leadAnswersSchema = z.object({
  requestId: z.string().regex(/^SW-\d{6}-[A-Z0-9]{4}$/u),
  token: z.string().min(16).max(200),
  // كل إجابة اختياري: الزائر ممكن يرد على سؤال ويسيب الباقي، أو يدوس تخطي.
  answers: z.partialRecord(
    z.enum(answerKeys as [(typeof answerKeys)[number], ...(typeof answerKeys)[number][]]),
    z.string().max(OTHER_OPTION.length + OTHER_MAX_LENGTH + 4),
  ),
});

export type LeadAnswersValues = z.infer<typeof leadAnswersSchema>;

/** رسايل الحالات الأربعة، بالحرف. */
export const leadFormMessages = {
  sending: "بنبعت طلبك",
  success:
    "تم استلام طلبك، هنكلمك خلال 5 دقايق وأقصى حاجة 15 في مواعيد الشغل، من السبت للخميس من 10 الصبح لحد 7 بالليل",
  failure: "الطلب ما وصلش، جرب تاني بعد شوية أو كلمنا واتساب",
  repeated: "طلبك وصلنا قبل كده، وهنكلمك قريب",
} as const;

export const leadFormDefaults = {
  title: "احجز جلسة التشخيص",
  lead: "احكيلنا إيه اللي تاعبك في شغلك. سيب اسمك ورقمك، وهنكلمك خلال 5 دقايق، وأقصى حاجة 15 في مواعيد الشغل",
  submitLabel: "ابعت الطلب",
  privacyNote: "بياناتك أمانة، بنستخدمها عشان نرد على طلبك بس.",
  servicePlaceholder: "مش متأكد، محتاج حد يرشحلي",
} as const;
