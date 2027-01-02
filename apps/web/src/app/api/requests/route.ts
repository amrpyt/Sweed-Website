import { fetchMutation } from "convex/nextjs";
import { z } from "zod";
import { articles } from "@content/articles";
import { api } from "../../../../convex/_generated/api";
import type { OfferPage } from "@content/new-offer-pages";
import { CONSENT_VERSION, LANDING_CONSENT_VERSION, requestSchemaWith, shownDay, type RequestValues } from "@/features/requests/schema";
import { publishedArticles, publishedOfferPages, publishedServices } from "@/features/content/published";
import { backendUrl, isBackendConnected, serverKey } from "@/lib/backend";
import { isBookingLive } from "@/lib/booking-flag";
import { isHuman } from "@/lib/human-check";
import { reportTrouble } from "@/lib/report";
import { readJsonBody } from "@/lib/request-guards";
import { isSameOrigin, visitorMark } from "@/lib/server-request";
import { isSiteLaunched } from "@/lib/site-launch";

const MAX_BYTES = 16_384;
/** أقل وقت إنسان يقدر يملا فيه الفورم. */
const MIN_ELAPSED = 2_000;

const envelope = z.strictObject({ request: z.unknown(), website: z.string().max(200), elapsed: z.number(), human: z.string().max(4_000).optional(), articles: z.array(z.string().regex(/^[a-z0-9-]{1,60}$/)).max(20).default([]) });

const reply = (body: object, status: number) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

type Landing = Extract<RequestValues, { form: "landing" }>;

/** الكلام بيتسجل من صفحة العرض نفسها، مش من اللي المتصفح بعته. */
function landingRow({ n, t, pains, option }: Landing, { name, code, pains: shown, form }: OfferPage) {
  const marked = shown.items.filter(({ text }) => pains.includes(text)).map(({ text }) => text);
  const answer = form.options.find((text) => text === option);
  const message = [marked.length ? `علم على: ${marked.join("، ")}` : "", answer ? `${form.question} ${answer}` : ""].filter(Boolean).join("\n");
  return {
    form: "landing" as const,
    name: n,
    phone: t,
    offer: `${name}، ${code}`,
    message: message || undefined,
    consent: { at: Date.now(), version: LANDING_CONSENT_VERSION },
  };
}

function toRow(values: RequestValues, page?: OfferPage) {
  const { page: path, source, qr, utm } = values;
  const origin = { page: path, source: source || undefined, qr: qr || undefined, utm };
  if (values.form === "landing") return { ...landingRow(values, page!), ...origin };
  if (values.form === "offer")
    return { form: "offer" as const, name: values.n, phone: values.t, offer: values.o || undefined, ...origin };
  const { need, pain, sec, stg, goal, who, hour, place } = values;
  return {
    form: "booking" as const,
    name: values.n,
    phone: values.m,
    activity: values.a,
    message: values.msg || undefined,
    ...{ need, pain, sec, stg, goal, who, hour, place },
    date: values.day,
    day: shownDay(values.day),
    consent: { at: Date.now(), version: CONSENT_VERSION },
    ...origin,
  };
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return reply({ ok: false }, 403);
  const body = await readJsonBody(request, MAX_BYTES);
  if (!body.ok) return reply({ ok: false }, body.reason === "too-large" ? 413 : 400);

  const outer = envelope.safeParse(body.value);
  /* الخانة المخفية أو السرعة الزيادة بيرجعوا فشل عادي. مفيش رد نجاح على طلب ما اتحفظش. */
  if (!outer.success || outer.data.website || outer.data.elapsed < MIN_ELAPSED) return reply({ ok: false }, 400);

  /* المخفية مقبولة كمان: الزائر ممكن يكون فاتح الفورم من قبل ما تتخفي. */
  const services = await publishedServices().catch(() => []);
  const parsed = requestSchemaWith(services.map(({ name }) => name)).safeParse(outer.data.request);
  if (!parsed.success) return reply({ ok: false, field: String(parsed.error.issues[0]?.path[0] ?? "form") }, 422);

  const asked = parsed.data;
  /* المخفية واللي ميعادها خلص مقبولين، لنفس السبب. */
  const page = asked.form === "landing" ? (await publishedOfferPages().catch(() => [])).find(({ slug }) => slug === asked.offer) : undefined;
  if (asked.form === "landing" && !page) return reply({ ok: false, field: "offer" }, 422);

  if (!isBackendConnected()) return reply({ ok: false }, 503);
  if (!(await isHuman(outer.data.human))) return reply({ ok: false }, 403);

  const known = new Set([...articles, ...(await publishedArticles().catch(() => []))].map(({ slug }) => slug));
  const read = outer.data.articles.filter((slug) => known.has(slug));
  try {
    const result = await fetchMutation(
      api.requests.submit,
      {
        serverKey: serverKey(),
        visitor: visitorMark(request.headers),
        idempotencyKey: parsed.data.key,
        isTest: !isSiteLaunched() || process.env.VERCEL_ENV === "preview",
        exclusive: isBookingLive(),
        request: toRow(parsed.data, page),
        articles: read.length ? read : undefined,
      },
      { url: backendUrl() },
    );
    if (result.ok) return reply({ ok: true, number: result.number }, 201);
    return result.reason === "taken" ? reply({ ok: false, taken: true }, 409) : reply({ ok: false }, 429);
  } catch {
    console.error("requests: save failed");
    await reportTrouble("save");
    return reply({ ok: false }, 502);
  }
}
