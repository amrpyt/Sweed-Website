/**
 * كتالوج سويد: الخدمات والباقات والمنتجات.
 * دلوقتي بيتقرا من الملف ده. ولما نظام سويد يشتغل ويتحط المتغير
 * SWEED_CATALOG_ENDPOINT، getCatalog() بتقرا من كتالوج النظام، ولو النظام
 * واقف بتفضل على آخر نسخة. الكود id ما يظهرش للزائر وبيتبعت مع الطلب.
 */

export type ServiceGroupId =
  | "diagnosis-brand"
  | "visual-identity"
  | "marketing-content"
  | "consulting"
  | "advertising"
  | "quick"
  | "software";

export type ServiceGroup = {
  readonly id: ServiceGroupId;
  readonly name: string;
};

export type CatalogService = {
  readonly id: string;
  readonly name: string;
  readonly group: ServiceGroupId;
  readonly page: string;
  readonly description: string;
  readonly audience: string;
  readonly problem: string;
  readonly deliverables: readonly string[];
  readonly excluded?: string;
  readonly duration: string;
};

export type CatalogPackage = {
  readonly id: string;
  readonly name: string;
  readonly promise: string;
  readonly audience: string;
  readonly highlights: readonly string[];
  readonly featured?: boolean;
  readonly featuredNote?: string;
};

export type MonthlyPackage = {
  readonly id: string;
  readonly name: string;
  readonly promise: string;
  readonly audience: string;
  readonly monthly: readonly string[];
  readonly excluded: string;
  readonly duration: string;
  readonly featured?: boolean;
  readonly featuredNote?: string;
};

export type ProductFilterId =
  | "signs"
  | "letters"
  | "print"
  | "gifts"
  | "exhibitions"
  | "vehicles";

export type CatalogProduct = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly filter: ProductFilterId;
  readonly steps: readonly string[];
};

export const serviceGroups: readonly ServiceGroup[] = [
  { id: "diagnosis-brand", name: "التشخيص وتأسيس البراند" },
  { id: "visual-identity", name: "الهوية البصرية" },
  { id: "marketing-content", name: "التسويق والمحتوى" },
  { id: "consulting", name: "الاستشارات وتطوير الأعمال" },
  { id: "advertising", name: "الدعاية واللوحات والمطبوعات" },
  { id: "quick", name: "خدمات سريعة" },
  { id: "software", name: "البرمجة والتطوير" },
];

