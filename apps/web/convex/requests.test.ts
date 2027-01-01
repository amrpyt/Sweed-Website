import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { api, internal } from "./_generated/api";
import { plainCell } from "./delivery";
import { requestEmail } from "./emails";
import { request, SERVER_KEY, setup, type T } from "./testing.setup";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const submit = (t: T, key: string, change: object = {}, visitor = key, exclusive = false, isTest = true) =>
  t.mutation(api.requests.submit, {
    serverKey: SERVER_KEY,
    visitor,
    idempotencyKey: key,
    isTest,
    exclusive,
    request: request(change),
  });

const rows = (t: T) => t.run((ctx) => ctx.db.query("outbox").collect());
const settle = (t: T) => t.finishAllScheduledFunctions(vi.runAllTimers);

test("الطلب بيتسجل برقم، والتكرار بيرجع نفس الرقم من غير سطر جديد", async () => {
  const t = setup();
  const first = await submit(t, "same");
  expect(first).toMatchObject({ ok: true, number: expect.stringMatching(/^SW-\d{6}-[A-Z2-9]{4}$/) });
  expect(await submit(t, "same")).toEqual(first);
  expect(await t.run((ctx) => ctx.db.query("requests").collect())).toHaveLength(1);
});

test("من غير مفتاح السيرفر محدش يقدر يسجل طلب من بره الموقع", async () => {
  const t = setup();
  await expect(
    t.mutation(api.requests.submit, {
      serverKey: "guess", visitor: "v", idempotencyKey: "k", isTest: false, exclusive: false, request: request(),
    }),
  ).rejects.toThrow("denied");
});

test("رابع طلب من نفس الرقم في 6 ساعات بيترفض، وبعدها بيعدي", async () => {
  const t = setup();
  for (const key of ["1", "2", "3"]) expect((await submit(t, key)).ok).toBe(true);
  expect((await submit(t, "4")).ok).toBe(false);
  vi.setSystemTime(Date.now() + 6 * 60 * 60_000 + 1);
  expect((await submit(t, "5")).ok).toBe(true);
});

test("تاسع طلب من نفس الزائر بيترفض", async () => {
  const t = setup();
  for (let i = 0; i < 8; i++) expect((await submit(t, `k${i}`, { phone: `+20100000000${i}` }, "one")).ok).toBe(true);
  expect((await submit(t, "k9", { phone: "+201000000009" }, "one")).ok).toBe(false);
});

test("من غير مفاتيح: الإيميل تجربة والشيت مقفول، ومفيش أي اتصال بره", async () => {
  const t = setup();
  const fetcher = vi.fn();
  vi.stubGlobal("fetch", fetcher);
  await submit(t, "a");
  await settle(t);
  expect((await rows(t)).map((row) => [row.channel, row.status])).toEqual([["email", "sandbox"], ["sheet", "off"]]);
  expect(fetcher).not.toHaveBeenCalled();
});

test("فشل الإيميل ما بيضيعش الطلب: بيعيد المحاولة، وبعد آخر واحدة بيطلع تنبيه واحد", async () => {
  const t = setup();
  Object.assign(process.env, { EMAIL_API_KEY: "test", EMAIL_FROM: "a@sweed.test", LEADS_NOTIFY_EMAIL: "b@sweed.test" });
  const fetcher = vi.fn(async () => new Response("no", { status: 500 }));
  vi.stubGlobal("fetch", fetcher);
  expect((await submit(t, "a")).ok).toBe(true);
  await settle(t);
  expect((await rows(t))[0]).toMatchObject({ status: "waiting", attempts: 1, lastError: "http-500" });
  for (let i = 0; i < 6; i++) {
    vi.setSystemTime(Date.now() + 25 * 60 * 60_000);
    await t.action(internal.delivery.run, {});
  }
  expect((await rows(t))[0]).toMatchObject({ status: "failed", attempts: 7 });
  expect(await t.run((ctx) => ctx.db.query("requests").collect())).toHaveLength(1);
  expect(await t.run((ctx) => ctx.db.query("alerts").collect())).toMatchObject([{ kind: "delivery-failed", count: 1 }]);
});

test("الإيميل الناجح بيتبعت مرة واحدة حتى لو الطابور اشتغل تاني", async () => {
  const t = setup();
  Object.assign(process.env, { EMAIL_API_KEY: "test", EMAIL_FROM: "a@sweed.test", LEADS_NOTIFY_EMAIL: "b@sweed.test" });
  const fetcher = vi.fn(async () => Response.json({ id: "1" }));
  vi.stubGlobal("fetch", fetcher);
  await submit(t, "a");
  await settle(t);
  await t.action(internal.delivery.run, {});
  expect(fetcher).toHaveBeenCalledTimes(1);
});

test("نسخة الشيت: المعادلات بتتكتب كنص، ومن غير ملاحظات الموظف ولا مفاتيح داخلية", async () => {
  const t = setup();
  Object.assign(process.env, { SWEED_LEADS_ENDPOINT: "https://sheet.test/x", SWEED_LEADS_SECRET: "s" });
  const sent: { lead: Record<string, unknown> }[] = [];
  vi.stubGlobal("fetch", async (_: string, init: RequestInit) => {
    sent.push(JSON.parse(String(init.body)));
    return Response.json({ ok: true });
  });
  await submit(t, "a", { name: "=IMPORTXML(1)" });
  await settle(t);
  expect(sent[0]!.lead).toMatchObject({ name: "'=IMPORTXML(1)", phone: "'+201000000000" });
  expect(Object.keys(sent[0]!.lead)).not.toEqual(expect.arrayContaining(["staffNote"]));
  expect(sent[0]!.lead.idempotencyKey).toBeUndefined();
  for (const text of ["=1", "+1", "-1", "@a", " =1"]) expect(plainCell(text)).toBe(`'${text}`);
  expect(plainCell("كلام عادي")).toBe("كلام عادي");
});

test("كود مكتوب في أي خانة بيطلع في الإيميل نص عادي", async () => {
  const t = setup();
  const attack = '<img src=x onerror="alert(1)">';
  await submit(t, "a", { name: attack, activity: attack, message: attack, offer: attack });
  const saved = await t.run((ctx) => ctx.db.query("requests").first());
  expect(requestEmail(saved!).html).not.toContain("<img");
});

test("لما التقويم يتوصل، الميعاد الواحد ما بيتحجزش لاتنين", async () => {
  const t = setup();
  const slot = { form: "booking", date: "2027-01-03", hour: "2:00 م" };
  const book = (key: string, change: object = {}) =>
    submit(t, key, { ...slot, phone: `+20100000000${key}`, ...change }, key, true, false);
  expect((await book("1")).ok).toBe(true);
  expect(await book("2")).toEqual({ ok: false, reason: "taken" });
  expect((await book("3", { hour: "4:00 م" })).ok).toBe(true);
  expect(await t.query(api.requests.busyHours, { serverKey: SERVER_KEY, date: slot.date })).toEqual(["2:00 م", "4:00 م"]);
});
