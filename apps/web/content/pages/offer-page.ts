import { editable } from "../editable";

/** الكلام الثابت في كل صفحات الهبوط. كلام كل عرض لوحده في content/new-offer-pages.ts. */
export const offerPage = editable("pages/offer-page", {
  whatsapp: "كلمنا على واتساب",
  whatsappShort: "واتساب",
  pounds: "جنيه",
  pains: {
    before: "اللي هتعلم عليه هيوصلنا مع طلبك.",
    picked: "علمت على",
    of: "من",
    after: "وده أول حاجة هنبدأ بيها معاك.",
  },
  samples: {
    swipe: "اسحب وشوف الباقي",
    zoom: "كبر الصورة",
    close: "إغلاق الصورة",
    example: "مثال من",
    use: "هتعمل بيها إيه",
  },
  stages: { yours: "منك", result: "في إيدك" },
  numbers: [
    { title: "17", text: "سنة خبرة" },
    { title: "2011", text: "بداية سويد" },
    { title: "10", text: "سنين أقل خبرة في الفريق" },
  ],
  timer: {
    label: "فاضل على العرض",
    units: [
      { text: "يوم" },
      { text: "ساعة" },
      { text: "دقيقة" },
      { text: "ثانية" },
    ],
  },
  form: {
    name: { label: "اسمك", wrong: "اكتب اسمك" },
    phone: { label: "رقم الواتساب", wrong: "الرقم ناقص أو فيه غلطة" },
    sending: "بيتبعت",
    consent: "بالضغط على زرار الإرسال إنت موافق نكلمك بخصوص العرض",
    privacy: "سياسة الخصوصية",
    terms: "الشروط",
    or: "أو كلمنا على واتساب",
    retry: "كمل على واتساب",
  },
  done: {
    title: "وصلنا طلبك يا",
    text: "هنكلمك على واتساب على الرقم اللي كتبته. ولو مستعجل ابعتلنا إنت دلوقتي.",
    number: "رقم الطلب",
  },
  over: {
    title: "عرض",
    highlight: "خلص ميعاده",
    text: "بس لسه نقدر نساعدك. كلمنا، ونقولك إيه المتاح ليك دلوقتي.",
  },
});
export type OfferPageText = typeof offerPage;
