import { editable } from "../editable";
import type { Article } from "./types";

export const projectNeedsDirection: Article = editable(
  "articles/project-needs-direction",
  {
    slug: "project-needs-direction",
    title: ["ليه بتتعب كتير", "والنتيجة قليلة؟"],
    text: "إزاي تعرف إن المشكلة في الخطة مش في المجهود، وتبدأ تصلحها بإيه.",
    date: "2026-07-20",
    minutes: 6,
    readTime: "1 دقايق",
    topics: ["consult"],
    problem: { text: "شغال طول اليوم ومفيش نتيجة", icon: "clock" },
    goals: ["يظبط شغله", "يركز في هدفه", "شركته تمشي من غيره"],
    images: { cover: "home-18", card: "home-09", next: "home-12" },
    conclusion:
      "إزاي تعرف إن المشكلة في الخطة مش في المجهود، وتبدأ تصلحها بإيه.",
    service: {
      icon: "growth",
      title: "الاستشارات وتطوير الأعمال",
      text: "نقعد معاك ونرتب أولوياتك ونكتبلك خطة تمشي عليها.",
      href: "/services/consulting",
    },
    similar: ["how-to-choose-marketing-package", "five-brand-decisions"],
    interest: ["marketing-metrics-that-matter", "why-ai-demo-helps-sales"],
    full: null,
    sections: [
      {
        id: "effort-vs-direction",
        title: "المجهود مش دايما هو المشكلة",
        summary:
          "لو الفريق شغال طول الوقت والقرارات بتخبط في بعضها، فالمشكلة غالبا في الخطة والأولويات.",
        details: [],
        image: "home-12",
      },
      {
        id: "first-step",
        title: "ابدأ بهدف واحد ثابت",
        summary:
          "حدد الهدف، والرقم اللي هيقيسه، والقرار اللي لازم يتاخد دلوقتي قبل ما تزود الشغل.",
        details: [],
      },
    ],
  },
);