export const services: readonly CatalogService[] = [
  {
    id: "SV01",
    name: "جلسة التشخيص",
    group: "diagnosis-brand",
    page: "/diagnosis",
    description: "ساعة تحكي فيها عن مشروعك، وتطلع عارف تبدأ منين",
    audience: "صاحب أي مشروع محتار أو عايز يبدأ صح",
    problem: "بتصرف وبتجرب، ومش عارف المشكلة في إيه بالظبط",
    deliverables: ["ملخص مكتوب في نفس اليوم", "وضع مشروعك النهارده", "أهم 3 مشاكل", "الخطوة الجاية"],
    duration: "من ساعة لساعة ونص، أونلاين أو في المقر",
  },
  {
    id: "SV02",
    name: "دراسة المشروع والسوق",
    group: "diagnosis-brand",
    page: "/services/branding",
    description: "تعرف بتبيع لمين وعايز توصل لإيه، قبل ما تصرف جنيه",
    audience: "صاحب مشروع قائم أو جديد قبل أي قرار كبير",
    problem: "بتصرف على لوجو وإعلان ومحل، ولسه مش عارف مين عميلك",
    deliverables: [
      "تشخيص كامل لمشروعك",
      "دراسة السوق والمنافسين",
      "أهدافك في 3 سنين",
      "مين عميلك وليه يشتري منك",
      "الكلام اللي تقولهوله",
      "ملف واحد ترجعله في كل قرار",
    ],
    duration: "جوه مدة الباقة، ولوحدها حسب الخدمات",
  },
  {
    id: "SV03",
    name: "بناء البراند",
    group: "diagnosis-brand",
    page: "/services/branding",
    description: "شكل وكلام وشخصية ثابتين، الناس تعرفك بيهم",
    audience: "مشروع عارف هو عايز إيه ومحتاج يبان صح",
    problem: "شكلك أقل من قيمتك، وكل مصمم بيشتغل لك بطريقة",
    deliverables: [
      "شخصية البراند واسمه",
      "شكله وطريقة كلامه",
      "شكل الصور",
      "التطبيقات الجاهزة",
      "سيناريو فيلم البراند",
    ],
    duration: "جوه مدة الباقة، غير تنفيذ المتخصصين",
  },
  {
    id: "SV04",
    name: "أدوات البيع والإطلاق",
    group: "diagnosis-brand",
    page: "/services/branding",
    description: "كل اللي فريقك محتاجه عشان يبيع بنفس المستوى",
    audience: "مشروع عنده هوية ومحتاج يبيع بيها",
    problem: "شكلك حلو، بس كل بياع بيقول كلام مختلف",
    deliverables: [
      "خطوات العميل من أول سؤال لحد الشرا",
      "كروت الخدمات",
      "البروفايل والكتالوجين",
      "ردود جاهزة للفريق",
      "الموقع والحسابات",
      "الإطلاق والقياس بعده",
    ],
    duration: "جوه مدة الباقة",
  },
  {
    id: "SV06",
    name: "الهوية البصرية وتطبيقاتها",
    group: "visual-identity",
    page: "/services/branding",
    description: "لوجو وألوان، ودليل يمشي عليه أي مصمم أو مطبعة",
    audience: "مشروع جديد، أو عايز يجدد شكله من غير تأسيس كامل",
    problem: "كل مطبعة بتطلع اللوجو بلون ومقاس شكل",
    deliverables: [
      "الشعار",
      "الألوان والخطوط",
      "الأيقونات والأنماط",
      "دليل الهوية والقوالب",
      "الكروت والورق الرسمي",
      "تطبيقات حسب مشروعك",
    ],
    excluded: "التنفيذ والطباعة",
    duration: "من 15 لحد 90 يوم حسب حجم المشروع",
  },
  {
    id: "SV08",
    name: "تسويق على قد ميزانيتك",
    group: "marketing-content",
    page: "/services/digital-marketing",
    description: "صفحتك تشتغل بانتظام على قد اللي تقدر تصرفه",
    audience: "مشروع صغير محتاج يظهر بانتظام من غير مستوى شهري كامل",
    problem: "صفحتك مرة شغالة ومرة واقفة، ومش عارف بتجيب إيه",
    deliverables: [
      "تظبيط الصفحات وواتساب بيزنس حسب الميزانية",
      "تصميمات وفيديوهات حسب العرض",
      "تقرير كل شهر",
    ],
    excluded: "ميزانية الإعلان",
    duration: "عقد 3 أو 6 شهور",
  },
  {
    id: "SV09",
    name: "المحتوى والفيديو",
    group: "marketing-content",
    page: "/services/media",
    description: "ريلز وفيديوهات وتصوير، كل واحد فيهم بيقول حاجة",
    audience: "مشروع محتاج يظهر بانتظام بفيديو قوي",
    problem: "فيديوهاتك حلوة في الشكل، بس مش بتبيع",
    deliverables: [
      "ريلز",
      "فيديوهات تعريفية وإعلانية",
      "تصوير منتجات وأماكن ومناسبات",
      "موشن ومونتاج",
    ],
    duration: "من يوم لحد 15 يوم حسب حجم الإنتاج",
  },
  {
    id: "ADS",
    name: "إدارة الإعلانات الممولة بس",
    group: "marketing-content",
    page: "/services/digital-marketing",
    description: "عندك محتوى، وإحنا نشغل الإعلان ونتابعه",
    audience: "مشروع عنده محتوى ومحتاج حد يدير الإعلانات بس",
    problem: "بتدفع في الإعلانات ومش عارف النتيجة",
    deliverables: ["تجهيز الحملات ومتابعتها", "تقرير كل شهر"],
    excluded: "ميزانية الإعلان نفسها",
    duration: "بالشهر حسب الاتفاق",
  },
  {
    id: "SV10",
    name: "تنظيم الشركة من جوه",
    group: "consulting",
    page: "/services/consulting",
    description: "أسعار وصلاحيات وإجراءات مكتوبة، والشغل يمشي من غيرك",
    audience: "مشروع بيكبر ومحتاج نظام",
    problem: "كل حاجة بتعدي عليك، ولو غبت أسبوع الشغل بيقف",
    deliverables: [
      "ترتيب الخدمات والأسعار والتكلفة",
      "مين مسؤول عن إيه",
      "الموظفين واللايحة",
      "خطوات الشغل والبيع",
      "الموازنة وحركة الفلوس",
      "جدول شغل المدير التنفيذي",
    ],
    excluded: "بتتضاف على باقات التأسيس، مش باقة لوحدها",
    duration: "جوه مدة الباقة",
  },
  {
    id: "SV11",
    name: "دراسات ولوايح حسب الطلب",
    group: "consulting",
    page: "/services/consulting",
    description: "محتاج حاجة واحدة بس؟ نعملها لوحدها",
    audience: "شركة محتاجة حل لنقطة واحدة",
    problem: "دراسة ناقصة أو لايحة ناقصة ممكن تكلفك أضعاف تمنها",
    deliverables: [
      "دراسة جدوى فنية ومالية وتسويقية لـ 5 سنين",
      "دراسة السوق والمنافسين",
      "الهيكل واللوايح",
      "المرتبات والحوافز وشؤون الموظفين",
      "إعادة ترتيب الشركة",
    ],
    duration: "من أسبوع لحد شهر حسب الخدمة",
  },
  {
    id: "SV12",
    name: "الدعاية واللوحات والمطبوعات",
    group: "advertising",
    page: "/services/advertising",
    description: "لوحات ومطبوعات وهدايا وعربيات ومعارض، كلهم بنفس شكلك",
    audience: "أي مشروع عنده هوية ومحتاج تنفيذ",
    problem: "اللون بيطلع باهت، والمقاس غلط، والخامة مش بتعيش",
    deliverables: [
      "لوحات المحلات والشوارع والداخلية وشاشات LED",
      "الحروف المضيئة والكلادينج",
      "المطبوعات والكتالوجات",
      "الهدايا الدعائية",
      "تغليف العربيات",
      "مستلزمات المعارض",
      "سنة مسؤولية على اللوحات",
    ],
    excluded: "تصميم الهوية لو مش موجودة، التصاريح الحكومية",
    duration: "من 3 أيام لحد 14 يوم حسب التطبيق",
  },
  {
    id: "SV13",
    name: "تأسيس المنصات",
    group: "quick",
    page: "/services#quick",
    description: "صفحاتك وواتساب بيزنس وخرايط جوجل يتظبطوا مرة واحدة",
    audience: "أي مشروع مش ظاهر صح أونلاين",
    problem: "عميلك بيدور عليك وما بيلاقيكش، فبيروح للي لقاه",
    deliverables: ["الصفحات", "واتساب بيزنس", "خرايط جوجل", "الكتالوج"],
    excluded: "ميزانية الإعلان",
    duration: "من شهر لحد 3 شهور",
  },
  {
    id: "SV14",
    name: "الرد التلقائي على العملاء",
    group: "quick",
    page: "/services#quick",
    description: "ردود جاهزة ورسايل بتتبعت لوحدها، عشان ما يضيعش عميل",
    audience: "مشروع بتجيله رسايل كتير ومش ملحق يرد",
    problem: "رسالة من غير رد يعني عميل راح لغيرك",
    deliverables: [
      "الردود الجاهزة",
      "الرسايل اللي بتتبعت لوحدها",
      "نموذج الحجز",
      "تدريب الفريق",
    ],
    excluded: "ميزانية الإعلان",
    duration: "7 أيام تنفيذ، ومتابعة وتدريب 32 يوم",
  },
  {
    id: "SV15",
    name: "تجهيز الإعلان",
    group: "quick",
    page: "/services#quick",
    description: "حساب الإعلانات يبقى مظبوط قبل ما تدفع",
    audience: "مشروع ناوي يبدأ إعلانات ممولة",
    problem: "فلوس الإعلان بتروح للناس الغلط",
    deliverables: [
      "حساب الإعلانات",
      "كود التتبع",
      "تحديد الناس اللي تشوف الإعلان",
      "أول حملة",
    ],
    excluded: "ميزانية الإعلان",
    duration: "7 أيام، ومتابعة 15 يوم",
  },
  {
    id: "SV16",
    name: "فيديو المنتج أو المكان",
    group: "quick",
    page: "/services/media",
    description: "فيديو واحد محترم، بفكرة وسكريبت",
    audience: "مشروع عنده منتج أو مكان عايز يعرضه",
    problem: "عملت فيديوهات كتير وما حدش فاكرها",
    deliverables: ["فيديو واحد جاهز للنشر بفكرة وسكريبت"],
    duration: "من 7 لحد 10 أيام",
  },
  {
    id: "SV17",
    name: "البرمجة والتطوير",
    group: "software",
    page: "/services/software-development",
    description: "موقع أو متجر أو تطبيق أو نظام متابعة على قد شغلك",
    audience: "شغل ماشي بالواتساب والورق ومحتاج يتنظم",
    problem: "طلبات بتضيع، وحاجات بتتنسي",
    deliverables: [
      "المطلوب مكتوب بكلام بسيط",
      "موقع أو متجر أو تطبيق أو نظام متابعة عملاء حسب احتياجك",
      "مراجعة معاك قبل التسليم",
    ],
    excluded: "الدومين والاستضافة والاشتراكات، على حسابك",
    duration: "حسب المطلوب",
  },
];

