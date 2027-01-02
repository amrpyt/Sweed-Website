import { editable } from "../editable";
import { company } from "../company";
import type { End, Parts } from "@/features/site/pages/service/types";

/** صفحة الشركات الكبيرة. */
export const enterprise = editable("pages/enterprise", {
  name: "الشركات الكبيرة",
  title: ["كبرت، والشغل", "بقى أصعب من الأول؟"] as const,
  text: "بنقعد معاك مع المؤسس، ونعملك عرض على قد حجم شغلك.",
  action: "اطلب جلسة مع المؤسس",
  more: "هتستلم إيه؟",
  image: { file: "service-consulting-01", alt: "" },
  problem: {
    title: "أكتر حاجات بنسمعها",
    points: [
      "كل فرع شغال بطريقة",
      "المبيعات معتمدة على شخصين",
      "شكل الشركة أقل من حجمها",
      "والأرقام بتوصلك متأخر",
    ],
  },
  all: {
    label: "هتستلم إيه؟",
    title: "كل حاجة",
    highlight: "على قد حجمك",
    cards: [
      {
        icon: "rocket",
        image: { file: "service-branding-02", alt: "" },
        title: "الباقة الشاملة",
        items: [
          "كل اللي في المتكاملة",
          "هوية بصرية كاملة",
          "سيناريو فيلم البراند",
          "كتالوج بيع مختصر",
          "تظبيط كل حساباتك أونلاين",
          "ملف خدماتك وباقاتك وأسعارك",
        ],
      },
      {
        icon: "growth",
        image: { file: "service-consulting-03", alt: "" },
        title: "تنظيم الشركة من جوه",
        items: [
          "ترتيب الخدمات والأسعار والتكلفة",
          "مين مسؤول عن إيه",
          "الموظفين واللايحة",
          "خطوات الشغل والبيع",
          "الموازنة وحركة الفلوس",
          "جدول شغل المدير التنفيذي",
        ],
      },
      {
        icon: "billboard",
        image: { file: "service-advertising-02", alt: "" },
        title: "الدعاية واللوحات والمطبوعات",
        items: [
          "لوحات المحلات والشوارع والداخلية وشاشات LED",
          "الحروف المضيئة والكلادينج",
          "المطبوعات والكتالوجات",
          "الهدايا الدعائية",
          "تغليف العربيات",
          "مستلزمات المعارض",
          "سنة مسؤولية على اللوحات",
        ],
      },
    ],
  } satisfies Parts,
  steps: {
    label: "الخطوات",
    title: "إزاي",
    highlight: "بنشتغل؟",
    items: [
      "جلسة مع المؤسس",
      "زيارة للمكان والفريق",
      "عرض مكتوب ومراحل",
      "شخص واحد مسؤول",
    ],
  },
  faq: { label: "الأسئلة", title: "بتسأل نفسك", highlight: "دلوقتي" },
  end: {
    image: { file: "service-consulting-12", alt: "" },
    title: "نقعد مع",
    highlight: "المؤسس؟",
    text: "قولنا شركتك وصلت لحد إيه، وإحنا نكلمك.",
    links: [
      { href: "/contact?source=enterprise", label: "اطلب جلسة مع المؤسس" },
      { href: company.whatsappUrl, label: "كلمنا على واتساب" },
    ],
    next: {
      href: "/offers",
      icon: "briefcase",
      small: "عايز تشوف الأول؟",
      strong: "الباقات والعروض",
    },
  } satisfies End,
});
