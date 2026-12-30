import { NextRequest, NextResponse } from "next/server";
import { CONSENT_TEXT_VERSION, leadFormSchema, toStoredPhone } from "@/features/lead-form/lead-schema";
import {
  cairoTimestamp,
  createRequestId,
  isLeadDeliveryConfigured,
  saveLead,
  signAnswersToken,
  type Lead,
} from "@/features/contact-leads/server/contact-lead-store";
import { getCatalog } from "@/content/catalog";
import { getClientKey, readJsonBody, SlidingWindowRateLimiter } from "@/lib/request-guards";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const maxBodyBytes = 16_384;

/** 8 طلبات كل 10 دقايق لكل زائر. الحد التاني لكل رقم موبايل بيتحسب جوه السكريبت. */
const contactRateLimiter = new SlidingWindowRateLimiter({
  maxRequests: 8,
  windowMs: 10 * 60 * 1_000,
});

function jsonResponse(body: unknown, init?: ResponseInit) {
  const response = NextResponse.json(body, init);
  response.headers.set("Cache-Control", "no-store");
  return response;
}

const packageIds = new Set([
  ...getCatalog().brandPackages.map((item) => item.id),
  ...getCatalog().monthlyPackages.map((item) => item.id),
]);
const serviceIds = new Set(getCatalog().services.map((item) => item.id));

export async function POST(request: NextRequest) {
  const rateLimit = contactRateLimiter.check(getClientKey(request.headers));
  if (rateLimit.limited) {
    // الزائر بيشوف رسالة الفشل ومعاها واتساب، زي أي فشل في التسليم.
    return jsonResponse(
      { ok: false, errors: { form: "delivery-failed" } },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfterSeconds) } },
    );
  }

  const parsedBody = await readJsonBody(request, maxBodyBytes);
  if (!parsedBody.ok) {
    return jsonResponse(
      { ok: false, errors: { form: "تعذر قراءة بيانات الطلب" } },
      { status: parsedBody.reason === "too-large" ? 413 : 400 },
    );
  }

  const parsed = leadFormSchema.safeParse(parsedBody.value);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      if (!errors[field]) errors[field] = issue.message;
    }
    return jsonResponse({ ok: false, errors }, { status: 422 });
  }

  const values = parsed.data;

  // الخانة المخفية: لو اتملت يرجع رد نجاح عادي وما يتحفظش حاجة.
  if (values.website?.trim()) {
    return jsonResponse({ ok: true, requestId: createRequestId() }, { status: 201 });
  }

  if (!isLeadDeliveryConfigured()) {
    return jsonResponse({ ok: false, errors: { form: "delivery-not-configured" } }, { status: 503 });
  }

  const selected = values.service?.trim() ?? "";
  const now = new Date();
  const lead: Lead = {
    requestId: createRequestId(now),
    createdAt: cairoTimestamp(now),
    name: values.name,
    phone: toStoredPhone(values.phone),
    activity: values.activity,
    city: values.city,
    serviceId: serviceIds.has(selected) ? selected : undefined,
    packageId: packageIds.has(selected) ? selected : undefined,
    note: values.note || undefined,
    consent: values.consent === true,
    consentAt: values.consent === true ? cairoTimestamp(now) : undefined,
    consentTextVersion: CONSENT_TEXT_VERSION,
    page: values.page?.split("?")[0] || "/",
    source: values.source || "unknown",
    referrer: values.referrer || undefined,
    utm: values.utm,
    qr: values.qr || undefined,
    extras: values.extras,
  };

  const result = await saveLead(lead);

  if (result.status === "delivered") {
    return jsonResponse(
      {
        ok: true,
        requestId: result.requestId,
        repeated: result.repeated,
        answersToken: signAnswersToken(result.requestId),
      },
      { status: 201 },
    );
  }

  if (result.status === "not-configured") {
    return jsonResponse({ ok: false, errors: { form: "delivery-not-configured" } }, { status: 503 });
  }

  return jsonResponse({ ok: false, errors: { form: "delivery-failed" } }, { status: 502 });
}
