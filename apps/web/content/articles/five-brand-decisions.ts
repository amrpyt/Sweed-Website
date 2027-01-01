import { editable } from "../editable";
import type { Article } from "./types";

export const fiveBrandDecisions: Article = editable(
  "articles/five-brand-decisions",
  {
    slug: "five-brand-decisions",
    title: ["5 قرارات", "قبل ما تعمل اللوجو"],
    text: "اللوجو آخر خطوة مش أولها. القرارات دي بتوفر عليك تغييره بعدين.",
    date: "2026-07-16",
    minutes: 7,
    readTime: "1 دقايق",
    topics: ["brand", "ident"],
    problem: { text: "عايز لوجو ومش عارف أبدأ منين", icon: "eye" },
    goals: [],
    images: { cover: "home-07", card: "home-06", next: "home-17" },
    conclusion:
      "اللوجو آخر خطوة مش أولها. القرارات دي بتوفر عليك تغييره بعدين.",
    service: {
      icon: "rocket",
      title: "تأسيس البراندات",
      text: "نثبت معاك القرارات دي كلها قبل أول تصميم.",
      href: "/services/branding",
    },
    similar: ["how-to-choose-marketing-package", "why-ai-demo-helps-sales"],
    interest: ["project-needs-direction", "ads-without-return"],
    full: null,
    sections: [
      {
        id: "audience",
        title: "مين العميل اللي بتكلمه؟",
        summary:
          "لما تعرف عميلك كويس، بتعرف تكلمه إزاي ومن أنهي مكان، قبل أي لون أو شكل.",
        details: [],
      },
      {
        id: "promise",
        title: "إيه الوعد اللي تقدر تلتزم بيه؟",
        summary:
          "وعد واضح تقدر تثبته أقوى من أي جملة كبيرة مش مربوطة بتجربة حقيقية.",
        details: [],
      },
      {
        id: "difference",
        title: "العميل يختارك ليه؟",
        summary: "اعرف إنت مختلف في إيه بجد، وبعدها عبر عنه بالألوان واللوجو.",
        details: [],
        image: "home-17",
      },
      {
        id: "voice",
        title: "هتتكلم بأنهي طريقة؟",
        summary: "طريقة كلام ثابتة بتخلي براندك شخص واحد في كل مكان.",
        details: [],
      },
      {
        id: "system",
        title: "الهوية هتظهر في إيه؟",
        summary:
          "جهزها على الأماكن اللي العميل بيشوفك فيها: الموقع والسوشيال والمطبوعات والمكان نفسه.",
        details: [],
      },
    ],
  },
);