/** باقات تأسيس البراند، SV05. */
export const brandPackages: readonly CatalogPackage[] = [
  {
    id: "PK1",
    name: "الأساس",
    promise: "تعرف بتبيع لمين، ويبقى عندك شكل مختصر تبدأ بيه",
    audience: "مشروع صغير أو جديد عايز يبدأ صح من غير ما يصرف كتير",
    highlights: [
      "دراسة المنافسين وإيه يفرقك عنهم",
      "مين عميلك، ونبدأ بمين",
      "ليه العميل يختارك إنت",
      "3 أفكار للوجو تختار منهم",
      "الألوان والخطوط",
      "دليل هوية مختصر",
    ],
  },
  {
    id: "PK2",
    name: "المتكاملة",
    promise: "شكل وكلام كاملين، وأدوات بيع جاهزة لفريقك",
    audience: "مشروع شغال، بس شكله وكلامه مش واحد والبيع معتمد عليك",
    highlights: [
      "كل اللي في الأساس",
      "شخصية البراند وبتتصرف إزاي",
      "طريقة كلام البراند",
      "بروفايل الشركة",
      "ردود جاهزة لفريقك",
      "خطوات العميل من أول سؤال لحد الشرا",
    ],
    featured: true,
  },
  {
    id: "PK3",
    name: "الشاملة",
    promise: "كل حاجة من الفكرة لحد السوق، ومعاها تنظيم خدماتك وأسعارك",
    audience: "شركة عايزة كل حاجة متظبطة مرة واحدة",
    highlights: [
      "كل اللي في المتكاملة",
      "هوية بصرية كاملة",
      "سيناريو فيلم البراند",
      "كتالوج بيع مختصر",
      "تظبيط كل حساباتك أونلاين",
      "ملف خدماتك وباقاتك وأسعارك",
    ],
  },
];

