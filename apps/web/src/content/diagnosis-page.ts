/** T14-5 القسم 8.10: كلام صفحة جلسة التشخيص، مكتوب بالحرف. */

export const diagnosisHero = {
  title: "ساعة واحدة، وتعرف إيه اللي واقف في شغلك",
  lead: "مع محمد سويد أو استشاري من الفريق، أونلاين أو في المقر.",
} as const;

export const diagnosisOutcome = {
  title: "هتطلع من الجلسة ومعاك ورقة",
  highlight: "ومعاك ورقة",
  points: [
    "وضعك النهارده",
    "أهم 3 حاجات معطلاك",
    "تبدأ بإيه الأول",
    "ملخص مكتوب في نفس اليوم",
  ],
} as const;

export const diagnosisProcess = {
  title: "الجلسة بتمشي إزاي",
  steps: ["إنت بتحكي وإحنا بنسمع", "نبص على الأرقام سوا", "نتفق على أول خطوة"],
} as const;

export const diagnosisFaq = {
  title: "بتسأل نفسك دلوقتي",
} as const;

/** الخانتين الزيادة على الفورم الموحد، والاتنين اختياري. */
export const diagnosisForm = {
  placeLabel: "أونلاين ولا في المقر",
  placeOptions: ["أونلاين", "في المقر"],
  timeLabel: "أنسب يوم ووقت ليك",
  timeHint: "من السبت للخميس، من 10 الصبح لحد 7 بالليل",
  note: "ده طلب ميعاد، وهنأكدهولك بنفسنا.",
} as const;
