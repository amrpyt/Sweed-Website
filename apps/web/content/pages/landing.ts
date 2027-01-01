import { editable } from "../editable";
import { bookLabel } from "../session";

/**
 * صفحات الهبوط: صفحة لكل حملة على /go/اسمها. دايما مقفولة عن جوجل وبرة المنيو.
 * عشان تعمل حملة جديدة زود سطر في campaigns.
 */
export const campaigns = editable("pages/landing.campaigns", [
  {
    slug: "diagnosis",
    title: ["شغلك كويس،", "بس في حاجة واقفة؟"],
    text: "ساعة واحدة مع سويد وتعرف هي إيه، وتبدأ بإيه الأول.",
  },
  {
    slug: "packages",
    title: ["لسه بتبدأ،", "ومش عارف تصرف على إيه الأول؟"],
    text: "3 باقات، ونقولك الأصغر اللي يكفيك",
  },
  {
    slug: "marketing",
    title: ["صفحتك شغالة", "ومحدش بيسأل؟"],
    text: "نمسكهالك كل شهر، وآخر الشهر تعرف كل جنيه جاب إيه",
  },
  {
    slug: "advertising",
    title: ["عندك افتتاح ومحتاج", "لوحة تتشاف؟"],
    text: "نعاين ونوريك البروفة قبل ما ننفذ، ومن 3 لحد 14 يوم",
  },
]);

export type Campaign = (typeof campaigns)[number];

export const landing = editable("pages/landing.landing", {
  action: bookLabel,
  why: "شغالين من 2011، وشخص واحد مسؤول عنك، ومش هنبيعلك حاجة مش محتاجها.",
  problem: {
    label: "حاسس بده؟",
    title: "لو حاجة من دول",
    highlight: "حاصلة معاك",
    items: [
      { icon: "megaphone", text: "بتصرف على الإعلانات والتليفون ساكت" },
      { icon: "eye", text: "شكلك أقل من شغلك" },
      { icon: "key", text: "كل حاجة بتعدي عليك إنت" },
    ],
  },
  outcome: {
    label: "آخر الساعة",
    title: "هتطلع",
    highlight: "بإيه؟",
    items: [
      { icon: "compass", text: "وضعك النهارده" },
      { icon: "checklist", text: "أهم 3 حاجات معطلاك، وتبدأ بإيه الأول" },
      { icon: "plan", text: "ملخص مكتوب في نفس اليوم" },
    ],
  },
});
