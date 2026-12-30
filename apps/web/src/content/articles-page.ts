/** T14-5 القسم 8.8: كلام صفحة المقالات، مكتوب بالحرف. */

export const articlesHero = {
  title: "اقرا قبل ما تصرف",
  lead: "كلام من السوق يوفر عليك تجربة غالية",
} as const;

export const articlesList = {
  /** العنوان مخفي، لأن H1 فوقه بيقول نفس الحاجة. */
  title: "أحدث المقالات",
  /** البرومت: "لحد 12 مقال في الصفحة". */
  maxOnPage: 12,
  readSuffix: "قراية",
} as const;

export const articlesForm = {
  title: "في حاجة قريتها وحاصلة عندك؟",
  lead: "احكيلنا عنها",
} as const;

/** آخر كل مقال: خدمة واحدة ليها علاقة. */
export const articleRelatedService: Readonly<Record<string, string>> = {
  "project-needs-direction": "SV01",
  "ads-without-return": "ADS",
  "five-brand-decisions": "SV03",
  "how-to-choose-marketing-package": "SV08",
  "why-ai-demo-helps-sales": "SV14",
  "marketing-metrics-that-matter": "SV08",
};

export const articleEnd = {
  serviceTitle: "خدمة ليها علاقة",
  serviceAction: "اطلب الخدمة",
  formTitle: "الكلام ده حاصل عندك؟",
  formLead: "احكيلنا، وإحنا نكلمك",
} as const;
