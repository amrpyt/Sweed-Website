import "server-only";

import { headers } from "next/headers";

/**
 * T14-5 N10: الدخول بحساب لكل شخص، مش كلمة سر مشتركة.
 *
 * اللوحة بتتحط ورا بوابة الاستضافة (Vercel Access أو مزود هوية)، وهي
 * اللي بتتأكد من الشخص وبتمرر هويته في هيدر. الصفحة بتقرا الهيدر ده
 * وبس، فمفيش كلمة سر في الكود ولا في المتصفح.
 *
 * ولو مفيش هوية، الصفحة بتقفل، وكمان كل ميوتيشن في convex/cms.ts
 * بترفض لوحدها لأن ctx.auth.getUserIdentity() بيرجع null. التأكيد
 * مرتين عن قصد: البوابة ممكن تتشال بالغلط، والسيرفر لأ.
 */

const identityHeaders = ["x-sweed-editor", "x-vercel-user-email", "x-forwarded-email"] as const;

export async function getSignedInEditor() {
  const store = await headers();

  for (const name of identityHeaders) {
    const value = store.get(name)?.trim();
    if (value) return value;
  }

  return null;
}