export const brandPackagesNotes = {
  duration: "المدة للتلاتة: من 45 يوم لـ 6 شهور حسب الخدمات.",
  excluded:
    "مش داخل في التلاتة: الطباعة والتصوير وتنفيذ المتخصصين، وتسجيل العلامة، وميزانية الإعلان. كلهم بيتطلبوا لوحدهم.",
  sameTeam: "نفس الفريق ونفس المستوى في التلاتة، والفرق في عدد البنود والعمق.",
} as const;

export type ComparisonRow = {
  readonly item: string;
  readonly PK1: boolean;
  readonly PK2: boolean;
  readonly PK3: boolean;
};

/** جدول المقارنة. البنود بالترتيب، والأسامي دي هي اللي تظهر للزائر. */
export const brandPackagesComparison: readonly ComparisonRow[] = [
  { item: "أول جلسة شغل واستبيان كامل عن مشروعك", PK1: true, PK2: true, PK3: true },
  { item: "حصر كل اللي عندك من ملفات وصور وحسابات", PK1: true, PK2: true, PK3: true },
  { item: "ورشة معاك ومع الإدارة", PK1: true, PK2: true, PK3: true },
  { item: "مقابلات مع فريقك", PK1: false, PK2: false, PK3: true },
  { item: "نسأل عملاءك وننزل السوق", PK1: true, PK2: true, PK3: true },
  { item: "مراجعة شكلك وكلامك دلوقتي", PK1: true, PK2: true, PK3: true },
  { item: "دراسة السوق حواليك", PK1: false, PK2: false, PK3: true },
  { item: "دراسة المنافسين وإيه يفرقك عنهم", PK1: true, PK2: true, PK3: true },
  { item: "الفرص والمخاطر، وكل مشكلة وحلها", PK1: false, PK2: false, PK3: true },
  { item: "تقرير تشخيص نقعد عليه سوا", PK1: true, PK2: true, PK3: true },
  { item: "أهدافك في 3 سنين", PK1: false, PK2: false, PK3: true },
  { item: "مين عميلك، ونبدأ بمين", PK1: true, PK2: true, PK3: true },
  { item: "أرقامك دلوقتي، وهنعرف إزاي إننا نجحنا", PK1: true, PK2: true, PK3: true },
  { item: "بتحل إيه للعميل، وبتوعده بإيه", PK1: true, PK2: true, PK3: true },
  { item: "شركتك موجودة ليه، ومبادئها", PK1: true, PK2: true, PK3: true },
  { item: "ليه العميل يختارك إنت", PK1: true, PK2: true, PK3: true },
  { item: "الكلام اللي تقوله لكل نوع عميل", PK1: true, PK2: true, PK3: true },
  { item: "ملف واحد وعرض فيهم كل اللي اتفقنا عليه", PK1: true, PK2: true, PK3: true },
  { item: "شخصية البراند وبتتصرف إزاي", PK1: false, PK2: true, PK3: true },
  { item: "طريقة كلام البراند", PK1: false, PK2: true, PK3: true },
  { item: "شكل التصميمات قبل ما نبدأ فيها", PK1: false, PK2: true, PK3: true },
  { item: "3 أفكار للوجو تختار منهم", PK1: true, PK2: true, PK3: false },
  { item: "أفكار للوجو تختار منها", PK1: false, PK2: false, PK3: true },
  { item: "تجربة الأفكار على ناس من عملاءك", PK1: false, PK2: false, PK3: true },
  { item: "اعتماد اللوجو وفحص أولي للاسم", PK1: true, PK2: true, PK3: true },
  { item: "الألوان والخطوط", PK1: true, PK2: true, PK3: false },
  { item: "دليل هوية مختصر", PK1: true, PK2: true, PK3: false },
  { item: "هوية بصرية كاملة", PK1: false, PK2: false, PK3: true },
  { item: "تطبيقات الهوية جاهزة", PK1: false, PK2: false, PK3: true },
  { item: "سيناريو فيلم البراند", PK1: false, PK2: false, PK3: true },
  { item: "دليل البراند الكامل ومكتبة الملفات", PK1: false, PK2: false, PK3: true },
  { item: "ترتيب أسامي خدماتك ومنتجاتك", PK1: false, PK2: false, PK3: true },
  { item: "خطوات العميل من أول سؤال لحد الشرا", PK1: false, PK2: true, PK3: true },
  { item: "كروت لخدماتك أو منتجاتك", PK1: false, PK2: false, PK3: true },
  { item: "بروفايل الشركة", PK1: false, PK2: true, PK3: true },
  { item: "كتالوج بيع مختصر", PK1: false, PK2: false, PK3: true },
  { item: "ردود جاهزة لفريقك", PK1: false, PK2: true, PK3: true },
  { item: "تظبيط كل حساباتك أونلاين", PK1: false, PK2: false, PK3: true },
  { item: "قياس بعد 30 و60 و90 يوم، ومراجعة بعد 6 شهور", PK1: false, PK2: false, PK3: true },
  { item: "ملف خدماتك وباقاتك وأسعارك", PK1: false, PK2: false, PK3: true },
  { item: "حساب التكلفة والسعر والمكسب", PK1: false, PK2: false, PK3: true },
  { item: "تسليم كل الملفات ودليل استخدامها", PK1: false, PK2: true, PK3: true },
  { item: "جلسة تسليم", PK1: true, PK2: false, PK3: false },
];

