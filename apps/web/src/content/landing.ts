/**
 * T14-5 القسم 11: صفحات الهبوط. قالب واحد وملف بيانات واحد.
 * كل صفحة /go/* دايما noindex، وما بتدخلش خريطة الموقع.
 */

import { getFaqByGroup } from "./faq";

export type LandingPage = {
  readonly slug: string;
  /** مقفولة لحد ما تتطلب. القسم 11. */
  readonly published: boolean;
  readonly title: string;
  readonly lead: string;
  readonly action: string;
  /** الخدمة المختارة في الفورم من أول. */
  /** الباقة أو الخدمة المختارة في الفورم من أول، بالكود. */
  readonly preselect?: { readonly kind: "package" | "service"; readonly id: string };
  readonly problem: { readonly title: string; readonly points: readonly string[] };
  readonly outcome: { readonly title: string; readonly points: readonly string[] };
  readonly steps: { readonly title: string; readonly items: readonly string[] };
  readonly why: string;
};

const sessionFaq = getFaqByGroup("session");

/** أول 4 من مجموعة الجلسة، زي ما القسم 11 بيقول. */
export const landingFaq = sessionFaq.slice(0, 4);

export const landingAction = "احجز جلسة التشخيص";

export const landingPages: readonly LandingPage[] = [
  {
    slug: "diagnosis",
    published: true,
    title: "شغلك كويس، بس في حاجة واقفة؟",
    lead: "ساعة واحدة مع سويد وتعرف هي إيه، وتبدأ بإيه الأول.",
    action: landingAction,
    problem: {
      title: "لو حاجة من دول حاصلة معاك",
      points: [
        "بتصرف على الإعلانات والتليفون ساكت",
        "شكلك أقل من شغلك",
        "كل حاجة بتعدي عليك إنت",
      ],
    },
    outcome: {
      title: "هتطلع بإيه",
      points: [
        "وضعك النهارده",
        "أهم 3 حاجات معطلاك",
        "تبدأ بإيه الأول",
        "ملخص مكتوب في نفس اليوم",
      ],
    },
    steps: {
      title: "تلات خطوات",
      items: ["سيب رقمك", "نكلمك ونتفق على ميعاد", "نقعد ساعة وتستلم الملخص"],
    },
    why: "شغالين من 2011، وشخص واحد مسؤول عنك، ومش هنبيعلك حاجة مش محتاجها.",
  },
  {
    slug: "packages",
    published: false,
    title: "لسه بتبدأ، ومش عارف تصرف على إيه الأول؟",
    lead: "3 باقات، ونقولك الأصغر اللي يكفيك",
    action: landingAction,
    /* باقة الأساس PK1 */
    preselect: { kind: "package", id: "PK1" },
    problem: {
      title: "لو حاجة من دول حاصلة معاك",
      points: [
        "بتصرف على الإعلانات والتليفون ساكت",
        "شكلك أقل من شغلك",
        "كل حاجة بتعدي عليك إنت",
      ],
    },
    outcome: {
      title: "هتطلع بإيه",
      points: [
        "وضعك النهارده",
        "أهم 3 حاجات معطلاك",
        "تبدأ بإيه الأول",
        "ملخص مكتوب في نفس اليوم",
      ],
    },
    steps: {
      title: "تلات خطوات",
      items: ["سيب رقمك", "نكلمك ونتفق على ميعاد", "نقعد ساعة وتستلم الملخص"],
    },
    why: "شغالين من 2011، وشخص واحد مسؤول عنك، ومش هنبيعلك حاجة مش محتاجها.",
  },
  {
    slug: "marketing",
    published: false,
    title: "صفحتك شغالة ومحدش بيسأل؟",
    lead: "نمسكهالك كل شهر، وآخر الشهر تعرف كل جنيه جاب إيه",
    action: landingAction,
    /* باقة التسويق الشهري المستوى التاني PM2 */
    preselect: { kind: "package", id: "PM2" },
    problem: {
      title: "لو حاجة من دول حاصلة معاك",
      points: [
        "بتصرف على الإعلانات والتليفون ساكت",
        "شكلك أقل من شغلك",
        "كل حاجة بتعدي عليك إنت",
      ],
    },
    outcome: {
      title: "هتطلع بإيه",
      points: [
        "وضعك النهارده",
        "أهم 3 حاجات معطلاك",
        "تبدأ بإيه الأول",
        "ملخص مكتوب في نفس اليوم",
      ],
    },
    steps: {
      title: "تلات خطوات",
      items: ["سيب رقمك", "نكلمك ونتفق على ميعاد", "نقعد ساعة وتستلم الملخص"],
    },
    why: "شغالين من 2011، وشخص واحد مسؤول عنك، ومش هنبيعلك حاجة مش محتاجها.",
  },
  {
    slug: "advertising",
    published: false,
    title: "عندك افتتاح ومحتاج لوحة تتشاف؟",
    lead: "نعاين ونوريك البروفة قبل ما ننفذ، ومن 3 لحد 14 يوم",
    action: landingAction,
    /* خدمة الدعاية واللوحات والمطبوعات SV12 */
    preselect: { kind: "service", id: "SV12" },
    problem: {
      title: "لو حاجة من دول حاصلة معاك",
      points: [
        "بتصرف على الإعلانات والتليفون ساكت",
        "شكلك أقل من شغلك",
        "كل حاجة بتعدي عليك إنت",
      ],
    },
    outcome: {
      title: "هتطلع بإيه",
      points: [
        "وضعك النهارده",
        "أهم 3 حاجات معطلاك",
        "تبدأ بإيه الأول",
        "ملخص مكتوب في نفس اليوم",
      ],
    },
    steps: {
      title: "تلات خطوات",
      items: ["سيب رقمك", "نكلمك ونتفق على ميعاد", "نقعد ساعة وتستلم الملخص"],
    },
    why: "شغالين من 2011، وشخص واحد مسؤول عنك، ومش هنبيعلك حاجة مش محتاجها.",
  },
];

export function getLandingPage(slug: string) {
  return landingPages.find((page) => page.slug === slug);
}

export const publishedLandingPages = landingPages.filter((page) => page.published);
