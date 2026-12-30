/**
 * أسئلة ما بعد الإرسال. الصيغة المعتمدة في مخطط النظام يوم 30 ديسمبر 2026،
 * ومكتوبة بالحرف. موجودة في ملف لوحدها لأن الصياغة ممكن تتعدل من نظام سويد.
 *
 * الموقع ما بيحسبش أي نقط ولا تقييم. ده شغل النظام.
 */

export const OTHER_OPTION = "حاجة تانية";
export const OTHER_MAX_LENGTH = 200;

export type QualificationKey = "sec" | "stg" | "goal" | "who" | "need";

export type QualificationQuestion = {
  readonly key: QualificationKey;
  readonly question: string;
  readonly options: readonly string[];
};

export const qualificationIntro = "أسئلة سريعة تخلي أول مكالمة أفيد ليك";

export const qualificationQuestions: readonly QualificationQuestion[] = [
  {
    key: "sec",
    question: "مشروعك بيشتغل في إيه؟",
    options: [
      "مصنع أو ورشة إنتاج",
      "تطوير أو تسويق عقاري",
      "نشاط زراعي",
      "محل أو مطعم أو خدمة",
      OTHER_OPTION,
    ],
  },
  {
    key: "stg",
    question: "المشروع وصل لحد إيه دلوقتي؟",
    options: [
      "بيبيع من أكتر من سنة",
      "شغال من أقل من سنة",
      "لسه بيجهز أو فكرة",
      OTHER_OPTION,
    ],
  },
  {
    key: "goal",
    question: "تحب توصل بمشروعك لإيه بعد 3 لـ 5 سنين؟",
    options: [
      "فروع أو توسع أو رقم مبيعات محدد",
      "أكبر من دلوقتي من غير رقم",
      "لسه مش محدد",
      OTHER_OPTION,
    ],
  },
  {
    key: "who",
    question: "قرار التعاقد عند مين؟",
    options: [
      "أنا",
      "أنا وشريك وهيحضر الجلسة",
      "حد تاني مش هيحضر",
      OTHER_OPTION,
    ],
  },
  {
    key: "need",
    question: "أكتر حاجة تعباك دلوقتي؟",
    options: [
      "المبيعات",
      "عملاء جداد",
      "شكل البراند",
      "الفريق والتنظيم",
      OTHER_OPTION,
    ],
  },
];

/** سطر الترشيح اللي بيظهر بعد الإجابات، N2. */
export const qualificationClosing = "والقرار بعد ما نقعد سوا";

export function getRecommendationLine(answers: {
  readonly stg?: string;
  readonly goal?: string;
}): string {
  const stage = answers.stg ?? "";
  const goal = answers.goal ?? "";
  const hasNumberGoal = goal === "فروع أو توسع أو رقم مبيعات محدد";

  if (stage === "لسه بيجهز أو فكرة") {
    return "شوف باقة الأساس، تبدأ صح من غير ما تصرف كتير";
  }

  if (stage === "شغال من أقل من سنة") {
    return hasNumberGoal
      ? "شوف باقة المتكاملة، شكل كامل وأدوات بيع"
      : "ابدأ بجلسة التشخيص، ونعرف إيه اللي واقف";
  }

  if (stage === "بيبيع من أكتر من سنة") {
    return hasNumberGoal
      ? "شوف باقة الشاملة، أو اطلب جلسة مع المؤسس لو عندك أكتر من فرع"
      : "شوف دراسة المشروع والسوق";
  }

  return "هنكلمك ونفهم منك أكتر";
}