/** التسويق الشهري، SV07. */
export const monthlyPackages: readonly MonthlyPackage[] = [
  {
    id: "PM1",
    name: "المستوى الأول",
    promise: "صفحتك تفضل شغالة كل شهر، بخطة ونشر منتظم",
    audience: "مشروع صغير عايز يبدأ يظهر صح",
    monthly: [
      "تقرير سريع للوضع الحالي",
      "إدارة الصفحة والخطة",
      "10 بوست بالتصميم بتاعهم",
      "4 ريلز انيميشن بالسكريبت بتاعهم",
      "النشر والجدولة على فيسبوك وانستجرام",
      "منشور وستوري",
      "حملة ممولة واحدة",
      "تقرير آخر كل شهر",
    ],
    excluded: "ميزانية الإعلان، بتدفعها للمنصة بنفسك. وأي حملة زيادة بنتفق عليها",
    duration: "عقد 3 شهور على الأقل",
  },
  {
    id: "PM2",
    name: "المستوى التاني",
    promise: "محتوى أكتر، وفيديو متصور، وحملتين كل شهر",
    audience: "مشروع شغال عايز صفحاته تجيب شغل بانتظام",
    monthly: [
      "تقييم الوضع الحالي",
      "الخطة",
      "12 بوست بالتصميم بتاعهم",
      "8 ريلز بالسكريبت بتاعهم، منهم 2 تصوير و6 انيميشن",
      "النشر والجدولة على فيسبوك وانستجرام",
      "حملتين ممولين",
      "تقرير كامل آخر كل شهر",
    ],
    excluded: "ميزانية الإعلان، بتدفعها للمنصة بنفسك. وأي حملة زيادة بنتفق عليها",
    duration: "عقد 3 شهور على الأقل",
    featured: true,
    featuredNote: "اللي بنرشحه لأغلب المشروعات",
  },
  {
    id: "PM3",
    name: "المستوى التالت",
    promise: "تصوير حقيقي و4 حملات كل شهر",
    audience: "شركة عايزة تبقى قدام الناس طول الوقت",
    monthly: [
      "تجهيز صفحاتك",
      "الخطة",
      "16 بوست بالتصميم بتاعهم",
      "10 ريلز، منهم 4 تصوير بمونتاج واقعي و6 انيميشن",
      "النشر والجدولة على فيسبوك وانستجرام",
      "4 حملات ممولة",
      "تقرير آخر كل شهر",
    ],
    excluded: "ميزانية الإعلان، بتدفعها للمنصة بنفسك. وأي حملة زيادة بنتفق عليها",
    duration: "عقد 3 شهور على الأقل",
  },
];

