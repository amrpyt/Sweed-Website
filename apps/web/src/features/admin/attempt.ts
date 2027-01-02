import "server-only";
import { ConvexError } from "convex/values";
import { isBackendConnected } from "@/lib/backend";

const ERRORS: Record<string, string> = {
  denied: "مالكش صلاحية للخطوة دي، أو الجلسة خلصت. ادخل تاني.",
  confirm: "اكتب كود جديد من تطبيق الأكواد الأول.",
  "last-owner": "ده آخر مالك. لازم يفضل مالك واحد على الأقل.",
  exists: "البريد ده له حساب بالفعل.",
  invalid: "راجع الاسم والبريد.",
  self: "ما ينفعش تعيد ضبط حسابك إنت من هنا.",
  "too-long": "الكلام أطول من المسموح.",
  stale:
    "حد تاني عدل نفس الصفحة وإنت فاتحها. انسخ كلامك، وافتح الصفحة من جديد.",
  months: "اكتب رقم من 1 لـ 120، أو سيبها فاضية.",
  window: "ما ينفعش يتبعت دلوقتي: الربط مقفول، أو العميل وقف الرسايل، أو عدى 24 ساعة على آخر رسالة منه.",
  nothing: "مفيش حاجة تتنشر.",
  slug: "اللينك حروف إنجليزي صغيرة وأرقام وشرطة بين الكلام، زي crm-system",
  "slug-taken": "في صفحة تانية بنفس اللينك. اكتب لينك تاني.",
  "many-articles": "وصلت لأكبر عدد مقالات جديدة، وهو 60.",
  "many-offer": "وصلت لأكبر عدد صفحات هبوط، وهو 40.",
  "many-services": "وصلت لأكبر عدد خدمات جديدة، وهو 30.",
};

/** أي خطوة في اللوحة: الغلطة بترجع بكلام مفهوم، ومن غير تفاصيل السيرفر. */
export async function attempt<T extends { error?: string }>(
  work: () => Promise<T>,
): Promise<T | { error: string }> {
  if (!isBackendConnected()) return { error: "القاعدة مش موصولة." };
  try {
    return await work();
  } catch (error) {
    const code = error instanceof ConvexError ? String(error.data) : "";
    return { error: ERRORS[code] ?? "الخطوة ما كملتش. جرب تاني." };
  }
}
