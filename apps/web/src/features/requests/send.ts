import { readArticles } from "@/features/analytics/reads";
import { track } from "@/features/analytics/track";
import { humanToken } from "./human";
import type { RequestInput } from "./schema";
import { requestWhatsappLink } from "./whatsapp";

export const FAILED_MESSAGE = "الطلب ما وصلش، جرب تاني أو كلمنا واتساب";

export type SendResult =
  | { ok: true; number: string }
  | { ok: false; field?: string; taken?: boolean; whatsapp: string };

/**
 * بيبعت الطلب. النجاح بيرجع بس لو السيرفر رد برقم طلب محفوظ، وأي حاجة غير كده فشل ومعاه
 * لينك واتساب. المفتاح key بييجي من request-key.ts.
 */
export async function sendRequest(
  request: RequestInput,
  form: { openedAt: number; website: string },
): Promise<SendResult> {
  const failed = { ok: false as const, whatsapp: requestWhatsappLink(request) };
  try {
    const human = await humanToken();
    const response = await fetch("/api/requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ request, website: form.website, elapsed: Date.now() - form.openedAt, human, articles: readArticles() }),
      signal: AbortSignal.timeout(20_000),
    });
    const body = (await response.json()) as { number?: unknown; field?: string; taken?: boolean };
    if (response.status === 201 && typeof body.number === "string") {
      track("lead_saved");
      return { ok: true, number: body.number };
    }
    return { ...failed, field: body.field, taken: body.taken };
  } catch {
    return failed;
  }
}