/** منتجات الدعاية، 35 منتج، من غير سعر. الخطوات بتظهر في تفاصيل المنتج. */
const productSteps = {
  onSite: [
    "معاينة المكان وأخذ المقاسات",
    "تجهيز ملف التنفيذ بشكل البراند بتاعك",
    "بروفة للاعتماد قبل التنفيذ",
    "التصنيع بالخامة المتفق عليها",
    "النقل والتركيب",
  ],
  madeToOrder: [
    "تجهيز ملف التنفيذ بشكل البراند بتاعك",
    "بروفة للاعتماد قبل التنفيذ",
    "التنفيذ بالخامة والمقاس المتفق عليهم",
    "التسليم في المكان المتفق عليه",
  ],
  letters: [
    "معاينة المكان وأخذ المقاسات",
    "ملف تنفيذ الحروف بمقاسها",
    "بروفة للاعتماد قبل التنفيذ",
    "تصنيع الحروف بالخامة المتفق عليها",
    "التركيب في المكان",
  ],
  branded: [
    "اختيار المنتج والخامة",
    "تركيب اللوجو والألوان",
    "عينة أو بروفة للاعتماد قبل التنفيذ",
    "التنفيذ بالكمية المتفق عليها",
    "التسليم في المكان المتفق عليه",
  ],
  printing: [
    "تجهيز الملف للطباعة",
    "بروفة ألوان للاعتماد",
    "الطباعة بالمقاس والورق المتفق عليه",
    "التقفيل والتغليف",
    "التسليم في المكان المتفق عليه",
  ],
  supplyInstall: [
    "معاينة ومقاسات",
    "بروفة للاعتماد قبل التنفيذ",
    "التنفيذ بالخامة المتفق عليها",
    "التسليم أو التركيب",
  ],
} as const;

