import type { LinkTarget } from "@/content/types";

export type OfferPackageSource = {
  id: string;
  title: string;
  summary?: string;
  features: readonly string[];
  priceLabel: "تسعير حسب نطاق المشروع";
  actionLabel: string;
  href: string;
  highlighted?: boolean;
};

export type OfferComparisonSource = {
  id: string;
  title: string;
  columns: readonly string[];
  rows: readonly { label: string; values: readonly string[] }[];
};

export type OfferServiceGroupSource = {
  id: "consulting" | "branding" | "digital-marketing" | "media" | "advertising" | "software-development";
  label: string;
  title: string;
  packages: readonly OfferPackageSource[];
  comparisonId: string;
};

const packageHref = (packageId: string, serviceId = "integrated") =>
  `/contact?source=offers&package=${encodeURIComponent(packageId)}&service=${encodeURIComponent(serviceId)}`;

export const offersPageSource = {
  seo: {
    title: "عروض وباقات SWEED",
    description: "اختار بداية تناسب مرحلة مشروعك، قارن بين باقات SWEED، أو استخدم محدد الاحتياج للوصول إلى ترشيح مبدئي قبل التواصل.",
  },
  hero: {
    eyebrow: "العروض والباقات",
    title: "مش كل مشروع محتاج نفس الطريق… بس كل مشروع محتاج بداية صح",
    summary: "اختار هدفك أو الخدمة اللي محتاجها، وشوف الفرق بين كل مستوى بوضوح. ولو مشروعك محتاج أكتر من تخصص — جمعنالك الاتجاه والتنفيذ والمتابعة في باقات واحدة.",
    actions: [
      { label: "قارن الباقات", href: "#need-quiz", variant: "primary" as const },
      { label: "قارن الباقات", href: "#main-packages", variant: "secondary" as const },
    ] satisfies readonly LinkTarget[],
  },
  quiz: {
    id: "need-quiz",
    title: "قولنا عايز توصل لإيه… وإحنا نضيّق الاختيارات",
    summary: "مش لازم تعرف أسماء الخدمات — ابدأ باللي حاسس بيه، والترشيح يظهر في 3 أسئلة بس.",
    questions: [
      {
        id: "challenge",
        title: "إيه أقرب تحدٍ عندك؟",
        options: [
          { value: "direction", label: "قرارات واتجاه" },
          { value: "brand", label: "براند مش واضح" },
          { value: "marketing", label: "تسويق بلا نتيجة" },
          { value: "media", label: "محتوى ضعيف" },
          { value: "advertising", label: "ظهور على الأرض" },
          { value: "digital", label: "موقع أو حل رقمي" },
        ],
      },
      {
        id: "stage",
        title: "مشروعك في أي مرحلة؟",
        options: [
          { value: "idea", label: "فكرة أو تأسيس" },
          { value: "growth", label: "قائم ومحتاج نمو" },
          { value: "redirect", label: "محتاج إعادة توجيه" },
        ],
      },
      {
        id: "timing",
        title: "عايز تبدأ إمتى؟",
        options: [
          { value: "now", label: "الآن" },
          { value: "month", label: "خلال شهر" },
          { value: "later", label: "بجهز وأقارن" },
        ],
      },
    ] as const,
  },
  integrated: {
    id: "main-packages",
    title: "لما مشروعك محتاج نظام… مش مورّد لكل خدمة",
    summary: "دي الباقات اللي بتجسد وعد سويد: اتجاه واحد بيجمع الاستشارة والبناء والتنفيذ والقياس.",
  },
  integratedPackages: [
    {
      id: "direction",
      title: "الأساس",
      summary: "لما المشكلة محتاجة تتفهم وتتترتب قبل ما تبدأ تنفيذ.",
      features: ["تشخيص وتحليل وضع وسوق", "تحديد أولويات معتمدة", "خطة 90 يوم", "جلسة تسليم وشرح", "ملخص قرارات قابل للتنفيذ"],
      priceLabel: "تسعير حسب نطاق المشروع",
      actionLabel: "احجز جلسة التشخيص",
      href: packageHref("direction"),
    },
    {
      id: "path",
      title: "المتكاملة",
      summary: "لما المشروع محتاج يثبت اتجاهه ويجهز البراند والمنصات وخطة الإطلاق.",
      features: ["كل اللي بتستلمه من الأساس", "خطة براند ورسائل", "هوية أساسية وتأسيس المنصات", "خطة إطلاق تسويقية", "اجتماعات مرحلة البناء"],
      priceLabel: "تسعير حسب نطاق المشروع",
      actionLabel: "ابنِ المسار",
      href: packageHref("path"),
      highlighted: true,
    },
    {
      id: "partnership",
      title: "الشاملة",
      summary: "لما المشروع قائم ويحتاج تشغيل وتسويق وقياس وتحسين بشكل مستمر.",
      features: ["خطة وإدارة تسويق", "محتوى وتصميم شهري", "إدارة حملات وتحسين", "تقارير واجتماعات قرار", "تطوير مستمر للمسار"],
      priceLabel: "تسعير حسب نطاق المشروع",
      actionLabel: "اطلب الباقة",
      href: packageHref("partnership"),
    },
  ] satisfies readonly OfferPackageSource[],
  serviceGroups: [
    {
      id: "consulting",
      label: "استشارات",
      title: "محتاج رأي… ولا قرار وخطة ومتابعة؟",
      comparisonId: "consulting",
      packages: [
        { id: "consult-session", title: "تنظيم الشركة من جوه", features: ["جلسة تشخيص معمقة", "مراجعة البيانات المتاحة", "ملخص قرارات وأولويات"], priceLabel: "تسعير حسب نطاق المشروع", actionLabel: "احجز الجلسة", href: packageHref("consult-session", "consulting") },
        { id: "growth-map", title: "دراسات ولوايح حسب الطلب", features: ["تحليل وضع وسوق ومنافسين", "أهداف وKPIs وخطة 90 يوم", "سيناريوهات قرار"], priceLabel: "تسعير حسب نطاق المشروع", actionLabel: "ابنِ الخطة", href: packageHref("growth-map", "consulting"), highlighted: true },
      ],
    },
    {
      id: "branding",
      label: "براند وهوية",
      title: "اسم وشعار… ولا معنى الناس تعرفه وتفتكره؟",
      comparisonId: "branding",
      packages: [
        { id: "brand-foundation", title: "الهوية البصرية وتطبيقاتها", features: ["الجمهور ومكانك في السوق والوعد", "شخصية البراند", "الرسائل الرئيسية"], priceLabel: "تسعير حسب نطاق المشروع", actionLabel: "ثبّت الأساس", href: packageHref("brand-foundation", "branding") },
      ],
    },
    {
      id: "digital-marketing",
      label: "تسويق وحملات",
      title: "بتنشر كتير… ولا بتتحرك ناحية هدف؟",
      comparisonId: "digital-marketing",
      packages: [
        { id: "organized-presence", title: "التسويق الشهري: المستوى الأول", features: ["دراسة وضع وخطة محتوى", "إدارة منصات محددة", "كتابة وتصميم وتقرير شهري"], priceLabel: "تسعير حسب نطاق المشروع", actionLabel: "نظّم حضورك", href: packageHref("organized-presence", "digital-marketing") },
        { id: "continuous-growth", title: "التسويق الشهري: المستوى التاني", features: ["كل اللي بتستلمه من حضور منظم + ريلز", "إدارة حملات وتحسين أسبوعي", "متابعة منافسين واجتماع شهري"], priceLabel: "تسعير حسب نطاق المشروع", actionLabel: "ابدأ النمو", href: packageHref("continuous-growth", "digital-marketing"), highlighted: true },
        { id: "performance", title: "التسويق الشهري: المستوى التالت", features: ["خطة أداء وفانل", "تتبع وتحليلات وتحسين مستمر", "لوحة KPIs واجتماعات قرار"], priceLabel: "تسعير حسب نطاق المشروع", actionLabel: "اربط التسويق بالنتيجة", href: packageHref("performance", "digital-marketing") },
      ],
    },
    {
      id: "media",
      label: "محتوى مرئي",
      title: "فيديو يتشاف… ولا محتوى يحرّك قرار؟",
      comparisonId: "media",
      packages: [
        { id: "first-shot", title: "المحتوى والفيديو", features: ["فكرة وسكريبت", "يوم تصوير + مونتاج حزمة محددة", "نسخ للمنصات"], priceLabel: "تسعير حسب نطاق المشروع", actionLabel: "ابدأ التصوير", href: packageHref("first-shot", "media") },
        { id: "moving-presence", title: "فيديو المنتج أو المكان", features: ["خطة شهرية وعدة ريلز", "تصوير دوري ومونتاج", "أغلفة ونصوص"], priceLabel: "تسعير حسب نطاق المشروع", actionLabel: "ابنِ الحضور", href: packageHref("moving-presence", "media"), highlighted: true },
      ],
    },
    {
      id: "advertising",
      label: "دعاية وإعلان",
      title: "يتشاف إزاي، ويتنفذ إزاي، ويفضل في الذاكرة ليه؟",
      comparisonId: "advertising",
      packages: [
        { id: "visibility-point", title: "الدعاية واللوحات والمطبوعات", features: ["معاينة الاحتياج + تصميم وتجهيز", "خامة وتنفيذ عنصر محدد", "مراجعة جودة"], priceLabel: "تسعير حسب نطاق المشروع", actionLabel: "اطلب الخدمة", href: packageHref("visibility-point", "advertising") },
      ],
    },
    {
      id: "software-development",
      label: "مواقع وحلول رقمية",
      title: "موقع موجود… ولا مسار يحوّل الزيارة لخطوة؟",
      comparisonId: "software-development",
      packages: [
        { id: "landing-page", title: "البرمجة والتطوير", features: ["UX مختصر وتصميم متجاوب", "نموذج تواصل", "تحليلات أساسية"], priceLabel: "تسعير حسب نطاق المشروع", actionLabel: "ابدأ الصفحة", href: packageHref("landing-page", "software-development") },
      ],
    },
  ] satisfies readonly OfferServiceGroupSource[],
  comparisons: [
    {
      id: "integrated",
      title: "مقارنة الباقات الشاملة",
      columns: ["الأساس", "المتكاملة", "الشاملة"],
      rows: [
        { label: "التشخيص وتحليل الوضع", values: ["شامل", "شامل", "شامل ومستمر"] },
        { label: "تحليل السوق والمنافسين", values: ["أساسي", "متقدم", "متقدم مع تحديثات"] },
        { label: "الخطة التنفيذية", values: ["90 يوم", "خطة إطلاق", "ربع سنوية متجددة"] },
        { label: "خطة البراند", values: ["—", "مشمولة", "مشمولة ومطورة"] },
        { label: "إدارة التسويق", values: ["—", "مرحلة إطلاق اختيارية", "مشمولة"] },
        { label: "إنتاج المحتوى", values: ["—", "حزمة إطلاق", "إنتاج شهري"] },
        { label: "إدارة الحملات", values: ["توصيات فقط", "إعداد الإطلاق", "إدارة وتحسين"] },
        { label: "مدة الارتباط", values: ["مشروع محدد", "مرحلة تأسيس", "3 أشهر فأكثر"] },
      ],
    },
    {
      id: "consulting",
      title: "مقارنة باقات الاستشارات",
      columns: ["تنظيم الشركة من جوه", "دراسات ولوايح حسب الطلب"],
      rows: [
        { label: "مدة العمل", values: ["أسبوعين لحد شهر", "3–6 أسابيع"] },
        { label: "التحليل", values: ["شامل", "حسب الطلب"] },
        { label: "الخطة التنفيذية", values: ["هيكل وأدوار ولوايح", "حسب الدراسة"] },
        { label: "المتابعة", values: ["جلسة تسليم ومراجعة", "جلسة تسليم"] },
      ],
    },
    {
      id: "digital-marketing",
      title: "مقارنة باقات التسويق",
      columns: ["المستوى الأول", "المستوى التاني", "المستوى التالت"],
      rows: [
        { label: "الخطة", values: ["شهرية", "ربع سنوية", "نمو متجدد"] },
        { label: "المحتوى المرئي", values: ["محدود", "دوري", "متعدد الأنواع"] },
        { label: "إدارة الإعلانات", values: ["اختيارية", "مشمولة", "مشمولة ومتقدمة"] },
        { label: "التقارير", values: ["شهري", "شهري + قرارات", "Dashboard + اجتماعات"] },
      ],
    },
    {
      id: "media",
      title: "مقارنة باقات المحتوى المرئي",
      columns: ["المحتوى والفيديو", "فيديو المنتج أو المكان"],
      rows: [
        { label: "الفكرة والسكريبت", values: ["مركز", "معالجة إبداعية"] },
        { label: "التصوير", values: ["يوم محدد", "حسب خطة الإنتاج"] },
        { label: "المونتاج", values: ["أساسي احترافي", "متقدم"] },
        { label: "حقوق الاستخدام", values: ["توضح بالعقد", "توضح بالعقد"] },
      ],
    },
  ] satisfies readonly OfferComparisonSource[],
  faq: [
    { question: "إزاي أعرف أنهي باقة مناسبة؟", answer: "ابدأ بمحدد الاحتياج فوق أو اطلب جلسة تشخيص — وإحنا نرشح المستوى المناسب حسب وضعك وهدفك، مش حسب أعلى سعر." },
    { question: "هل أقدر أعدل محتويات الباقة؟", answer: "نعم في حدود الحفاظ على هدف الباقة. وأي تغيير مؤثر في النطاق أو المدة بيتسعّر بوضوح قبل البدء." },
    { question: "هل ميزانية الإعلانات ضمن الباقة؟", answer: "لا — أتعاب الإدارة منفصلة عن ميزانية الإعلان، ما لم يُذكر غير كده صراحة." },
    { question: "هل التصوير والطباعة والاستضافة مشمولين؟", answer: "البنود المشمولة وغير المشمولة بتظهر جوه كل باقة — لأن التكاليف دي بتختلف حسب النطاق والخامات والموقع." },
    { question: "هل أقدر أبدأ بخدمة واحدة؟", answer: "أكيد — لكل خدمة 3 مستويات مستقلة، وتقدر تتوسع بعدين للباقات الشاملة." },
    { question: "إيه مدة التعاقد؟", answer: "بتختلف حسب الخدمة: المشروعات التأسيسية ليها مدة تنفيذ، والخدمات المستمرة ليها حد أدنى بيتذكر بوضوح في العقد." },
    { question: "هل في ضمان للنتائج؟", answer: "بنضمن وضوح المنهج وجودة التنفيذ والمتابعة — لكن النتائج التجارية بتتأثر بالسوق والعرض والميزانية وسرعة اعتماد القرارات." },
    { question: "هل الباقة مناسبة لأي قطاع؟", answer: "الهيكل واحد، لكن التطبيق بيتخصص حسب القطاع والجمهور وطبيعة القرار الشرائي." },
  ],
  finalCta: {
    id: "offers-cta",
    title: "مش لاقي مشروعك جوه باقة جاهزة؟",
    summary: "وده طبيعي — لأن كل مشروع له بوصلته الخاصة. ابعتلنا وضعك وهدفك، وإحنا نحدد لك إيه اللي تحتاجه فعلًا… وإيه اللي مش محتاج تصرف عليه.",
    actions: [
      { label: "احجز جلسة التشخيص", href: "/contact?source=offers", variant: "primary" as const },
      { label: "كلمنا واتساب", href: "/contact?source=offers&mode=advisor", variant: "secondary" as const },
    ] satisfies readonly LinkTarget[],
  },
};
