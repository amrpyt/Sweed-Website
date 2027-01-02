import { editable } from "../editable";
import type { Parts } from "@/features/site/pages/service/types";

/** معرض الشغل: كل حاجة بننفذها، مقسومة على نوعها. */
export const gallery = editable("pages/gallery", {
  name: "معرض الشغل",
  title: ["كل حاجة عملناها", "أو نقدر نعملهالك"] as const,
  text: "لف براحتك، ولما حاجة تعجبك اطلب زيها.",
  book: "اطلب زيها",
  projects: "شوف أعمالنا",
  image: { file: "service-advertising-01", alt: "" },
  kinds: {
    label: "المعرض",
    title: "اختار",
    highlight: "النوع",
    text: "قولنا على اسم الحاجة والمقاس والكمية لو عارفهم.",
    cards: [
      {
        icon: "billboard",
        image: { file: "service-advertising-02", alt: "" },
        title: "لوحات وواجهات",
        items: [
          "لافتة محل أو واجهة",
          "لوحة طريق",
          "كلادينج تغليف واجهات",
          "فينيل طباعة بالتركيب",
          "لافتات داخلية وإرشادية",
          "أعلام داخلية",
          "أعلام مواقع خارجية",
          "شاشات LED",
        ],
      },
      {
        icon: "star",
        image: { file: "service-advertising-03", alt: "" },
        title: "حروف مضيئة",
        items: [
          "حروف أكريليك",
          "حروف استانلس",
          "حروف استانلس على أكريليك مسمط",
          "حروف استانلس على أكريليك نفخ",
          "حروف لطش مباشر",
          "حروف أكريليك بشادو إضاءة خلفي",
          "حروف استانلس بشادو إضاءة خلفي",
        ],
      },
      {
        icon: "book",
        image: { file: "service-advertising-04", alt: "" },
        title: "مطبوعات",
        items: [
          "بروشور",
          "كتالوج منتجات",
          "فلايرز",
          "مطوية",
          "بوسترات",
          "كروت وقرطاسية",
          "فايل رسمي",
          "ليتر هيد",
        ],
      },
      {
        icon: "flower",
        image: { file: "service-advertising-05", alt: "" },
        title: "هدايا",
        items: [
          "طباعة سبليميشن على الخامات",
          "حفر وتقطيع بالليزر",
          "هدايا دعائية ومنتجات ترويجية",
          "ميدالية هدية",
          "نوت بوك",
          "أجندة",
          "نتيجة",
        ],
      },
      {
        icon: "summit",
        image: { file: "service-advertising-06", alt: "" },
        title: "معارض",
        items: [
          "بنر معرض أو فعالية",
          "رول أب",
          "بوب أب",
          "مستلزمات المعارض ونقاط البيع",
        ],
      },
      {
        icon: "van",
        image: { file: "service-advertising-07", alt: "" },
        title: "عربيات",
        items: ["تغليف العربيات"],
      },
    ],
  } satisfies Parts,
});