export const products: readonly CatalogProduct[] = [
  // مجموعة 1
  { id: "PR01", name: "لافتة محل أو واجهة", description: "تصنيع وتركيب لافتة الواجهة", filter: "signs", steps: productSteps.onSite },
  { id: "PR02", name: "لوحة طريق", description: "تصنيع وتركيب لوحة على الطرق الرئيسية", filter: "signs", steps: productSteps.onSite },
  { id: "PR03", name: "كلادينج تغليف واجهات", description: "توريد وتركيب كلادينج", filter: "signs", steps: productSteps.onSite },
  { id: "PR04", name: "فينيل طباعة بالتركيب", description: "طباعة فينيل وتركيب", filter: "signs", steps: productSteps.onSite },
  // مجموعة 2
  { id: "PR05", name: "بنر معرض أو فعالية", description: "طباعة وتركيب بنر", filter: "exhibitions", steps: productSteps.madeToOrder },
  { id: "PR06", name: "لافتات داخلية وإرشادية", description: "تصنيع وتركيب لافتات الأقسام", filter: "signs", steps: productSteps.madeToOrder },
  { id: "PR07", name: "طباعة سبليميشن على الخامات", description: "طباعة بالحرارة على القماش والمعادن والمج", filter: "gifts", steps: productSteps.madeToOrder },
  { id: "PR08", name: "حفر وتقطيع بالليزر", description: "حفر وتقطيع بالليزر على الخشب والأكريليك والمعادن", filter: "gifts", steps: productSteps.madeToOrder },
  { id: "PR09", name: "أعلام داخلية", description: "أعلام مكتب وأعلام داخلية بشكل البراند بتاعك", filter: "signs", steps: productSteps.madeToOrder },
  { id: "PR10", name: "أعلام مواقع خارجية", description: "أعلام خارجية للمواقع والفعاليات", filter: "signs", steps: productSteps.madeToOrder },
  { id: "PR11", name: "رول أب", description: "رول أب بالحامل والشنطة", filter: "exhibitions", steps: productSteps.madeToOrder },
  { id: "PR12", name: "بوب أب", description: "بوب أب للمعارض بالحامل", filter: "exhibitions", steps: productSteps.madeToOrder },
  // مجموعة 3
  { id: "PR13", name: "حروف أكريليك", description: "تصنيع وتركيب حروف أكريليك", filter: "letters", steps: productSteps.letters },
  { id: "PR14", name: "حروف استانلس", description: "تصنيع وتركيب حروف استانلس", filter: "letters", steps: productSteps.letters },
  { id: "PR15", name: "حروف استانلس على أكريليك مسمط", description: "حروف استانلس فوق قاعدة أكريليك مسمط", filter: "letters", steps: productSteps.letters },
  { id: "PR16", name: "حروف استانلس على أكريليك نفخ", description: "حروف استانلس فوق أكريليك نفخ بإضاءة", filter: "letters", steps: productSteps.letters },
  { id: "PR17", name: "حروف لطش مباشر", description: "حروف مقصوصة ومثبتة مباشرة على الحيطة", filter: "letters", steps: productSteps.letters },
  { id: "PR18", name: "حروف أكريليك بشادو إضاءة خلفي", description: "حروف أكريليك بإضاءة من ورا تعمل ظل على الحيطة", filter: "letters", steps: productSteps.letters },
  { id: "PR19", name: "حروف استانلس بشادو إضاءة خلفي", description: "حروف استانلس بإضاءة من ورا تعمل ظل على الحيطة", filter: "letters", steps: productSteps.letters },
  // مجموعة 4
  { id: "PR20", name: "هدايا دعائية ومنتجات ترويجية", description: "منتجات ترويجية عليها لوجو البراند", filter: "gifts", steps: productSteps.branded },
  { id: "PR21", name: "ميدالية هدية", description: "ميدالية بلوجو البراند أو بتصميم خاص", filter: "gifts", steps: productSteps.branded },
  { id: "PR22", name: "نوت بوك", description: "نوت بوك بغلاف بشكل البراند بتاعك", filter: "gifts", steps: productSteps.branded },
  { id: "PR23", name: "أجندة", description: "أجندة سنوية بشكل البراند بتاعك", filter: "gifts", steps: productSteps.branded },
  { id: "PR24", name: "نتيجة", description: "نتيجة حيطة أو مكتب بشكل البراند بتاعك", filter: "gifts", steps: productSteps.branded },
  // مجموعة 5
  { id: "PR25", name: "بروشور", description: "طباعة كتيب تعريفي", filter: "print", steps: productSteps.printing },
  { id: "PR26", name: "كتالوج منتجات", description: "طباعة كتالوج المنتجات", filter: "print", steps: productSteps.printing },
  { id: "PR27", name: "فلايرز", description: "فلايرز دعائية بالمقاس المطلوب", filter: "print", steps: productSteps.printing },
  { id: "PR28", name: "مطوية", description: "مطوية دعائية بطيات", filter: "print", steps: productSteps.printing },
  { id: "PR29", name: "بوسترات", description: "بوسترات مطبوعة بالمقاس المطلوب", filter: "print", steps: productSteps.printing },
  { id: "PR30", name: "كروت وقرطاسية", description: "كروت شخصية وقرطاسية مطبوعة", filter: "print", steps: productSteps.printing },
  { id: "PR31", name: "فايل رسمي", description: "فايل رسمي لحفظ الأوراق بشكل البراند بتاعك", filter: "print", steps: productSteps.printing },
  { id: "PR32", name: "ليتر هيد", description: "ورق رسمي مطبوع بشكل البراند بتاعك", filter: "print", steps: productSteps.printing },
  // مجموعة 6
  { id: "PR33", name: "شاشات LED", description: "توريد وتركيب شاشات عرض", filter: "signs", steps: productSteps.supplyInstall },
  { id: "PR34", name: "تغليف العربيات", description: "تغليف عربيات الشركة بالهوية", filter: "vehicles", steps: productSteps.supplyInstall },
  { id: "PR35", name: "مستلزمات المعارض ونقاط البيع", description: "تجهيزات المعارض ونقاط البيع بنفس الهوية", filter: "exhibitions", steps: productSteps.supplyInstall },
];

