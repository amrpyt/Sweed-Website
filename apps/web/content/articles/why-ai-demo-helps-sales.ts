import type { Article } from "./types";

export const whyAiDemoHelpsSales: Article = {
  slug: "why-ai-demo-helps-sales",
  title: ["ليه العميل بيقرر", "أسرع لما يجرب؟"],
  text: "تجربة صغيرة قدامه أحسن من وصف طويل يحاول يتخيله.",
  date: "4 مايو 2026",
  minutes: 3,
  readTime: "1 دقايق",
  topics: ["code"],
  problem: { text: "العميل بيتردد ومش بيقرر", icon: "consultant" },
  goals: [],
  images: { cover: "home-21", card: "home-11", next: "home-15" },
  conclusion: "تجربة صغيرة قدامه أحسن من وصف طويل يحاول يتخيله.",
  service: {
    icon: "gear",
    title: "البرمجة",
    text: "نعملك تجربة صغيرة يشوفها عميلك قبل ما تبني السيستم كله.",
    href: "/services/software-development",
  },
  similar: ["ads-without-return", "five-brand-decisions"],
  interest: [
    "marketing-metrics-that-matter",
    "how-to-choose-marketing-package",
  ],
  full: null,
  sections: [
    {
      id: "clarity",
      title: "خليه يشوف بدل ما يتخيل",
      summary:
        "بدل ما تشرحله السيستم بيعمل إيه، خليه يشوفه شغال قدامه خطوة خطوة.",
      details: [],
      image: "home-15",
    },
  ],
};
