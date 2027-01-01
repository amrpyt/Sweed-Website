import { editable } from "../editable";
import { bookLabel } from "../session";
import { company } from "../company";

export const softwareDevelopment = editable(
  "pages/service-software-development",
  {
    hero: {
      image: { file: "service-software-development-01", alt: "" },
      ariaLabel: "مكانك في الموقع",
      link: "الرئيسية",
      link2: "خدماتنا",
      strong: "البرمجة",
      title: "لسه بتسجل الطلبات",
      highlight: "بإيدك؟",
      text: "دفتر هنا وشات هناك وورقة وقعت ورا المكتب. بنعملك موقع أو نظام أو تطبيق يلم شغلك كله في شاشة واحدة.",
      links: [
        { href: "/contact", label: bookLabel },
        { href: "#x-core", label: "شوف بنبني إيه" },
      ],
      paragraphs: [
        "أستاذة منى، 2 صندوق",
        "حجز الخميس 7",
        "محمود، ياريت بسرعة",
        "رقم التليفون ناقص",
        "الأوردر ده اتسلم؟",
      ],
      strong2: "طلبات النهارده",
      items: [
        { strong: "منى", label: "2 صندوق" },
        { strong: "حجز الخميس", label: "الساعة 7" },
        { strong: "محمود", label: "مستعجل" },
        { strong: "سارة", label: "الرقم اتأكد" },
        { strong: "كريم", label: "اتسلم" },
      ],
    },
    pain: {
      label: "حاسس بده؟",
      title: "الطلب بيضيع",
      highlight: "في السكة",
      text: "نفس الطلب ونفس العميل، وطريقين مختلفين.",
      blocks: [
        {
          title: "دلوقتي",
          items: ["رسالة", "دفتر", "مكالمة", "ملف إكسل", "العميل"],
          text: "الطلب وقف عند الملف، والعميل زهق ومشي.",
        },
        {
          title: "بعد النظام",
          items: ["طلب", "دفع", "تأكيد", "توصيل", "العميل"],
          text: "وصل للعميل، ومحدش كتب حاجة بإيده.",
        },
      ],
    },
    flow: {
      label: "أتمتة وذكاء اصطناعي",
      title: "شغلك يمشي لوحده",
      highlight: "خطوة بخطوة",
      text: "اختار الرحلة وشوف الذكاء الاصطناعي بيعمل إيه، وفريقك بيدخل إمتى.",
      buttons: [
        "من رسالة لحجز",
        "من طلب لتسليم",
        "من سؤال لإجابة",
        "من أرقام لقرار",
      ],
      strong: "الذكاء الاصطناعي",
      blocks: [
        {
          image: { file: "service-identity-02", alt: "" },
          strong: "رسالة عميل",
          label: "على واتساب أو الصفحة",
          label2: "يرد ويسجل البيانات",
          blocks: [
            {
              image: { file: "service-consulting-06", alt: "" },
              strong: "البياع",
              label: "يوصله العميل وطلبه",
            },
            {
              image: { file: "service-consulting-11", alt: "" },
              strong: "المتابعة",
              label: "رسالة في ميعادها",
            },
          ],
          image2: { file: "service-software-development-02", alt: "" },
          strong2: "الحجز",
          label3: "متأكد ومكتوب في التقويم",
        },
        {
          image: { file: "service-software-development-03", alt: "" },
          strong: "طلب جديد",
          label: "من الموقع أو التليفون",
          label2: "يراجع الناقص ويسأل عنه",
          blocks: [
            {
              image: { file: "service-consulting-04", alt: "" },
              strong: "الفاتورة",
              label: "تطلع لوحدها",
            },
            {
              image: { file: "service-identity-04", alt: "" },
              strong: "المخزن",
              label: "يجهز الطلب",
            },
          ],
          image2: { file: "service-identity-02", alt: "" },
          strong2: "العميل",
          label3: "رسالة بميعاد التوصيل",
        },
        {
          image: { file: "service-consulting-02", alt: "" },
          strong: "سؤال بالليل",
          label: "ومحدش في المكتب",
          label2: "يفهم السؤال ويدور في ردودك",
          blocks: [
            {
              image: { file: "service-identity-02", alt: "" },
              strong: "إجابة فورية",
              label: "من كلامك المعتمد",
            },
            {
              image: { file: "service-consulting-05", alt: "" },
              strong: "زميل من الفريق",
              label: "لو السؤال محتاج حد",
            },
          ],
          image2: { file: "service-software-development-03", alt: "" },
          strong2: "تقرير الصبح",
          label3: "بكل اللي اتسأل",
        },
        {
          image: { file: "service-software-development-03", alt: "" },
          strong: "مبيعات كل فرع",
          label: "بتتجمع لوحدها",
          label2: "يقارن ويلخص",
          blocks: [
            {
              image: { file: "service-software-development-04", alt: "" },
              strong: "لوحة المؤشرات",
              label: "قدامك على الشاشة",
            },
            {
              image: { file: "service-identity-02", alt: "" },
              strong: "تنبيه",
              label: "لو رقم وقع عن هدفه",
            },
          ],
          image2: { file: "service-consulting-07", alt: "" },
          strong2: "قرار الإدارة",
          label3: "مبني على أرقام",
        },
      ],
    },
    all: {
      label: "كل الخدمات",
      title: "كل شغل",
      highlight: "البرمجة والأتمتة",
      text: "كل حاجة بتتنفذ على قد شغلك، لوحدها أو مع بعض.",
      cards: [
        {
          icon: "vision",
          image: { file: "service-software-development-05", alt: "" },
          title: "الأتمتة والذكاء الاصطناعي",
          items: [
            "أتمتة رحلة العميل",
            "ردود جاهزة لأسئلة عملاءك",
            "رسايل ترحيب ومتابعة آلية",
            "نموذج الحجز",
            "ربط الأنظمة ببعض",
            "ربط التقويم بنظام العملاء",
            "تدريب فريقك على الاستخدام",
            "متابعة 32 يوم بعد التشغيل",
          ],
        },
        {
          icon: "briefcase",
          image: { file: "service-software-development-03", alt: "" },
          title: "المواقع والمتاجر",
          items: [
            "صفحة هبوط",
            "موقع تعريفي",
            "متجر إلكتروني",
            "خريطة الموقع",
            "كتابة نصوص الصفحات",
            "تحديث موقعك القديم",
          ],
        },
        {
          icon: "pie",
          image: { file: "service-software-development-04", alt: "" },
          title: "الأنظمة والتطبيقات",
          items: [
            "نظام عملاء CRM",
            "لوحة تحكم ومؤشرات",
            "تطبيق موبايل",
            "تصميم واجهة وتجربة",
            "نموذج تجربه قبل البرمجة",
          ],
        },
        {
          icon: "key",
          image: { file: "service-software-development-02", alt: "" },
          title: "من الفكرة للتسليم",
          items: [
            "متطلبات مكتوبة بلغة بسيطة",
            "متابعة التنفيذ أول بأول",
            "اختبار كل صفحة وكل زرار",
            "مراجعة قبل التسليم",
            "كل بيانات الدخول باسمك",
          ],
        },
      ],
    },
    core: {
      label: "بنبنيلك إيه",
      title: "اختار وشوفه بيتبني",
      highlight: "قدامك",
      text: "9 حاجات بنعملها. دوس على اللي محتاجه والشاشة هتتركب حتة حتة.",
      builds: [
        {
          icon: "rocket",
          title: "صفحة هبوط",
          small: "ينفعك لو عندك عرض واحد وعايز ترد عليه بسرعة",
          items: [
            "وعد واحد وزرار واحد",
            "نموذج يوصلك على طول",
            "مربوطة بإعلانك",
          ],
        },
        {
          icon: "board",
          title: "موقع تعريفي",
          small: "ينفعك لو عايز العميل يصدقك قبل ما يكلمك",
          items: ["مين إنت وبتعمل إيه", "أعمالك وخدماتك", "بيبان في بحث جوجل"],
        },
        {
          icon: "briefcase",
          title: "متجر إلكتروني",
          small: "ينفعك لو عايز تبيع وإنت نايم",
          items: ["منتجاتك بأسعارها", "دفع وشحن", "متابعة المخزون"],
        },
        {
          icon: "eye",
          title: "تصميم واجهة وتجربة",
          small: "ينفعك لو عندك فكرة تطبيق ولسه على الورق",
          items: [
            "خطوات العميل جوه التطبيق",
            "شكل كل شاشة",
            "نموذج تجربه بإيدك",
          ],
        },
        {
          icon: "pie",
          title: "لوحة تحكم",
          small: "ينفعك لو أرقامك في 5 ملفات ومحدش فاهمها",
          items: ["مبيعات اليوم قدامك", "كل فرع لوحده", "تنبيه لو حاجة وقعت"],
        },
        {
          icon: "team",
          title: "نظام عملاء",
          small: "ينفعك لو عملاءك على موبايل كل بياع",
          items: ["كل عميل بتاريخه", "مواعيد المتابعة", "مين بيبيع ومين لأ"],
        },
        {
          icon: "key",
          title: "تطبيق موبايل",
          small: "ينفعك لو عميلك بيرجعلك كل أسبوع",
          items: ["طلب بضغطتين", "إشعار بالعروض", "نقط وولاء"],
        },
        {
          icon: "gear",
          title: "أتمتة وربط أنظمة",
          small: "ينفعك لو نفس البيانات بتتكتب 3 مرات",
          items: [
            "الطلب يتسجل لوحده",
            "الفاتورة تطلع لوحدها",
            "الفريق ياخد إشعار",
          ],
        },
        {
          icon: "megaphone",
          title: "أتمتة الرد",
          small: "ينفعك لو الناس بتسأل بالليل ومحدش بيرد",
          items: [
            "ردود جاهزة للأسئلة المتكررة",
            "نموذج حجز جوه الشات",
            "تدريب فريقك عليه",
          ],
        },
      ],
      screens: {
        landing: {
          title: "sweed.com/offer",
          promise: "جلسة تشخيص مع سويد",
          note: "اختار الميعاد اللي يناسبك",
          order: "احجز دلوقتي",
          send: "ابعت",
        },
        site: {
          title: "sweed.com",
          name: "سويد",
          promise: "بنفهم مشروعك الأول",
        },
        shop: {
          title: "sweed.com/shop",
          name: "سويد",
          cart: "السلة 2",
          products: ["نوت بوك", "صندوق", "مزهرية", "نبتة"],
          add: "أضف",
        },
        design: { title: "تصميم الشاشات" },
        board: { title: "لوحة سويد" },
        clients: { title: "نظام سويد", columns: ["جديد", "متابعة", "اشترى"] },
        app: { hello: "أهلا سارة", again: "اطلب تاني" },
        links: {
          title: "ربط الأنظمة",
          steps: ["طلب جديد", "فاتورة", "المخزن", "رسالة للعميل"],
        },
        chat: {
          lines: [
            "بكام الباقة؟",
            "أهلا بيك، ابعتلك الأسعار؟",
            "أه",
            "تمام، اختار من هنا",
          ],
          button: "شوف الباقات",
        },
      },
    },
    band: {
      ariaLabel: "رسالة من سويد",
      image: { file: "service-software-development-04", alt: "" },
      strong: "خلي خبرتك نظام يعرف فريقك يشغله",
    },
    chat: {
      image: { file: "service-software-development-01", alt: "" },
      title: "جرب الرد الآلي",
      highlight: "بنفسك",
      text: "دي خدمة سريعة بتتاخد لوحدها. جاهزة في 7 أيام، وبنتابع معاك 32 يوم بعدها.",
      items: [
        "ردود جاهزة لأسئلة عملاءك",
        "رسايل ترحيب ومتابعة",
        "نموذج حجز بسيط",
        "تدريب فريقك عليها",
      ],
      strong: "سويد",
      label: "بيرد دلوقتي",
      text2: "أهلا بيك في سويد. تحب تعرف إيه؟",
      footer: "مثال للتوضيح",
      questions: [
        {
          ask: "بكام؟",
          answer: "الأسعار بتبدأ حسب الخدمة. أبعتلك القايمة كلها؟",
        },
        {
          ask: "عنوانكم إيه؟",
          answer: "إحنا في مدينة السادات، مفتوح لحد 7 بالليل، ودي الخريطة.",
        },
        { ask: "عايز أحجز", answer: "تمام. اختار اليوم: الأربع ولا الخميس؟" },
        { ask: "عايز أكلم حد", answer: "حالا. حولتك لزميلنا وهيرد عليك." },
      ],
    },
    team: {
      image: { file: "home-11", alt: "" },
      caption: "دخلت بفكرة؟ خرجها تمشي",
      title: "المبرمج عندنا بيسأل",
      highlight: "قبل ما يكتب",
      text: "أغلب الأنظمة بتتركن عشان محدش سأل اللي هيستخدمها. إحنا بنقعد مع فريقك الأول ونشوف الشغل ماشي إزاي بجد.",
      items: [
        { strong: "17 سنة", label: "خبرة في السوق المصري" },
        { strong: "10 سنين", label: "أقل خبرة لأي حد في فريقنا" },
        { strong: "باسمك", label: "كل البيانات وحسابات الدخول" },
      ],
      steps: [
        { strong: "نكتب المطلوب", text: "كل شاشة بتعمل إيه، وإنت بتعتمد" },
        { strong: "نصمم", text: "تشوف الشكل وتجربه قبل البرمجة" },
        { strong: "نبرمج ونختبر", text: "بنجرب كل زرار قبل ما يوصلك" },
        { strong: "نسلمك المفاتيح", text: "كل بيانات الدخول باسمك" },
      ],
      label: "بنشتغل بإيه",
      tools: [
        "ورقة متطلبات",
        "خريطة الشاشات",
        "نموذج تجربة",
        "قايمة اختبار",
        "نسخة احتياطية",
        "شرح للفريق",
      ],
    },
    work: {
      label: "أمثلة",
      title: "أنظمة",
      highlight: "بنشتغل عليها",
      figures: [
        { image: { file: "offers-14", alt: "" }, caption: "خريطة نظام" },
        { image: { file: "offers-13", alt: "" }, caption: "لوحة مؤشرات" },
        { image: { file: "offers-07", alt: "" }, caption: "تطبيق عميل" },
        { image: { file: "offers-06", alt: "" }, caption: "تقارير وفواتير" },
        {
          image: { file: "offers-01", alt: "" },
          caption: "متابعة من الموبايل",
        },
      ],
      temporary: true,
      more: "شوف أعمالنا",
    },
    faq: {
      label: "أسئلتك",
      title: "أسئلة بتتسأل",
      highlight: "قبل ما نبدأ",
      entries: [
        {
          summary: "الموقع هيبقى ملكي؟",
          text: "أه. في التسليم بتستلم كل بيانات الدخول باسمك.",
        },
        {
          summary: "هشوف الشكل قبل البرمجة؟",
          text: "أه. بتشوف التصميم وتجربه وتعتمده، وبعدها نبدأ برمجة.",
        },
        {
          summary: "عندي موقع قديم، أرميه؟",
          text: "مش لازم. بنراجعه الأول، وساعات تعديل بسيط بيكفي.",
        },
        {
          summary: "بياخد وقت قد إيه؟",
          text: "الرد الآلي 7 أيام. والباقي بنكتبلك مدته في العرض بعد ما نعرف المطلوب.",
        },
      ],
    },
    end: {
      image: { file: "service-software-development-11", alt: "" },
      title: "سيب الدفتر",
      highlight: "وخد النظام",
      text: "ورينا الطلب عندك بيمشي إزاي النهارده، ونقولك في ساعة إيه اللي يتشال من إيدك.",
      links: [
        { href: "/contact", label: bookLabel },
        { href: company.whatsappUrl, label: "كلمنا على واتساب" },
      ],
      next: {
        href: "/services/consulting",
        icon: "growth",
        small: "الشغل نفسه مش مترتب؟",
        strong: "الاستشارات وتطوير الأعمال",
      },
    },
  },
);

export type SoftwareDevelopmentContent = typeof softwareDevelopment;
