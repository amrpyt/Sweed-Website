import { someOf } from "../content/cues";
import { shell } from "../content/shell";

/**
 * الفرق بين كلام النسخة المعتمدة الأولى والموقع، وكل سطر فيه اتغير بقرار من صاحب المشروع.
 * القيمة الفاضية سطر اتشال. أي كلام تاني لازم يفضل بالحرف.
 */
const changes: Record<string, string[]> = {
  /* رسالة الفيديو بقت بتقول الحقيقة، إنه لسه بيتجهز. */
  "الفيديو التعريفي بيشتغل هنا في الموقع نفسه": [shell.videoPending],
  /* T14-8 بند 19: اسم واحد للجلسة، ومجانية علامة جنبه. */
  "احجز جلستك المجانية": ["احجز جلسة التشخيص", "مجانية"],
  /* T14-8 بند 23: الإيميل مستخبي لحد ما يبقى فيه إيميل رسمي. */
  بريد: [],
  "info@sweed.com": [],
};

export const afterReview = (lines: string[]) =>
  lines.flatMap((line) => changes[line] ?? [line]);

/** سطور اتضافت بقرار من صاحب المشروع بعد الاعتماد. T14-8 بند 15. */
export const isAdded = (line: string) => line === someOf.text;
