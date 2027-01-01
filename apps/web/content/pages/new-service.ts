import { editable } from "../editable";
import { bookLabel } from "../session";
import { company } from "../company";

/** الكلام الثابت في صفحة أي خدمة اتضافت من اللوحة. نفس كلام صفحات الخدمات المعتمدة. */
export const newServiceText = editable("pages/new-service", {
  parent: "خدماتنا",
  book: bookLabel,
  seeAll: "شوف كل الخدمات",
  whatsapp: { href: company.whatsappUrl, label: "كلمنا على واتساب" },
  problems: "حاسس بده؟",
  all: { label: "كل الخدمات", title: "كل اللي جوه" },
  band: "رسالة من سويد",
  work: {
    label: "من شغلنا",
    title: "شوف",
    highlight: "شغلنا",
    more: "شوف أعمالنا",
  },
  steps: { label: "الخطوات", title: "إزاي", highlight: "بنشتغل؟" },
  faq: {
    label: "أسئلتك",
    title: "أسئلة بتتسأل",
    highlight: "قبل ما نبدأ",
  },
  end: {
    title: "ساعة واحدة وتعرف",
    highlight: "تبدأ منين",
    text: "اختار اليوم اللي يناسبك وسيب الباقي علينا.",
    small: "عايز تشوف الباقي؟",
    strong: "كل الخدمات",
  },
});
