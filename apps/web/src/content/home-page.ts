import { sweedBrand } from "@sweed/brand";

/**
 * T14-5 القسم 8.1، الرئيسية: 8 أقسام بدل 11.
 *
 * كل الكلام هنا مكتوب بالحرف زي ما هو في البرومت. أي جملة مش موجودة في
 * البرومت متعلّمة بتعليق، عشان تدخل قايمة المراجعة.
 */

export type HomeProblemCard = {
  readonly sentence: string;
  readonly line: string;
  readonly href: string;
};

export type HomeServiceCard = {
  readonly name: string;
  readonly line: string;
  readonly href: string;
};

export type HomeStep = {
  readonly id: string;
  readonly title: string;
};

/** القسم 1: أول الشاشة، شكل L1، حركة M2 و M3. */
export const homeHero = {
  eyebrow: sweedBrand.slogan,
  title: "نصنع العلامات التي تقود المستقبل",
  lead: "شغلك كويس، بس مش كل الناس عارفة. نعرف إيه اللي واقف الأول، وبعدها نبنيلك اسم الناس تفتكره وتشتري منه.",
  /** القسم 8.1: لون البلوك #e2185b. */
  blockSurface: "#e2185b",
  actions: [
    { label: "احجز جلسة التشخيص", href: "/diagnosis", variant: "primary" as const },
    { label: "شوف الشغل", href: "/portfolio", variant: "secondary" as const },
  ],
} as const;

/** القسم 2: المشكلة، شكل L3، حركة M5 على كلمة "كل يوم" و M1. */
export const homeProblems = {
  title: "أنهي جملة فيهم بتقولها كل يوم؟",
  highlight: "كل يوم",
  cards: [
    {
      sentence: "باخد قرارات كتير، ومش عارف أنهي فيهم صح",
      line: "نقعد ساعة ونرتبهم سوا",
      href: "/diagnosis",
    },
    {
      sentence: "بصرف على الإعلانات والتليفون مش بيرن",
      line: "نشوف الفلوس بتروح لمين",
      href: "/services/digital-marketing",
    },
    {
      sentence: "شكلي على الفيسبوك غير شكلي في المحل",
      line: "نعملك شكل واحد في كل مكان",
      href: "/services/branding",
    },
    {
      sentence: "جربت أكتر من شركة، وكل مرة نفس النتيجة",
      line: "نعرف المشكلة قبل ما نعمل أي حاجة",
      href: "/diagnosis",
    },
    {
      sentence: "شغلي كويس، بس محدش يعرفني",
      line: "نخلي الناس تشوفك في الشارع وعلى الموبايل",
      href: "/services/advertising",
    },
    {
      sentence: "الطلبات بتضيع مني بين الواتساب والورق",
      line: "نعملك نظام يمسك كل طلب",
      href: "/services/software-development",
    },
  ] satisfies readonly HomeProblemCard[],
} as const;

/** القسم 3: بنشتغل إزاي، شكل L5، حركة M4. */
export const homeProcess = {
  title: "قبل ما نعمل أي حاجة، بنقعد معاك",
  steps: [
    { id: "listen", title: "نسمعك ونعرف المشكلة" },
    { id: "agree", title: "نتفق على اللي هيتعمل ومكتوب بكام يوم" },
    { id: "build", title: "ننفذ وإنت بتوافق على كل خطوة" },
    { id: "stay", title: "نفضل معاك بعد التسليم" },
  ] satisfies readonly HomeStep[],
} as const;

/** القسم 4: الخدمات، شكل L4، حركة M1. */
export const homeServices = {
  title: "محتاج إيه دلوقتي؟",
  lead: "من اللوجو لحد لوحة المحل، كله عندنا.",
  action: { label: "التفاصيل", href: "/services" },
  cards: [
    {
      name: "الاستشارات وتطوير الأعمال",
      line: "الشغل يمشي حتى لو إنت مش موجود",
      href: "/services/consulting",
    },
    {
      name: "البراند والهوية البصرية",
      line: "شكل وكلام الناس تعرفك بيهم من غير ما تقرا اسمك",
      href: "/services/branding",
    },
    {
      name: "التسويق الشهري",
      line: "كل شهر تعرف صرفت كام وجاب إيه",
      href: "/services/digital-marketing",
    },
    {
      name: "المحتوى والفيديو",
      line: "فيديو بيبيع، مش حلو وخلاص",
      href: "/services/media",
    },
    {
      name: "الدعاية واللوحات والمطبوعات",
      line: "لوحة تتشاف، ومطبوعة ما تترميش",
      href: "/services/advertising",
    },
    {
      name: "البرمجة والتطوير",
      line: "موقع أو نظام على قد شغلك",
      href: "/services/software-development",
    },
  ] satisfies readonly HomeServiceCard[],
} as const;

/** القسم 5: الباقات، شكل L6، حركة M1. الباقات نفسها من content/catalog.ts. */
export const homePackages = {
  title: "هتبدأ من أنهي باقة؟",
  lead: "3 باقات لتأسيس البراند، ومعاهم تسويق كل شهر.",
  action: { label: "قارن الباقات", href: "/offers" },
} as const;

/** القسم 6: الشغل ورأي الناس، L4 ثم L10 ثم L11، حركة M1 و M8. */
export const homeWork = {
  title: "شغل عملناه، وناس اشتغلنا معاهم",
  action: { label: "شوف الشغل", href: "/portfolio" },
  logosLabel: "ناس اشتغلنا معاهم",
} as const;

/** القسم 7: الأسئلة والمقالات، L8 ثم L18، حركة M6 و M1. */
export const homeFaqArticles = {
  faqTitle: "أسئلة بتتسأل كتير",
  articlesTitle: "اقرا قبل ما تصرف",
} as const;

/** القسم 8: الفورم، شكل L9، حركة M12 و M13. */
export const homeForm = {
  title: "إيه اللي تاعبك في شغلك؟",
  lead: "ساعة واحدة تحكيلنا فيها، وتطلع عارف تبدأ منين. أونلاين أو في المقر.",
} as const;
