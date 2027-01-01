import { editable } from "../editable";
import { bookLabel } from "../session";
import { company } from "../company";

export const portfolio = editable("pages/portfolio", {
  hero: {
    blocks: [
      "تقرير استراتيجية",
      "ريلز 9:16",
      "لوحة طريق 3×18م",
      "صفحة موقع",
      "دليل هوية",
      "لوحة مؤشرات",
    ],
    label: "الرئيسية",
    strong: "أعمالنا",
    title: "مش هنقولك بنعرف إيه،",
    highlight: "شوف عملنا إيه",
    text: "كل مشروع هنا جالنا بمشكلة. اختار المجال الأقرب ليك وشوف اشتغلنا عليها إزاي.",
    links: [
      { href: "#consulting-work", label: "شوف الشغل" },
      { href: "/contact", label: "ابدأ مشروعك" },
    ],
  },
  footnote: { text: "الأرقام بتجمع خبرة المؤسس والفريق." },
  filters: {
    buttons: [
      "الكل",
      "الاستشارات",
      "تأسيس البراندات",
      "البراند والهوية",
      "التسويق",
      "الفيديو",
      "الدعاية",
      "البرمجة",
    ],
  },
  consulting: {
    label: "الاستشارات",
    title: "قبل ما نغير الشكل",
    highlight: "غيرنا القرار",
    text: "المشكلة كانت إيه، وعملنا إيه.",
    label2: "صورة مؤقتة",
    strong: "المشكلة",
    strong2: "عملنا",
    cards: [
      {
        image: { file: "portfolio-03", alt: "" },
        label: "مستمر",
        title: "سناب شوب",
        mark: "خطة نمو وتشغيل",
        text: "الناس مش متعودة تطلب من تطبيق.",
        text2: "دراسة سوق وخطة لسنتين",
      },
      {
        image: { file: "portfolio-04", alt: "" },
        label: "مكتمل",
        title: "الماهر جروب",
        mark: "خطة نمو لسنتين",
        text: "ميزانية كبيرة من غير خطة تتابعها.",
        text2: "8 مراحل ومراجعة كل 3 شهور",
      },
      {
        image: { file: "portfolio-05", alt: "" },
        label: "الاسم سري",
        title: "مشروع صناعي",
        mark: "خطة مبيعات",
        text: "هدف كبير ومفيش فريق يوصله.",
        text2: "هدف لكل شهر وشكل الفريق",
      },
      {
        image: { file: "portfolio-06", alt: "" },
        label: "مستمر",
        title: "الضامر للاستثمار العقاري",
        mark: "خطة إطلاق ومبيعات",
        text: "مشروع جديد ومحتاج يقنع المستثمر.",
        text2: "رسالة بيع وحملة ومتابعة",
      },
      {
        image: { file: "portfolio-07", alt: "" },
        label: "مستمر",
        title: "بوبيان للتنمية العمرانية",
        mark: "خطة ظهور المشروع",
        text: "الناس محتاجة تثق فيه وهو لسه بيتبني.",
        text2: "رسالة واضحة ماشية مع التنفيذ",
      },
      {
        image: { file: "portfolio-08", alt: "" },
        label: "مستمر",
        title: "سفنكس فاير",
        mark: "خطة مبيعات للشركات",
        text: "خبرة قوية والشركات متعرفهاش.",
        text2: "مجالات نبدأ بيها ورسايل ثقة",
      },
    ],
    ariaLabel: "السابق",
    label3: "عايز خطة لمشروعي",
    ariaLabel2: "التالي",
  },
  foundation: {
    label: "تأسيس البراندات",
    title: "من أول فكرة",
    highlight: "لحد يوم الافتتاح",
    text: "فريق واحد معاك في الأربع خطوات.",
    cards: [
      {
        image: { file: "portfolio-09", alt: "" },
        title: "الفكرة",
        text: "نفهم السوق وعميلك قبل ما تصرف.",
      },
      {
        image: { file: "services-03", alt: "" },
        title: "الاسم والشخصية",
        text: "اسم وكلام الناس تصدقه.",
      },
      {
        image: { file: "portfolio-10", alt: "" },
        title: "الشكل والهوية",
        text: "لوجو وألوان بدليل سهل لفريقك.",
      },
      {
        image: { file: "portfolio-11", alt: "" },
        title: "الافتتاح",
        text: "كل حاجة جاهزة من أول يوم شغل.",
      },
    ],
    label2: "عايز أبدأ براند جديد",
  },
  branding: {
    label: "البراند والهوية",
    title: "مش لوجو وبس، دي",
    highlight: "فكرة الناس تفتكرها",
    text: "بنبدأ من هدفك، وكل حاجة بعدها بتطلع منه.",
    blocks: ["التطبيقات", "الشكل", "الشخصية", "الرسالة"],
    text2: "هدفك",
    cards: [
      {
        image: { file: "portfolio-12", alt: "" },
        title: "سويد",
        mark: "شغلنا على نفسنا",
        text: "شخصية واحدة ثابتة في كل مكان.",
      },
      {
        image: { file: "services-08", alt: "" },
        label: "صورة مؤقتة",
        title: "سناب شوب",
        mark: "كلام يوصل بسرعة",
        text: "شعار سهل ونغمة تتحفظ.",
      },
      {
        image: { file: "portfolio-13", alt: "" },
        title: "دليل الهوية",
        mark: "قواعد سهلة لفريقك",
        text: "نفس الشكل من غير ما حد يسأل.",
      },
      {
        image: { file: "portfolio-14", alt: "" },
        title: "الهوية على الحقيقة",
        mark: "شوفها قبل ما تعتمدها",
        text: "من اللوجو لحد واجهة المكان.",
      },
      {
        image: { file: "services-05", alt: "" },
        title: "الكتالوج والمطبوعات",
        mark: "شغلك متقدم صح",
        text: "ملفات جاهزة للمطبعة على طول.",
      },
      {
        image: { file: "services-02", alt: "" },
        title: "شخصية البراند",
        mark: "طريقة كلام ثابتة",
        text: "الناس تعرفك من أول جملة.",
      },
    ],
    ariaLabel: "السابق",
    label2: "شوف تأسيس البراندات",
    ariaLabel2: "التالي",
  },
  marketing: {
    label: "التسويق",
    title: "مش بوستات وبس،",
    highlight: "ده نظام شغال",
    text: "اختار مشروع، وشوف المحتوى بيمشي إزاي.",
    buttons: [
      {
        strong: "الضامر للاستثمار العقاري",
        mark: "تطوير عقاري",
        small: "نبيع المشروع ونحافظ على ثقة الناس.",
      },
      {
        strong: "بوبيان للتنمية العمرانية",
        mark: "تنمية عمرانية",
        small: "نسوق لأرض لسه ما اتبنتش وبكل صدق.",
      },
      {
        strong: "سناب شوب",
        mark: "تطبيق خدمات",
        small: "العميل والتاجر والكابتن يبدأوا مع بعض.",
      },
    ],
    blocks: [
      {
        image: { file: "portfolio-15", alt: "" },
        caption: "ريلز بيع",
        figures: [
          {
            image: { file: "portfolio-16", alt: "" },
            caption: "القرار الوزاري",
          },
          {
            image: { file: "portfolio-17", alt: "" },
            caption: "تغطية الشراكات",
          },
          { image: { file: "portfolio-18", alt: "" }, caption: "فيديو تعريفي" },
        ],
        strong: "الضامر للاستثمار العقاري",
      },
      {
        image: { file: "portfolio-19", alt: "" },
        caption: "المكان",
        figures: [
          { image: { file: "portfolio-20", alt: "" }, caption: "فكرة المشروع" },
          { image: { file: "portfolio-21", alt: "" }, caption: "الموافقات" },
          { image: { file: "portfolio-22", alt: "" }, caption: "ريلز توعية" },
        ],
        strong: "بوبيان للتنمية العمرانية",
      },
      {
        image: { file: "portfolio-23", alt: "" },
        caption: "موقف كل يوم",
        figures: [
          { image: { file: "portfolio-24", alt: "" }, caption: "رسالة للتاجر" },
          { image: { file: "portfolio-25", alt: "" }, caption: "انضم كابتن" },
          { image: { file: "portfolio-26", alt: "" }, caption: "عرض الولاء" },
        ],
        strong: "سناب شوب",
      },
    ],
    label2: "صورة مؤقتة",
    ariaLabel: "اللي بعده",
    strong: "اللي عملناه",
    blocks2: [
      { paragraphs: ["ريلز بيع وتوعية", "رسايل للقرارات والشراكات"] },
      { paragraphs: ["محتوى يشرح المكان والمشروع", "كلام صادق من غير مبالغة"] },
      { paragraphs: ["محتوى لكل واحد فيهم", "رسايل تحميل من مواقف كل يوم"] },
    ],
    label3: "راجع حملتك معانا",
  },
  media: {
    label: "الفيديو",
    title: "كل فيديو وراه",
    highlight: "فكرة وهدف",
    text: "دوس على أي مشهد من الشريط.",
    figures: [
      {
        image: { file: "portfolio-27", alt: "" },
        mark: "فيلم شراكة",
        strong: "الضامر وسفنكس فاير",
        label: "نتكلم عن سلامة الناس من غير ما نخوفهم.",
      },
      {
        image: { file: "portfolio-28", alt: "" },
        mark: "ريلز",
        strong: "سناب شوب",
        label: "موقف من يومك يخليك تجرب.",
      },
      {
        image: { file: "portfolio-29", alt: "" },
        mark: "حكاية مشروع",
        strong: "بوبيان",
        label: "نحكي عن مشروع قبل ما يتبني.",
      },
      {
        image: { file: "portfolio-30", alt: "" },
        mark: "متابعة تنفيذ",
        strong: "الماهر جروب",
        label: "كل خطوة في الموقع تزود الثقة.",
      },
      {
        image: { file: "portfolio-31", alt: "" },
        mark: "ريلز",
        strong: "عقار شوب",
        label: "نشرحلك الاختيار في وقت قصير.",
      },
      {
        image: { file: "portfolio-32", alt: "" },
        mark: "فيديو توعية",
        strong: "سويد",
        label: "فكرة تطبقها في نفس اليوم.",
      },
    ],
    label3: "صورة مؤقتة",
    ariaLabel: "شوف الفيديو",
    label4: "ابدأ أول فيديو",
  },
  advertising: {
    label: "الدعاية واللوحات",
    title: "شغل بيخرج من الشاشة",
    highlight: "ويقابل الناس",
    text: "من فكرة على الورق لحاجة الناس بتشوفها كل يوم.",
    image: { file: "portfolio-33", alt: "" },
    strong: "لوحات ويفط المباني",
    label2: "اسمك يتقري من آخر الشارع.",
    blocks: [
      {
        figures: [
          {
            image: { file: "portfolio-34", alt: "" },
            caption: "واجهات المحلات",
          },
          { image: { file: "portfolio-35", alt: "" }, caption: "الكتالوج" },
          { image: { file: "portfolio-36", alt: "" }, caption: "المعارض" },
        ],
      },
      {
        figures: [
          {
            image: { file: "portfolio-37", alt: "" },
            caption: "عربيات عليها اسمك",
          },
          { image: { file: "portfolio-38", alt: "" }, caption: "حملات الشارع" },
          { image: { file: "portfolio-39", alt: "" }, caption: "مواد البيع" },
        ],
      },
    ],
    ariaLabel: "اللي بعده",
    label3: "عايز لوحة لمشروعي",
    ariaLabel2: "اللي قبله",
  },
  web: {
    label: "البرمجة",
    title: "الموقع مش واجهة،",
    highlight: "ده بيبيع معاك",
    text: "زائرك يفهمه بسرعة، ويلاقي اللي محتاجه من غير ما يدور.",
    ariaLabel: "نماذج مواقع وحلول رقمية",
    blocks: [
      {
        strong: "بيبدأ من عميلك",
        small: "أول حاجة يشوفها إجابة السؤال اللي جاي بيه.",
      },
      { strong: "خطوات واضحة", small: "كل صفحة توديه للخطوة اللي بعدها." },
      { strong: "كل طلب متسجل", small: "تعرف مين طلب إيه، وجالك منين." },
      { strong: "سريع على الموبايل", small: "بيفتح بسرعة، فالعميل ما يسيبكش." },
      { strong: "متابعة وتطوير", small: "نعدله معاك كل ما شغلك يكبر." },
    ],
    label3: "عايز موقع لمشروعي",
  },
  sectors: {
    label: "المجالات",
    title: "مش فاهمين الخدمة بس،",
    highlight: "فاهمين مجالك",
    text: "لو مجالك هنا، إحنا عارفين عميلك بيفكر إزاي.",
    blocks: [
      {
        figures: [
          { image: { file: "portfolio-40", alt: "" }, caption: "المصانع" },
          {
            image: { file: "portfolio-41", alt: "" },
            caption: "التطوير العقاري",
          },
          {
            image: { file: "portfolio-42", alt: "" },
            caption: "الزراعة والتصدير",
          },
          {
            image: { file: "portfolio-43", alt: "" },
            caption: "المقاولات والديكور",
          },
          {
            image: { file: "portfolio-44", alt: "" },
            caption: "المحلات والتجار",
          },
          {
            image: { file: "portfolio-45", alt: "" },
            caption: "المطاعم والكافيهات",
          },
          {
            image: { file: "portfolio-46", alt: "" },
            caption: "السلاسل والفروع",
          },
        ],
      },
      {
        figures: [
          {
            image: { file: "portfolio-47", alt: "" },
            caption: "العيادات والمراكز الطبية",
          },
          {
            image: { file: "portfolio-48", alt: "" },
            caption: "الجيم والنوادي",
          },
          {
            image: { file: "portfolio-49", alt: "" },
            caption: "مشروع لسه هيفتح",
          },
          {
            image: { file: "portfolio-50", alt: "" },
            caption: "المدارس والحضانات",
          },
          {
            image: { file: "portfolio-51", alt: "" },
            caption: "الوكالات الشريكة",
          },
          {
            image: { file: "portfolio-52", alt: "" },
            caption: "الجهات والمبادرات",
          },
          { image: { file: "portfolio-53", alt: "" }, caption: "عملاء الخليج" },
        ],
      },
    ],
    label2: "كلمنا عن مشروعك",
  },
  contact: {
    label: "جاهز نبدأ",
    title: "المرة الجاية نحط",
    highlight: "مشروعك هنا",
    text: "احجز جلسة التشخيص أو كلمنا، ونتفق على أول خطوة.",
    links: [
      { href: "/contact", label: bookLabel },
      { href: company.whatsappUrl, label: "كلمنا على واتساب" },
    ],
  },
});

export type PortfolioContent = typeof portfolio;
