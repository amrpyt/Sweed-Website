/** T14-5 القسم 8.9: كلام صفحة التواصل، مكتوب بالحرف. */

import { company } from "./company";

export const contactHero = {
  title: "كلمنا، وهنرد في دقايق",
  lead: "خلال 5 دقايق، وأقصى حاجة 15 في مواعيد الشغل.",
} as const;

export const contactCard = {
  title: "تلاقينا إزاي",
  whatsapp: "واتساب",
  phone: "تليفون",
  email: "الإيميل",
  address: "العنوان",
  hours: "المواعيد",
  mapAction: "افتح المكان على الخريطة",
  /* بحث خرايط جوجل بالعنوان، من غير تضمين خريطة. */
  mapHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`,
  quickWhatsapp: "كلمنا واتساب",
  quickCall: "اتصل بينا",
} as const;
