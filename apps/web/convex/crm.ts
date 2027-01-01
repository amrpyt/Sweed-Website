import type { Doc } from "./_generated/dataModel";

/**
 * شكل الطلب زي ما السي ار ام بيستقبله. العقد كامل في docs/crm-openapi.yaml، وأي تغيير هنا
 * لازم يتكتب هناك.
 */
export function crmEvent(row: Doc<"outbox">, request: Doc<"requests">) {
  const { need, pain, sec, stg, goal, who } = request;
  const event = {
    id: row._id,
    type: row.event ?? "request.created",
    occurredAt: new Date(row._creationTime).toISOString(),
    test: request.isTest,
    customer: { phone: request.phone, name: request.name, activity: request.activity },
    request: {
      number: request.number,
      form: request.form,
      status: request.status,
      createdAt: new Date(request.createdAt ?? request._creationTime).toISOString(),
      updatedAt: new Date(request.updatedAt).toISOString(),
      offer: request.offer,
      answers: { need, pain, sec, stg, goal, who },
      message: request.message,
    },
    appointment: request.date
      ? { date: request.date, hour: request.hour, place: request.place, confirmed: false }
      : undefined,
    consent: request.consent
      ? { at: new Date(request.consent.at).toISOString(), version: request.consent.version }
      : undefined,
    origin: { page: request.page, source: request.source, qr: request.qr, utm: request.utm },
  };
  return JSON.stringify(event);
}

const hex = (bytes: ArrayBuffer) => [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");

export async function hmac(secret: string, text: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, encoder.encode(text)));
}

/** التوقيع على الوقت والنص مع بعض، فمحدش يقدر يعيد إرسال طلب قديم بوقت جديد. */
export const crmHeaders = async (secret: string, body: string, id: string, now = Date.now()) => {
  const timestamp = String(Math.floor(now / 1000));
  return {
    "X-Sweed-Timestamp": timestamp,
    "X-Sweed-Signature": `v1=${await hmac(secret, `${timestamp}.${body}`)}`,
    "Idempotency-Key": id,
  };
};
