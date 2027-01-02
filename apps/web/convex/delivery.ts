import { internal } from "./_generated/api";
import type { Doc } from "./_generated/dataModel";
import { internalAction } from "./_generated/server";
import { crmEvent, crmHeaders } from "./crm";
import { alertEmail, requestEmail } from "./emails";
import { env, isCrmConnected, isSheetConnected, isWhatsappLive } from "./services";

const TIMEOUT = 15_000;

class DeliveryError extends Error {}

async function post(url: string, body: string, headers: Record<string, string> = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body,
    redirect: "error",
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!response.ok) throw new DeliveryError(`http-${response.status}`);
  return response;
}

/** من غير مفتاح الإيميل، الرسالة بتتعلم إنها تجربة، والطلب نفسه محفوظ في اللوحة. */
export async function sendEmail(
  message: { to: string; subject: string; html: string; text: string },
  key: string,
): Promise<"sent" | "sandbox"> {
  const apiKey = env("EMAIL_API_KEY");
  const from = env("EMAIL_FROM");
  if (!apiKey || !from || !message.to) return "sandbox";
  await post(
    "https://api.resend.com/emails",
    JSON.stringify({ from, to: [message.to], subject: message.subject, html: message.html, text: message.text }),
    { Authorization: `Bearer ${apiKey}`, "Idempotency-Key": key },
  );
  return "sent";
}

/** أي خلية بتبدأ بعلامة معادلة بتتكتب كنص، عشان الشيت ما ينفذهاش. */
export const plainCell = (value: string) => (/^[\s]*[=+\-@\t\r]/.test(value) ? `'${value}` : value);

/** سكريبت جوجل بيرد بتحويل لعنوان تاني عنده، فهو الوحيد اللي التحويل مسموح له. */
async function postSheet(body: object) {
  const response = await fetch(env("SWEED_LEADS_ENDPOINT"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT),
  });
  if (!response.ok) throw new DeliveryError(`http-${response.status}`);
  return response;
}

async function sendToSheet(request: Doc<"requests">): Promise<"sent" | "off"> {
  if (!isSheetConnected()) return "off";
  const { _id, _creationTime, idempotencyKey, searchText, staffNote, updatedAt, ...fields } = request;
  void [_id, idempotencyKey, searchText, staffNote, updatedAt];
  const lead = JSON.parse(JSON.stringify(fields), (_, value: unknown) =>
    typeof value === "string" ? plainCell(value) : value,
  ) as object;
  const response = await postSheet({
    secret: env("SWEED_LEADS_SECRET"),
    type: "request",
    lead: { ...lead, requestId: request.number, createdAt: new Date(request.createdAt ?? _creationTime).toISOString() },
  });
  const answer = (await response.json().catch(() => null)) as { ok?: boolean } | null;
  if (answer?.ok !== true) throw new DeliveryError("refused");
  return "sent";
}

async function sendToCrm(row: Doc<"outbox">, request: Doc<"requests">): Promise<"sent" | "off"> {
  if (!isCrmConnected()) return "off";
  const body = crmEvent(row, request);
  const url = `${env("CRM_BASE_URL").replace(/\/+$/, "")}/events/requests`;
  await post(url, body, await crmHeaders(env("CRM_SIGNING_SECRET"), body, row._id));
  return "sent";
}

/** رد واتساب الحر مسموح لمدة 24 ساعة من آخر رسالة للعميل بس. */
const WINDOW = 24 * 60 * 60_000;

async function sendWhatsapp({ payload, lastInboundAt }: { payload: string; lastInboundAt: number }): Promise<"sent" | "off"> {
  if (!isWhatsappLive()) return "off";
  if (Date.now() - lastInboundAt >= WINDOW) throw new DeliveryError("window");
  await post(`https://graph.facebook.com/v23.0/${encodeURIComponent(env("WHATSAPP_PHONE_ID"))}/messages`, payload, {
    Authorization: `Bearer ${env("WHATSAPP_TOKEN")}`,
  });
  return "sent";
}

export const run = internalAction({
  args: {},
  handler: async (ctx) => {
    const rows: Doc<"outbox">[] = await ctx.runMutation(internal.outbox.claim, {});
    for (const row of rows) {
      try {
        let result: "sent" | "sandbox" | "off" = "off";
        const request = row.requestId
          ? await ctx.runQuery(internal.requests.forDelivery, { id: row.requestId })
          : null;
        if (row.template === "alert" && row.alertId) {
          const alert = await ctx.runQuery(internal.alertsList.forDelivery, { id: row.alertId });
          if (alert) result = await sendEmail({ to: env("LEADS_NOTIFY_EMAIL"), ...alertEmail(alert.kind) }, row._id);
        } else if (request && row.channel === "email") {
          result = await sendEmail({ to: env("LEADS_NOTIFY_EMAIL"), ...requestEmail(request) }, row._id);
        } else if (row.messageId) {
          const message = await ctx.runQuery(internal.whatsapp.forDelivery, { id: row.messageId });
          if (message) result = await sendWhatsapp(message);
        } else if (request && row.channel === "crm") result = await sendToCrm(row, request);
        else if (request) result = await sendToSheet(request);
        await ctx.runMutation(internal.outbox.finish, { id: row._id, result });
      } catch (error) {
        /* الاسم بس، من غير نص الخطأ، لأنه ممكن يكون شايل بيانات. */
        const code = error instanceof DeliveryError ? error.message : error instanceof Error ? error.name : "unknown";
        await ctx.runMutation(internal.outbox.finish, { id: row._id, result: "error", error: code });
      }
    }
    return null;
  },
});
