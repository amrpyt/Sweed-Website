import { NextRequest, NextResponse } from "next/server";
import { leadAnswersSchema } from "@/features/lead-form/lead-schema";
import {
  isLeadDeliveryConfigured,
  saveLeadAnswers,
  verifyAnswersToken,
  type LeadAnswers,
} from "@/features/contact-leads/server/contact-lead-store";
import { getClientKey, readJsonBody, SlidingWindowRateLimiter } from "@/lib/request-guards";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const maxBodyBytes = 8_192;

const answersRateLimiter = new SlidingWindowRateLimiter({
  maxRequests: 12,
  windowMs: 10 * 60 * 1_000,
});

function jsonResponse(body: unknown, init?: ResponseInit) {
  const response = NextResponse.json(body, init);
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export async function POST(request: NextRequest) {
  const rateLimit = answersRateLimiter.check(getClientKey(request.headers));
  if (rateLimit.limited) {
    return jsonResponse({ ok: false }, { status: 429, headers: { "Retry-After": String(rateLimit.retryAfterSeconds) } });
  }

  const parsedBody = await readJsonBody(request, maxBodyBytes);
  if (!parsedBody.ok) return jsonResponse({ ok: false }, { status: 400 });

  const parsed = leadAnswersSchema.safeParse(parsedBody.value);
  if (!parsed.success) return jsonResponse({ ok: false }, { status: 422 });

  const { requestId, token, answers } = parsed.data;

  // الرمز الموقع بيثبت إن الإجابات بتاعة نفس الطلب، وصالح 30 دقيقة بس.
  if (!verifyAnswersToken(requestId, token)) {
    return jsonResponse({ ok: false }, { status: 403 });
  }

  if (!isLeadDeliveryConfigured()) {
    return jsonResponse({ ok: false }, { status: 503 });
  }

  const result = await saveLeadAnswers(requestId, answers as LeadAnswers);

  return result.status === "delivered"
    ? jsonResponse({ ok: true }, { status: 200 })
    : jsonResponse({ ok: false }, { status: 502 });
}
