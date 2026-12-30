import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";

/**
 * تسليم الطلبات لحد ما نظام سويد يشتغل.
 *
 * الطلب بيتبعت لرابط واحد من SWEED_LEADS_ENDPOINT ومعاه كلمة تحقق من
 * SWEED_LEADS_SECRET. الموقع بيرد نجاح بس لو الرابط رجع ok: true. استضافة
 * Vercel مش بتحتفظ بالملفات، فمفيش أي حفظ على السيرفر في الإنتاج.
 */

export type LeadAnswers = {
  sec?: string;
  stg?: string;
  goal?: string;
  who?: string;
  need?: string;
};

export type Lead = {
  requestId: string;
  createdAt: string;
  name: string;
  phone: string;
  activity: string;
  city: string;
  serviceId?: string;
  packageId?: string;
  note?: string;
  consent: boolean;
  consentAt?: string;
  consentTextVersion: string;
  page: string;
  source: string;
  referrer?: string;
  utm?: {
    source?: string;
    medium?: string;
    campaign?: string;
    content?: string;
    term?: string;
  };
  qr?: string;
  answers?: LeadAnswers;
  extras?: Record<string, string>;
};

export type LeadDeliveryResult =
  | { status: "delivered"; requestId: string; repeated: boolean }
  | { status: "not-configured" }
  | { status: "failed" };

const requestIdAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const deliveryTimeoutMs = 15_000;
const answersTokenTtlMs = 30 * 60 * 1_000;

function getEndpoint() {
  return process.env.SWEED_LEADS_ENDPOINT?.trim() ?? "";
}

function getSecret() {
  return process.env.SWEED_LEADS_SECRET?.trim() ?? "";
}

export function isLeadDeliveryConfigured() {
  return Boolean(getEndpoint() && getSecret());
}

/** تاريخ الطلب بتوقيت القاهرة. */
export function cairoTimestamp(now: Date = new Date()): string {
  const offsetMinutes = 120; // Africa/Cairo, UTC+02:00
  const shifted = new Date(now.getTime() + offsetMinutes * 60_000);
  return `${shifted.toISOString().slice(0, 19)}+02:00`;
}

/** رقم الطلب: SW-YYMMDD وبعده 4 حروف وأرقام عشوائية. */
export function createRequestId(now: Date = new Date()): string {
  const shifted = new Date(now.getTime() + 120 * 60_000);
  const stamp = shifted.toISOString().slice(2, 10).replace(/-/g, "");
  let suffix = "";
  for (let index = 0; index < 4; index += 1) {
    suffix += requestIdAlphabet[randomInt(requestIdAlphabet.length)];
  }
  return `SW-${stamp}-${suffix}`;
}

/**
 * رمز موقع بـ HMAC بيرجع مع نجاح الطلب وصالح 30 دقيقة، عشان محدش يعدل
 * إجابات طلب غيره.
 */
export function signAnswersToken(requestId: string, expiresAt: number = Date.now() + answersTokenTtlMs) {
  const secret = getSecret();
  if (!secret) return "";

  const payload = `${requestId}.${expiresAt}`;
  const signature = createHmac("sha256", secret).update(payload).digest("base64url");
  return `${expiresAt}.${signature}`;
}

export function verifyAnswersToken(requestId: string, token: string, now: number = Date.now()) {
  const secret = getSecret();
  if (!secret || !token) return false;

  const separator = token.indexOf(".");
  if (separator < 1) return false;

  const expiresAt = Number(token.slice(0, separator));
  if (!Number.isFinite(expiresAt) || expiresAt < now) return false;

  const expected = createHmac("sha256", secret).update(`${requestId}.${expiresAt}`).digest("base64url");
  const provided = token.slice(separator + 1);
  if (provided.length !== expected.length) return false;

  return timingSafeEqual(Buffer.from(provided), Buffer.from(expected));
}

type Envelope = {
  secret: string;
  type: "lead" | "answers";
  lead: Lead;
};

async function postOnce(endpoint: string, envelope: Envelope) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(envelope),
    signal: AbortSignal.timeout(deliveryTimeoutMs),
    cache: "no-store",
  });

  if (!response.ok) return null;

  const body = (await response.json().catch(() => null)) as { ok?: boolean; repeated?: boolean } | null;
  if (!body || body.ok !== true) return null;

  return { repeated: body.repeated === true };
}

/** محاولة واحدة، وبعدها محاولة تانية بنفس requestId. */
async function deliver(type: Envelope["type"], lead: Lead): Promise<LeadDeliveryResult> {
  const endpoint = getEndpoint();
  const secret = getSecret();
  if (!endpoint || !secret) return { status: "not-configured" };

  const envelope: Envelope = { secret, type, lead };

  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const result = await postOnce(endpoint, envelope);
      if (result) {
        return { status: "delivered", requestId: lead.requestId, repeated: result.repeated };
      }
    } catch {
      // محاولة تانية بنفس requestId
    }
  }

  return { status: "failed" };
}

/** في بيئة التطوير بس: الطلب بيتكتب في .data/leads.jsonl المتجاهل من git. */
async function writeDevelopmentCopy(lead: Lead) {
  if (process.env.NODE_ENV === "production") return;

  const leadPath = path.join(process.cwd(), ".data", "leads.jsonl");
  await mkdir(path.dirname(leadPath), { recursive: true, mode: 0o700 });
  await appendFile(leadPath, `${JSON.stringify(lead)}\n`, { encoding: "utf8", mode: 0o600 });
}

export async function saveLead(lead: Lead): Promise<LeadDeliveryResult> {
  const result = await deliver("lead", lead);

  if (result.status === "not-configured") {
    await writeDevelopmentCopy(lead).catch(() => undefined);
  }

  return result;
}

export async function saveLeadAnswers(requestId: string, answers: LeadAnswers): Promise<LeadDeliveryResult> {
  return deliver("answers", {
    requestId,
    createdAt: cairoTimestamp(),
    name: "",
    phone: "",
    activity: "",
    city: "",
    consent: false,
    consentTextVersion: "",
    page: "",
    source: "answers",
    answers,
  });
}
