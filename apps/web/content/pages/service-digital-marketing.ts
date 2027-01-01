import { editable } from "../editable";
import { bookLabel } from "../session";
import { company } from "../company";

export type DayKind = "chk" | "plan" | "shot" | "post" | "reel" | "rep";
/** أيام الشهر في كل مستوى، وأول وآخر يوم لكل حملة. */
type Plan = {
  button: string;
  name: string;
  days: Partial<Record<DayKind, number[]>>;
  ads: [from: number, to: number][];
  items: { kind: string; icon: string; strong: string; small: string }[];
};

export const digitalMarketing = editable("pages/service-digital-marketing", {
  hero: {
    ariaLabel: "مكانك في الموقع",
    link: "الرئيسية",
    link2: "خدماتنا",
    strong: "التسويق الشهري",
    title: "إعلاناتك",
    highlight: "جابتلك إيه؟",
    text: "بتدفع كل شهر ومش عارف مين كلمك بسبب الإعلان ومين اشترى. إحنا بنمسك الشهر كله، وآخره تقرير يقولك فلوسك عملت إيه.",
    links: [
      { href: "/contact", label: bookLabel },
      { href: "#x-core", label: "شوف شهر كامل معانا" },
    ],
    strong2: "يوم 12",
    label: "الحملة بتشتغل",
    /* كل سطر أوله اليوم اللي بيبدأ فيه. */
    month: [
      "1 بنراجع الشهر اللي فات",
      "3 الخطة قدامك تعتمدها",
      "5 يوم التصوير",
      "7 المحتوى بينزل",
      "12 الحملة بتشتغل",
      "18 بنوقف الإعلان الضعيف",
      "24 بنزود على اللي شغال",
      "30 التقرير في إيدك",
    ],
  },
  pain: {
    label: "حاسس بده؟",
    title: "4 أسئلة",
    highlight: "قبل ما تدفع",
    text: "جاوب بصراحة على آخر إعلان دفعت فيه.",
    buttons: ["عارف", "مش عارف"],
    cards: [
      {
        image: { file: "service-digital-marketing-02", alt: "" },
        title: "الإعلان بيكلم مين بالظبط؟",
        ariaLabel: "الإعلان بيكلم مين بالظبط؟",
      },
      {
        image: { file: "service-digital-marketing-03", alt: "" },
        title: "كام واحد كلمك بسببه؟",
        ariaLabel: "كام واحد كلمك بسببه؟",
      },
      {
        image: { file: "service-digital-marketing-04", alt: "" },
        title: "كام واحد منهم اشترى؟",
        ariaLabel: "كام واحد منهم اشترى؟",
      },
      {
        image: { file: "service-digital-marketing-05", alt: "" },
        title: "هتغير إيه الشهر الجاي؟",
        ariaLabel: "هتغير إيه الشهر الجاي؟",
      },
    ],
    /* فاضل كام سؤال، وبعدهم الرد: عارف الأربعة، وناقصه شوية، وناقصه كتير. */
    after: [
      "كل إجابة عارفها بتنور قمر.",
      "فاضل 3 أسئلة.",
      "فاضل سؤالين.",
      "فاضل سؤال واحد.",
      "عارف الأربعة. إنت محتاج حد يكبر اللي ماشي.",
      "في حتة ضلمة، ودي اللي الفلوس بتضيع فيها.",
      "إنت بتدفع وإنت مش شايف. نقيس الأول قبل ما تزود جنيه.",
    ],
  },
  all: {
    label: "كل الخدمات",
    title: "كل خدمات",
    highlight: "التسويق عندنا",
    text: "اشتراك شهري، أو خطة طويلة، أو خدمة واحدة بس.",
    cards: [
      {
        icon: "megaphone",
        image: { file: "service-digital-marketing-05", alt: "" },
        title: "كل شهر معاك",
        items: [
          "تقييم وضعك الحالي",
          "خطة الشهر",
          "بوستات بتصميماتها",
          "ريلز بسكريبتاتها",
          "تصوير ريلز في مكانك",
          "النشر والجدولة",
          "ستوري",
          "حملات ممولة",
          "تقرير آخر كل شهر",
          "نقط ولاء بتاخدها خدمات",
        ],
      },
      {
        icon: "growth",
        image: { file: "service-digital-marketing-06", alt: "" },
        title: "خطط أطول من شهر",
        items: [
          "الخطة السنوية والميزانية",
          "خطة 3 سنين",
          "خطة المحتوى والمنصات",
          "دليل الحملات",
          "نظام العروض",
          "الشراكات التجارية",
          "التوسع لمناطق جديدة",
          "لوحة المؤشرات",
        ],
      },
      {
        icon: "key",
        image: { file: "service-digital-marketing-07", alt: "" },
        title: "تجهيز المنصات",
        items: [
          "صفحات السوشيال كاملة",
          "واتساب بيزنس",
          "مكانك على خرايط جوجل",
          "كتالوج المنتجات",
          "توحيد الأسامي والصور",
          "سجل حسابات باسمك",
        ],
      },
      {
        icon: "target",
        image: { file: "service-digital-marketing-08", alt: "" },
        title: "الإعلانات",
        items: [
          "حساب إعلانات باسمك",
          "كود القياس",
          "تقسيم الجماهير",
          "أول حملة شغالة",
          "تجربة أكتر من إعلان",
          "إدارة الإعلانات بس",
        ],
      },
      {
        icon: "coins",
        image: { file: "service-digital-marketing-09", alt: "" },
        title: "على قد ميزانيتك",
        items: [
          "تظبيط الصفحات وواتساب",
          "تصميمات على قد العرض",
          "فيديوهات على قد العرض",
          "تقرير كل شهر",
        ],
      },
    ],
  },
  core: {
    label: "بتستلم إيه",
    title: "شهر كامل قدامك",
    highlight: "يوم بيوم",
    text: "اختار المستوى وشوف الشهر بيتملي إزاي. ودوس على أي حاجة تعرف أيامها.",
    choose: "اختار المستوى",
    image: { file: "service-digital-marketing-10", alt: "" },
    month: "مثال لتوزيع الشهر",
    monthLabel: "شهر من الشغل",
    get: "بتستلم في الشهر",
    ad: "حملة",
    kinds: {
      chk: "مراجعة",
      plan: "خطة",
      shot: "تصوير",
      post: "بوست",
      reel: "ريل",
      rep: "تقرير",
    },
    first: 1,
    plans: [
      {
        button: "المستوى الأول",
        name: "تبدأ صح وتبان بانتظام",
        days: {
          chk: [1],
          plan: [2],
          post: [4, 6, 9, 11, 13, 16, 18, 22, 25, 27],
          reel: [7, 14, 20, 26],
          rep: [30],
        },
        ads: [[10, 24]],
        items: [
          {
            kind: "chk",
            icon: "report",
            strong: "تقرير سريع",
            small: "وضع صفحاتك قبل ما نبدأ",
          },
          {
            kind: "plan",
            icon: "plan",
            strong: "خطة الشهر",
            small: "هينزل إيه وإمتى وليه",
          },
          {
            kind: "post",
            icon: "board",
            strong: "10 بوستات",
            small: "تصميم وكتابة",
          },
          {
            kind: "reel",
            icon: "camera",
            strong: "4 ريلز أنيميشن",
            small: "من غير تصوير",
          },
          {
            kind: "camp",
            icon: "target",
            strong: "حملة إعلانية واحدة",
            small: "بجمهور محدد",
          },
          {
            kind: "",
            icon: "megaphone",
            strong: "إدارة الصفحة",
            small: "نشر وجدولة",
          },
          {
            kind: "rep",
            icon: "pie",
            strong: "تقرير آخر الشهر",
            small: "اللي اتعمل ونتيجته",
          },
        ],
      },
      {
        button: "المستوى التاني",
        name: "الأنسب لأغلب المشاريع",
        days: {
          chk: [1],
          plan: [2],
          shot: [4],
          post: [5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 28],
          reel: [6, 8, 12, 14, 18, 20, 24, 27],
          rep: [30],
        },
        ads: [
          [8, 17],
          [19, 28],
        ],
        items: [
          {
            kind: "chk",
            icon: "report",
            strong: "تقييم كامل",
            small: "صفحاتك وإعلاناتك ومنافسينك",
          },
          {
            kind: "plan",
            icon: "plan",
            strong: "خطة الشهر",
            small: "هينزل إيه وإمتى وليه",
          },
          {
            kind: "shot",
            icon: "camera",
            strong: "2 ريلز تصوير",
            small: "بنيجي نصور عندك",
          },
          {
            kind: "post",
            icon: "board",
            strong: "12 بوست",
            small: "تصميم وكتابة",
          },
          {
            kind: "reel",
            icon: "mic",
            strong: "6 ريلز أنيميشن",
            small: "من غير تصوير",
          },
          {
            kind: "camp",
            icon: "target",
            strong: "حملتين إعلانيتين",
            small: "واحدة تعرف بيك وواحدة تبيع",
          },
          {
            kind: "rep",
            icon: "pie",
            strong: "تقرير كامل",
            small: "وهنعمل إيه الشهر الجاي",
          },
        ],
      },
      {
        button: "المستوى التالت",
        name: "عايز تكبر على كل المنصات",
        days: {
          chk: [1],
          plan: [2],
          shot: [3],
          post: [4, 5, 6, 8, 9, 11, 12, 14, 15, 17, 18, 20, 22, 24, 26, 28],
          reel: [7, 10, 13, 16, 19, 21, 23, 25, 27, 29],
          rep: [30],
        },
        ads: [
          [5, 10],
          [11, 16],
          [17, 22],
          [23, 28],
        ],
        items: [
          {
            kind: "chk",
            icon: "key",
            strong: "تأسيس المنصات",
            small: "صفحاتك وواتساب وخرايط جوجل",
          },
          {
            kind: "plan",
            icon: "plan",
            strong: "خطة الشهر",
            small: "هينزل إيه وإمتى وليه",
          },
          {
            kind: "shot",
            icon: "camera",
            strong: "4 ريلز تصوير",
            small: "بنيجي نصور عندك",
          },
          {
            kind: "post",
            icon: "board",
            strong: "16 بوست",
            small: "تصميم وكتابة",
          },
          {
            kind: "reel",
            icon: "mic",
            strong: "6 ريلز أنيميشن",
            small: "من غير تصوير",
          },
          {
            kind: "camp",
            icon: "target",
            strong: "4 حملات إعلانية",
            small: "واحدة ورا التانية طول الشهر",
          },
          {
            kind: "rep",
            icon: "pie",
            strong: "تقرير كامل",
            small: "وهنعمل إيه الشهر الجاي",
          },
        ],
      },
    ] as Plan[],
    more: "قارن المستويات",
  },
  band: {
    ariaLabel: "رسالة من سويد",
    image: { file: "home-19", alt: "" },
    strong: "فلوسك نزلت الشغل، رجعت بإيه؟",
  },
  deep: {
    image: { file: "service-digital-marketing-11", alt: "" },
    title: "لما شهر واحد",
    highlight: "ما يكفيش",
    text: "شغل أعمق للي عايز يكبر على سنين، وكل خدمة منهم بتتاخد لوحدها.",
    items: [
      {
        strong: "الخطة السنوية والميزانية",
        label: "كل شهر ليه هدف ورقم مكتوب",
      },
      { strong: "خطة 3 سنين", label: "هتبقى إيه بعد سنة واتنين وتلاتة" },
      { strong: "خطة المحتوى والمنصات", label: "تنزل إيه وعلى أنهي منصة وليه" },
      { strong: "دليل الحملات", label: "خطوات ثابتة لأي حملة جديدة" },
      { strong: "نظام العروض", label: "عروض تبيع من غير ما تاكل مكسبك" },
      { strong: "الشراكات التجارية", label: "مين يفيدك وتفيده وتكبروا سوا" },
      {
        strong: "التوسع لمناطق جديدة",
        label: "تدخل أنهي منطقة الأول وبعرض إيه",
      },
      { strong: "لوحة المؤشرات", label: "أرقام البيع والإعلان في شاشة واحدة" },
    ],
  },
  one: {
    label: "خدمات لوحدها",
    title: "محتاج",
    highlight: "حاجة واحدة بس؟",
    text: "خدها لوحدها من غير اشتراك شهري.",
    cards: [
      {
        image: { file: "service-digital-marketing-12", alt: "" },
        title: "تأسيس المنصات",
        text: "صفحاتك متبعترة أو ناقصة",
        items: [
          "صفحات السوشيال كاملة",
          "واتساب بيزنس برد ترحيب",
          "مكانك على خرايط جوجل",
          "كتالوج منتجاتك",
        ],
        strong: "بنسلمهالك جاهزة للشغل",
      },
      {
        image: { file: "service-digital-marketing-08", alt: "" },
        title: "تجهيز الإعلان",
        text: "بتعلن لأول مرة أو حسابك متلخبط",
        items: [
          "حساب إعلانات باسمك",
          "كود قياس على موقعك",
          "جماهير متقسمة صح",
          "أول حملة شغالة",
        ],
        strong: "في 7 أيام، وبنتابع معاك 15 يوم",
      },
      {
        image: { file: "service-digital-marketing-13", alt: "" },
        title: "إدارة الإعلانات بس",
        text: "عندك محتوى وناقصك حد يدير الصرف",
        items: [
          "اختيار الجمهور والهدف",
          "تجربة أكتر من إعلان",
          "وقف الإعلان الضعيف",
          "تقرير باللي حصل",
        ],
        strong: "وميزانية الإعلان بتفضل في إيدك",
      },
    ],
  },
  work: {
    label: "من شغلنا",
    title: "شهور اشتغلناها",
    highlight: "مع عملائنا",
    figures: [
      { image: { file: "offers-11", alt: "" }, caption: "خطة حملة بيع" },
      { image: { file: "services-04", alt: "" }, caption: "متابعة الأداء" },
      { image: { file: "home-22", alt: "" }, caption: "رحلة العميل" },
      { image: { file: "offers-17", alt: "" }, caption: "مراجعة آخر الشهر" },
      { image: { file: "services-07", alt: "" }, caption: "تصفية الجمهور" },
      { image: { file: "home-13", alt: "" }, caption: "توزيع الميزانية" },
    ],
    pending: "صور مؤقتة لحد ما نرفع الشغل الحقيقي",
    more: "شوف أعمالنا",
  },
  team: {
    image: { file: "articles-02", alt: "" },
    caption: "التسويق يبدأ قبل زر النشر",
    title: "إعلانك وراه",
    highlight: "17 سنة سوق",
    text: "مش واحد بيدوس ترويج. استشاري بيحدد الهدف، وكاتب ومصمم بيعملوا المحتوى، ومدير حملات بيتابع الصرف.",
    items: [
      { strong: "17 سنة", label: "خبرة في السوق المصري" },
      { strong: "10 سنين", label: "أقل خبرة لأي حد في فريقنا" },
      { strong: "كل أسبوع", label: "بنقيس ونعدل على الحملات" },
    ],
    steps: [
      { strong: "نقيس الأول", text: "نعرف إعلاناتك الحالية بتعمل إيه" },
      { strong: "نخطط وتعتمد", text: "الشهر كله قدامك قبل ما ينزل" },
      { strong: "ننزل ونعدل", text: "بنقيس كل أسبوع ونزود اللي شغال" },
      { strong: "نقفل بتقرير", text: "اللي حصل بكلام مفهوم والخطوة الجاية" },
    ],
    label: "بنشتغل بإيه",
    tools: [
      "تقييم الصفحات",
      "خريطة المنافسين",
      "خطة المحتوى",
      "جدول النشر",
      "كود القياس",
      "تقرير الأداء",
    ],
  },
  faq: {
    label: "أسئلتك",
    title: "أسئلة بتتسأل",
    highlight: "قبل ما نبدأ",
    entries: [
      {
        summary: "هتجيبوا لي كام عميل؟",
        text: "ما نقدرش نوعد برقم قبل ما نقيس. اللي بنلتزم بيه هدف مكتوب كل شهر، وقياس كل أسبوع، وتقرير فيه الحقيقة.",
      },
      {
        summary: "ميزانية الإعلان جوه السعر؟",
        text: "لا، بتدفعها للمنصة على طول وبتفضل في إيدك. إحنا بنديرها ونوريك صرفت على إيه.",
      },
      {
        summary: "أنهي مستوى يناسبني؟",
        text: "التاني بيناسب أغلب المشاريع. ولو احتياجك أقل أو أكبر بنعملك عرض على قده.",
      },
      {
        summary: "أقل مدة للعقد كام؟",
        text: "3 شهور. أول شهر بنجرب ونقيس، والتاني والتالت بنزود اللي نجح.",
      },
    ],
  },
  end: {
    image: { file: "service-digital-marketing-14", alt: "" },
    title: "نبدأ الشهر الجاي",
    highlight: "سوا؟",
    text: "هات آخر إعلان دفعت فيه، ونقولك في ساعة كان ناقصه إيه.",
    links: [
      { href: "/contact", label: bookLabel },
      { href: company.whatsappUrl, label: "كلمنا على واتساب" },
    ],
    next: {
      href: "/services/media",
      icon: "camera",
      small: "محتاج فيديو ومحتوى بس؟",
      strong: "المحتوى والفيديو",
    },
  },
});

export type DigitalMarketingContent = typeof digitalMarketing;
