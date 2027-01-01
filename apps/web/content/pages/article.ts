import { editable } from "../editable";
import { bookLabel } from "../session";

/** الكلام الثابت حوالين أي مقال. كلام المقالات نفسها في content/articles. */
export const articlePage = editable("pages/article", {
  place: "مكانك في الموقع",
  home: "الرئيسية",
  all: "المقالات",
  author: "فريق سويد",
  inside: "جوه المقال",
  insidePage: "في الصفحة دي",
  ways: {
    label: "طريقة القراية",
    short: "المختصر",
    full: "المقال كامل",
  },
  unfinished: {
    label: "المقال الكامل لسه هيتكتب",
    text: "ده ملخصه لحد دلوقتي.",
  },
  more: "اقرا التفاصيل",
  less: "اقفل التفاصيل",
  conclusion: "الخلاصة",
  share: {
    title: "عجبك؟ ابعته لحد محتاجه",
    whatsapp: "ابعته على واتساب",
    linkedin: "شاركه على لينكدإن",
    copy: "انسخ اللينك",
    copied: "اللينك اتنسخ",
  },
  service: {
    label: "محتاج حد يعملها معاك؟",
    book: bookLabel,
    more: "اعرف الخدمة",
  },
  related: {
    label: "كمل قراية",
    title: "المقال الجاي",
    highlight: "مستنيك",
    read: "اقراه دلوقتي",
    similar: "مقالات مشابهة",
    interest: "مقالات تهمك",
    most: "أكثر المقالات قراءة",
    temporary: "ترتيب مؤقت",
    all: "كل المقالات",
  },
});
