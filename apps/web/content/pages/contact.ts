import { editable } from "../editable";
import { company } from "../company";

type Said = { label: string; letter: string };
type Option = Said & { icon: string } & (
    object | { packages: Said[] } | { other: true } | { slug: string }
  );
type Question = {
  key: "need" | "pain" | "sec" | "stg" | "goal" | "who";
  title: string;
  note: string;
  options: Option[];
};

export const contact = editable("pages/contact", {
  hero: {
    ariaLabel: "مكانك في الموقع",
    link: "الرئيسية",
    strong: "اتصل بنا",
    title: "كلمنا بالطريقة",
    highlight: "اللي تريحك",
    text: "مكالمة أو رسالة أو جواب. المهم تحكيلنا مشروعك محتاج إيه.",
    ways: {
      whatsapp: {
        href: company.whatsappUrl,
        strong: "ابعت على واتساب",
        small: "01068274662",
      },
      call: {
        href: company.phoneUrl,
        strong: "مكالمة تليفون",
        small: "01068274662",
      },
      book: {
        href: "#booking",
        strong: "احجز جلسة",
        highlight: "التشخيص",
        small: "دقيقتين بس",
      },
    },
    label: "مواعيدنا من السبت للخميس، 10 الصبح لـ 7 بالليل",
    open: "إحنا موجودين دلوقتي، ولحد 7 بالليل",
  },
  booking: {
    label: "جلسة التشخيص",
    title: "احجز جلسة",
    highlight: "التشخيص",
    text: "8 خطوات سهلة، وإجاباتك بتتكتب لوحدها في الجواب.",
    stepWord: "الخطوة",
    stepsOf: "من 8",
    /*
     * label الكلام الظاهر، وletter الكلام اللي بيتكتب في الجواب. الأسماء الظاهرة لازم
     * تفضل زي booking-fields.json بالحرف، لأن السيرفر بيراجع عليها.
     */
    questions: [
      {
        key: "need",
        title: "محتاج إيه؟",
        note: "اختار الأقرب، ولو مش متأكد سيبها علينا.",
        options: [
          {
            label: "تأسيس براند كامل",
            icon: "rocket",
            letter: "تأسيس براندي",
            packages: [
              { label: "الأساس", letter: "تأسيس براندي بباقة الأساس" },
              { label: "المتكاملة", letter: "تأسيس براندي بالباقة المتكاملة" },
              { label: "الشاملة", letter: "تأسيس براندي بالباقة الشاملة" },
              {
                label: "لسه مش عارف",
                letter: "تأسيس براندي، ومش عارف أنهي باقة",
              },
            ],
          },
          { label: "تسويق شهري", icon: "megaphone", letter: "تسويق شهري" },
          {
            label: "استشارات وتطوير أعمال",
            icon: "growth",
            letter: "استشارات وتطوير أعمال",
          },
          { label: "دعاية ولوحات", icon: "billboard", letter: "دعاية ولوحات" },
          { label: "برمجة", icon: "gear", letter: "برمجة" },
          {
            label: "مش عارف، محتاج تشخيص",
            icon: "beam",
            letter: "حد يشخصلي المشكلة",
          },
        ],
      },
      {
        key: "pain",
        title: "إيه أكتر حاجة تعباك دلوقتي؟",
        note: "عشان نبدأ الجلسة منها.",
        options: [
          { label: "المبيعات", icon: "pie", letter: "المبيعات" },
          {
            label: "محتاج عملاء جداد",
            icon: "team",
            letter: "إني محتاج عملاء جداد",
          },
          { label: "شكل البراند", icon: "eye", letter: "شكل البراند" },
          { label: "الفريق والتنظيم", icon: "plan", letter: "الفريق والتنظيم" },
          { label: "حاجة تانية", icon: "chat", letter: "", other: true },
        ],
      },
      {
        key: "sec",
        title: "مشروعك بيشتغل في إيه؟",
        note: "",
        options: [
          { label: "مصنع أو ورشة إنتاج", icon: "factory", letter: "مصنع" },
          {
            label: "عقارات، تطوير أو تسويق",
            icon: "key",
            letter: "في العقارات",
          },
          { label: "نشاط زراعي", icon: "flower", letter: "نشاط زراعي" },
          { label: "محل أو متجر", icon: "briefcase", letter: "محل" },
          { label: "مطعم أو كافيه", icon: "coffee", letter: "مطعم" },
          { label: "شركة خدمات", icon: "consultant", letter: "شركة خدمات" },
          { label: "حاجة تانية", icon: "chat", letter: "", other: true },
        ],
      },
      {
        key: "stg",
        title: "مشروعك وصل لحد إيه؟",
        note: "",
        options: [
          {
            label: "بيبيع من أكتر من سنة",
            icon: "summit",
            letter: "بيبيع من أكتر من سنة",
          },
          {
            label: "شغال من أقل من سنة",
            icon: "checklist",
            letter: "شغال من أقل من سنة",
          },
          { label: "لسه بيجهز أو فكرة", icon: "idea", letter: "لسه بيجهز" },
          { label: "حاجة تانية", icon: "chat", letter: "", other: true },
        ],
      },
      {
        key: "goal",
        title: "عايز توصل بيه لإيه بعد 3 لـ 5 سنين؟",
        note: "",
        options: [
          {
            label: "فروع أو توسع أو رقم مبيعات محدد",
            icon: "target",
            letter: "يتوسع ويوصل لرقم محدد",
          },
          {
            label: "يكبر عن دلوقتي، من غير رقم محدد",
            icon: "growth",
            letter: "يكبر عن دلوقتي",
          },
          { label: "لسه ما حددتش", icon: "hourglass", letter: "نحدد هدفه سوا" },
          { label: "حاجة تانية", icon: "chat", letter: "", other: true },
        ],
      },
      {
        key: "who",
        title: "مين بياخد القرار النهائي في التعاقد؟",
        note: "عشان اللي بياخد القرار يحضر الجلسة معانا.",
        options: [
          { label: "أنا", icon: "compassRose", letter: "عندي أنا" },
          {
            label: "أنا وشريكي، وهيحضر الجلسة",
            icon: "rings",
            letter: "عندي أنا وشريكي، وهيحضر معايا",
          },
          {
            label: "حد تاني، ومش هيحضر",
            icon: "consultant",
            letter: "عند حد تاني",
          },
          { label: "حاجة تانية", icon: "chat", letter: "", other: true },
        ],
      },
    ] as Question[],
    packageTitle: "أنهي باقة أقرب ليك؟",
    otherLabel: "اكتبها بكلامك",
    details: {
      title: "نكلم مين؟",
      note: "هنستخدم رقمك في طلبك بس.",
      n: { label: "اسمك", placeholder: "اكتب اسمك" },
      m: { label: "رقم الواتساب", placeholder: "01xxxxxxxxx" },
      a: { label: "النشاط ومكانه", placeholder: "زي مطعم في مدينة السادات" },
      msg: {
        label: "حابب تضيف حاجة؟",
        placeholder: "سطر أو اتنين، ولو مفيش سيبها فاضية",
      },
    },
    time: {
      title: "يناسبك امتى؟",
      note: "ده ميعاد مبدئي، وهنأكده معاك على الواتساب.",
      day: "اليوم",
      dayWord: "يوم",
      hour: "الساعة",
      hourWord: "الساعة",
      hours: [
        { value: "11:00 ص", label: "11 الصبح" },
        { value: "12:30 م", label: "12 ونص الضهر" },
        { value: "2:00 م", label: "2 الضهر" },
        { value: "4:00 م", label: "4 العصر" },
      ],
      place: "المكان",
      places: [
        { value: "المقر", letter: "في مقر سويد", label: "في مقر سويد" },
        {
          value: "زووم",
          letter: "أونلاين على زووم",
          label: "أونلاين على زووم",
        },
        {
          value: "زيارة",
          letter: "وتزورونا في مكاننا",
          label: "تزورونا في مكاننا",
        },
      ],
      agree: "موافق أستقبل رسايل من سويد بخصوص طلبي.",
      privacy: "سياسة الخصوصية",
    },
    back: "رجوع",
    next: "التالي",
    send: "ابعت الجواب",
    sending: "بنبعت الجواب",
    errors: {
      choice: "اختار إجابة الأول",
      pack: "اختار الباقة الأقرب ليك",
      other: "اكتبها في كلمتين",
      name: "اكتب اسمك",
      phone: "اكتب رقم صح، 11 رقم وبيبدأ بـ 010 أو 011 أو 012 أو 015",
      activity: "اكتب نشاطك ومكانه",
      day: "اختار اليوم",
      hour: "اختار الساعة",
      place: "اختار المكان",
      agree: "محتاجين موافقتك عشان نقدر نكلمك",
      taken: "الميعاد ده اتحجز، اختار ساعة تانية",
    },
    letter: {
      ariaLabel: "جوابك",
      stamp: "سويد",
      hello: "أهلا يا فريق سويد،",
      me: "أنا",
      project: "، ومشروعي",
      stage: "المشروع",
      goal: "، ونفسي",
      pain: "أكتر حاجة تعباني",
      need: "، ومحتاج",
      decision: "قرار التعاقد",
      time: "يناسبني",
      end: "مستني ردكم",
    },
    sentTitle: "جوابك في الطريق",
    sentNote: "هنكلمك على الواتساب في مواعيد الشغل ونأكد معاك الميعاد.",
    number: "رقم الطلب",
    again: "اكتب جواب جديد",
    whatsapp: "كلمنا واتساب",
  },
  after: {
    label: "بعد ما تبعت",
    title: "هيحصل",
    highlight: "إيه؟",
    items: [
      {
        strong: "نكلمك ونأكد الميعاد",
        text: "على الواتساب، وفي مواعيد الشغل.",
      },
      {
        strong: "نقعد ساعة",
        text: "مع استشاري خبرته 17 سنة، من غير كلام بيع.",
      },
      { strong: "تستلم ملخص مكتوب", text: "وضعك، وأهم 3 مشاكل، وهتبدأ بإيه." },
    ],
  },
  office: {
    label: "مكاننا",
    title: "تعالى اشرب",
    highlight: "قهوة معانا",
    strong: "سويد",
    label2: "مول بيراميدز",
    href: "https://www.google.com/maps/search/?api=1&query=%D9%85%D9%88%D9%84%20%D8%A8%D9%8A%D8%B1%D8%A7%D9%85%D9%8A%D8%AF%D8%B2%20%D9%85%D8%AF%D9%8A%D9%86%D8%A9%20%D8%A7%D9%84%D8%B3%D8%A7%D8%AF%D8%A7%D8%AA",
    link: "افتح المكان على الخريطة",
    blocks: [
      { strong: "العنوان", label: company.address },
      { strong: "المواعيد", label: company.hours },
    ],
    links: [
      { href: company.phoneUrl, strong: "مكالمات وواتساب", em: "01068274662" },
      ...(company.emailConfirmed
        ? [{ href: company.emailUrl, strong: "الإيميل", em: company.email }]
        : []),
    ],
    strong2: "تابعنا",
  },
});

export type ContactContent = typeof contact;