export const productFilters: readonly { readonly id: ProductFilterId; readonly name: string }[] = [
  { id: "signs", name: "لوحات وواجهات" },
  { id: "letters", name: "حروف مضيئة" },
  { id: "print", name: "مطبوعات" },
  { id: "gifts", name: "هدايا" },
  { id: "exhibitions", name: "معارض" },
  { id: "vehicles", name: "عربيات" },
];

export type Catalog = {
  readonly serviceGroups: readonly ServiceGroup[];
  readonly services: readonly CatalogService[];
  readonly brandPackages: readonly CatalogPackage[];
  readonly brandPackagesComparison: readonly ComparisonRow[];
  readonly monthlyPackages: readonly MonthlyPackage[];
  readonly products: readonly CatalogProduct[];
  readonly productFilters: readonly { readonly id: ProductFilterId; readonly name: string }[];
};

const fileCatalog: Catalog = {
  serviceGroups,
  services,
  brandPackages,
  brandPackagesComparison,
  monthlyPackages,
  products,
  productFilters,
};

/**
 * القراية كلها من الدالة دي. دلوقتي بترجع كتالوج الملف. ولما يتحط
 * SWEED_CATALOG_ENDPOINT هتقرا من كتالوج النظام كل ساعة، ولو النظام واقف
 * بتفضل على آخر نسخة. أي سعر جاي من النظام بيتشال على السيرفر وما يوصلش للمتصفح.
 */
export function getCatalog(): Catalog {
  return fileCatalog;
}

export function getServiceById(id: string) {
  return services.find((service) => service.id === id);
}

export function getServicesByGroup(group: ServiceGroupId) {
  return services.filter((service) => service.group === group);
}

/** قايمة الخدمات اللي بتظهر في خانة الخدمة في الفورم. */
export function getServiceOptions() {
  return [
    ...getCatalog().services.map((service) => ({ value: service.id, label: service.name })),
    ...getCatalog().brandPackages.map((item) => ({ value: item.id, label: `باقة ${item.name}` })),
    ...getCatalog().monthlyPackages.map((item) => ({ value: item.id, label: `التسويق الشهري: ${item.name}` })),
  ];
}
