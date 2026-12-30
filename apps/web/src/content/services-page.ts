/**
 * T14-5 القسم 8.2: كلام صفحة الخدمات، مكتوب بالحرف زي ما البرومت كاتبه.
 * البيانات نفسها بتيجي من الكتالوج، فالصفحة ما بتكررش أي خدمة.
 */

import { services } from "./catalog";

export const servicesHero = {
  title: "قولنا إيه اللي تاعبك، ونقولك تبدأ بإيه",
  /* الرقم بيتحسب من الكتالوج عشان ما يفرقش أبدا عن اللي الزائر شايفه. */
  lead: `${services.length} خدمة، ومش محتاج تعرف أساميهم. اكتب المشكلة بكلامك وإحنا نطلعلك اللي يناسبها.`,
  searchPlaceholder: "مثلا الطلبات بتضيع",
  searchLabel: "اكتب المشكلة بكلامك",
  quickFilters: [
    "محدش يعرفني",
    "الإعلانات بتخسر",
    "الشغل واقف عليا",
    "شكلي مش حلو",
    "الطلبات بتضيع",
  ],
  emptyResult: "مش لاقي اللي محتاجه؟ ابعتلنا وهنرشحلك.",
} as const;

export const servicesActions = {
  details: "التفاصيل",
  request: "اطلب الخدمة",
} as const;

export const servicesProcess = {
  title: "قبل ما نعمل أي حاجة، بنقعد معاك",
} as const;

export const servicesPartners = {
  title: "ناس بنكمل بيهم الشغل",
  count: 6,
} as const;

export const servicesForm = {
  title: "لسه محتار؟",
  lead: "ابعتلنا، وهنقولك بصراحة محتاج إيه ومش محتاج إيه",
} as const;
