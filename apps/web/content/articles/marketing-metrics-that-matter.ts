import { editable } from "../editable";
import type { Article } from "./types";

export const marketingMetricsThatMatter: Article = editable(
  "articles/marketing-metrics-that-matter",
  {
    slug: "marketing-metrics-that-matter",
    title: ["5 أرقام", "قبل ما تزود الميزانية"],
    text: "أرقام سهلة تعرف منها الحملة بتتحسن ولا فلوسك بتضيع.",
    date: "2026-06-18",
    minutes: 5,
    readTime: "1 دقايق",
    topics: ["mkt"],
    problem: { text: "عايز أزود الميزانية وخايف تضيع", icon: "pie" },
    goals: ["يزود أرباحه", "شركته تمشي من غيره"],
    images: { cover: "home-22", card: "home-08", next: "home-13" },
    conclusion: "أرقام سهلة تعرف منها الحملة بتتحسن ولا فلوسك بتضيع.",
    service: {
      icon: "megaphone",
      title: "التسويق الشهري",
      text: "نراجع حملاتك وصفحاتك، ونديرها معاك بأرقام واضحة كل شهر.",
      href: "/services/digital-marketing",
    },
    similar: ["ads-without-return", "why-ai-demo-helps-sales"],
    interest: ["project-needs-direction", "five-brand-decisions"],
    full: null,
    sections: [
      {
        id: "qualified-leads",
        title: "ابدأ بجودة الطلبات",
        summary:
          "عدد الرسايل لوحده مش كفاية. شوف كام طلب مناسب وصل فعلا لفريق المبيعات.",
        details: [],
        image: "home-13",
      },
      {
        id: "conversion-rate",
        title: "كام واحد زارك واتحرك؟",
        summary:
          "اعرف نسبة الناس اللي عملت الخطوة المطلوبة قبل ما تضاعف اللي بتصرفه.",
        details: [],
      },
    ],
  },
);
