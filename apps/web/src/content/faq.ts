/**
 * §8.11: الأسئلة الشائعة. المصدر الوحيد لكل صفحة بتعرض أسئلة، بدل
 * faqGroups في content/local-data.ts اللي كان فيه كلام للمبرمجين.
 * الكلام مكتوب زي ما هو في البرومت، من غير أي تغيير.
 */

export type FaqGroupId = "session" | "work" | "packages" | "place";

export type FaqItem = {
  readonly group: FaqGroupId;
  readonly question: string;
  readonly answer: string;
};

export const faqGroupLabels: Readonly<Record<FaqGroupId, string>> = {
  session: "الجلسة",
  work: "الشغل",
  packages: "الباقات",
  place: "المكان",
};

export const faqItems: readonly FaqItem[] = [
  {
    group: "session",
    question: "هعمل إيه في جلسة التشخيص؟",
    answer:
      "هتحكي عن مشروعك ساعة، وإحنا بنسمع ونسأل. وتطلع عارف وصلت لحد إيه، وأهم 3 حاجات معطلاك، وتبدأ بإيه",
  },
  {
    group: "session",
    question: "أونلاين ولا لازم آجي؟",
    answer: "زي ما يريحك. على زووم من مكانك، أو تنورنا في السادات",
  },
  {
    group: "session",
    question: "أجهز إيه؟",
    answer: "ولا حاجة. ولو عندك أرقام مبيعات أو صور من شغلك هاتها، الملخص هيطلع أدق",
  },
  {
    group: "session",
    question: "لازم أشتغل معاكم بعدها؟",
    answer: "خالص. الملخص بتاعك، وتقدر تشتغل بيه لوحدك",
  },
  {
    group: "session",
    question: "ينفع شريكي يحضر؟",
    answer: "ده أحسن كمان، تسمعوا نفس الكلام وتقرروا أسرع",
  },
  {
    group: "work",
    question: "هياخد وقت قد إيه؟",
    answer: "باقات التأسيس من 45 يوم لـ 6 شهور حسب الخدمات. ومن أول يوم معاك جدول مكتوب",
  },
  {
    group: "work",
    question: "هتعامل مع مين؟",
    answer: "شخص واحد ماسك مشروعك من أوله لآخره، ومعاه فريق كامل",
  },
  {
    group: "work",
    question: "هعرف خلصتوا إيه إزاي؟",
    answer: "كل خميس هتوصلك رسالة: خلصنا إيه، وشغالين على إيه، ومحتاجين منك إيه",
  },
  {
    group: "work",
    question: "ولو الشغل مش عاجبني؟",
    answer:
      "عندك جولات تعديل في كل مرحلة، ومش بنكمل غير لما توافق. ولو الغلط مننا التعديل من غير أي تكلفة",
  },
  {
    group: "work",
    question: "هتحتاجوا مني إيه؟",
    answer: "ساعة في الأول، وترد على شوية أسئلة، وتوافق على كل مرحلة في وقتها",
  },
  {
    group: "work",
    question: "في عقد؟",
    answer: "أيوه، وفيه كل حاجة مكتوبة: الشغل والمدة والمبالغ والتزام كل طرف",
  },
  {
    group: "packages",
    question: "إيه الفرق بين الباقات؟",
    answer:
      "الأساس لمشروع لسه بيبدأ. المتكاملة لمشروع شغال وعايز شكل كامل وأدوات بيع. الشاملة لشركة عايزة كل حاجة تتظبط مرة واحدة",
  },
  {
    group: "packages",
    question: "أبدأ صغير وأكبر بعدين؟",
    answer: "أيوه، وبنكمل على اللي اتعمل من غير ما تدفع على حاجة مرتين",
  },
  {
    group: "packages",
    question: "أزود حاجة على الباقة؟",
    answer: "أيوه، وبنقولك تكلفتها قبلها ونستنى موافقتك",
  },
  {
    group: "packages",
    question: "محتاج حاجة واحدة بس؟",
    answer: "ينفع. ولو شايفين إن في حاجة قبلها ناقصة وهتضيع فلوسك هنقولك، والقرار قرارك",
  },
  {
    group: "packages",
    question: "بكام؟",
    answer: "بعد الجلسة بيوصلك عرض مكتوب بكل بند على قد اللي محتاجه بس",
  },
  {
    group: "place",
    question: "بتشتغلوا برة السادات؟",
    answer:
      "أيوه، في أكتوبر وزايد والقاهرة الجديدة والعاصمة والشروق والرحاب، وأونلاين مع أي مكان في مصر ودول الخليج",
  },
  {
    group: "place",
    question: "بتردوا إمتى؟",
    answer:
      "من السبت للخميس، من 10 الصبح لحد 7 بالليل. ولو كلمتنا برة المواعيد إنت أول واحد بنرد عليه الصبح",
  },
];

export function getFaqByGroup(group: FaqGroupId): readonly FaqItem[] {
  return faqItems.filter((item) => item.group === group);
}
