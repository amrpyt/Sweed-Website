/**
 * T14-5 القسم 8.5: كلام صفحة أعمالنا، مكتوب بالحرف. المشاريع نفسها في
 * content/projects.ts، والفلاتر بتتبني منها فمفيش قايمة متكررة.
 */

export const portfolioHero = {
  title: "مش هنقولك بنعرف نعمل إيه، شوف بنفسك",
  lead: "اختار مجالك، وشوف عملنا إيه لحد زيك",
} as const;

export const portfolioFilters = {
  sectorLabel: "المجال",
  serviceLabel: "الخدمة",
  all: "الكل",
  empty: "مفيش مشروع بالاختيار ده. جرب تشيل فلتر منهم.",
} as const;

export const portfolioCard = {
  action: "شوف المشروع",
} as const;

export const portfolioForm = {
  title: "شفت حاجة شبه مشروعك؟",
  lead: "قولنا عليها، ونبدأ من عندك إنت",
} as const;

/** صفحة كل مشروع: عناوين التلات كروت. */
export const projectPageSections = {
  problem: "المشكلة",
  work: "عملنا إيه",
  result: "النتيجة",
  mediaTitle: "صور من الشغل",
  formTitle: "عندك مشروع شبهه؟",
  formLead: "قولنا عليه، وإحنا نكلمك",
  back: "كل الشغل",
} as const;
