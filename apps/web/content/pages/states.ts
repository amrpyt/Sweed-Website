import { editable } from "../editable";
import { company } from "../company";

const book = { href: "/contact", label: "احجز جلستك المجانية" };
const home = { href: "/", label: "الرئيسية" };
const whatsapp = { href: company.whatsappUrl, label: "كلمنا على واتساب" };

/** صفحة الرابط الغلط. */
export const notFoundPage = editable("pages/states", {
  title: ["الصفحة دي", "مش هنا"],
  text: "ممكن الرابط اتغير. كمل من هنا.",
  links: [book, home, whatsapp],
} as const);

/** صفحة العطل. */
export const errorPage = {
  title: ["حصلت مشكلة", "عندنا"],
  text: "جرب تاني، ولو فضلت زي ما هي كلمنا على واتساب.",
  retry: "جرب تاني",
  links: [book, home, whatsapp],
} as const;
