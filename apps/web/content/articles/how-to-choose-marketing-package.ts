import { editable } from "../editable";
import type { Article } from "./types";

export const howToChooseMarketingPackage: Article = editable(
  "articles/how-to-choose-marketing-package",
  {
    slug: "how-to-choose-marketing-package",
    title: ["إزاي تختار", "باقة التسويق الصح؟"],
    text: "اختار على حسب مشروعك وميزانيتك، مش على حسب العرض الأرخص.",
    date: "2026-05-04",
    minutes: 4,
    readTime: "1 دقايق",
    topics: ["mkt", "consult"],
    problem: { text: "محتار بين باقات كتير", icon: "briefcase" },
    goals: ["يظبط شغله", "يزود أرباحه"],
    images: { cover: "home-20", card: "home-05", next: "home-14" },
    conclusion: "اختار على حسب مشروعك وميزانيتك، مش على حسب العرض الأرخص.",
    service: {
      icon: "megaphone",
      title: "التسويق الشهري",
      text: "نراجع حملاتك وصفحاتك، ونديرها معاك بأرقام واضحة كل شهر.",
      href: "/services/digital-marketing",
    },
    similar: ["project-needs-direction", "ads-without-return"],
    interest: ["five-brand-decisions", "marketing-metrics-that-matter"],
    full: null,
    sections: [
      {
        id: "stage",
        title: "ابدأ من وضعك دلوقتي",
        summary:
          "المشروع الجديد محتاج وضوح ورسالة. والمشروع الشغال محتاج قياس وتحسين.",
        details: [],
        image: "home-14",
      },
      {
        id: "budget",
        title: "اربط الميزانية بهدف",
        summary:
          "ميزانية من غير هدف بتبقى تجربة بالحظ. حدد عايز طلبات ولا مبيعات ولا الناس تعرفك.",
        details: [],
      },
    ],
  },
);
