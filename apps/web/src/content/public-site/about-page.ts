import { contactAction } from "@/content/navigation";
import type { AboutPageSource } from "@/features/public-site/page-composers/types";

export const aboutPageSource: AboutPageSource = {
  seo: {
    title: "من نحن - SWEED",
    description: "تعرف على SWEED وفريقها ورؤيتها وكيف نبني حضورًا أوضح وتجارب تسويق أقوى.",
  },
  breadcrumb: "من نحن",
  hero: {
    eyebrow: "من نحن",
    title: "نبني حضورًا أوضح وقرارات أسرع للنمو",
    summary: "SWEED تجمع الخطة والمحتوى والتنفيذ التقني في نظام واحد يساعد الشركات تظهر بشكل أوضح وتتحرك بثقة أكبر.",
    stats: [
      { value: "+15", label: "سنة خبرة" },
      { value: "+478", label: "عميل راض" },
      { value: "+638", label: "مشروع منفذ" },
      { value: "98%", label: "معدل رضا العملاء" },
    ],
  },
  sections: [
    {
      id: "story",
      header: {
        title: "قصتنا",
        summary: "بدأنا من سؤال بسيط: كيف نجعل الشركة أوضح وأسهل في الفهم والشراء؟",
      },
      items: [
        { title: "رؤيتنا", summary: "أن يصبح حضور العميل الرقمي منظمًا وواضحًا ويقود إلى قرار أسرع." },
        { title: "رسالتنا", summary: "نحوّل الأفكار والخدمات إلى صفحات ورسائل وتجارب تساعد العميل يثق ويتواصل." },
        { title: "أسلوب عملنا", summary: "نحلل أولًا، ثم نبني النظام المناسب بدل زيادة التعقيد أو تكرار الجهد." },
      ],
    },
    {
      id: "team",
      tone: "alt",
      header: {
        title: "فريق متعدد التخصصات",
        summary: "تسويق، محتوى، تصميم، وتطوير في نفس المسار بدل شغل متفرق بين أطراف كثيرة.",
      },
      items: [
        { title: "الخطة", summary: "نحدد الرسالة الصحيحة والجمهور والأولوية قبل التنفيذ." },
        { title: "الإبداع", summary: "نحوّل الرسالة إلى محتوى وهوية وتجربة منظمة وسهلة التذكر." },
        { title: "التنفيذ", summary: "نربط التصميم بالموقع وبالقياس وبنقاط التواصل الحقيقية مع العميل." },
      ],
    },
    {
      id: "pillars",
      header: {
        title: "ركائز عملنا في SWEED",
        summary: "كيف نضمن تقديم أفضل تجربة وقيمة حقيقية لمشروعك.",
      },
      items: [
        { icon: "fa-bullseye", title: "رؤية واضحة", summary: "نبدأ بفهم المشروع والهدف الحقيقي قبل أي تنفيذ." },
        { icon: "fa-trophy", title: "نتائج ملموسة", summary: "كل خطوة مرتبطة بهدف قابل للقياس والمتابعة." },
        { icon: "fa-check-circle", title: "تنفيذ منظم", summary: "نشتغل بخطة واضحة ومراحل محددة بدل العشوائية." },
        { icon: "fa-handshake", title: "شراكة طويلة", summary: "نساعدك تبني حضور مستمر مش حملة مؤقتة فقط." },
      ],
    },
  ],
  cta: {
    title: "لنرتب حضورك الرقمي بشكل أفضل",
    summary: "ابدأ بخطوة عملية، وسنساعدك تختار المسار الأنسب حسب وضع مشروعك الحالي.",
    primaryAction: contactAction,
  },
};
