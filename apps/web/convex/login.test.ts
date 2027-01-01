import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { api, internal } from "./_generated/api";
import { Browser, join, owner, PASSWORD, request, SERVER_KEY, setup, totp } from "./testing.setup";

beforeEach(() => void vi.useFakeTimers({ toFake: ["Date"] }));
afterEach(() => void vi.useRealTimers());

const page = { paginationOpts: { numItems: 10, cursor: null } };
const later = (ms: number) => vi.setSystemTime(Date.now() + ms);

test("التسجيل المفتوح مقفول", async () => {
  const t = setup();
  const answer = await new Browser(t).post("/sign-up/email", { email: "x@sweed.test", name: "x", password: PASSWORD });
  expect(answer.status).toBeGreaterThanOrEqual(400);
});

test("من غير الخطوة التانية مفيش وصول لأي طلب، وبعدها بيفتح", async () => {
  const t = setup();
  const { as } = await owner(t, async (before) => {
    expect(await before.query(api.staff.me, {})).toMatchObject({ role: "owner", twoFactor: false });
    await expect(before.query(api.requests.list, page)).rejects.toThrow("denied");
  });
  expect((await as.query(api.requests.list, page)).page).toEqual([]);
});

test("الدخول بعد كده بيطلب الكود، والكود الغلط بيترفض، وكود الاسترجاع بيشتغل مرة واحدة", async () => {
  const t = setup();
  const { uri, backupCodes } = await owner(t);
  const email = "owner@sweed.test";

  const second = new Browser(t);
  expect((await second.post("/sign-in/email", { email, password: PASSWORD })).body).toMatchObject({ twoFactorRedirect: true });
  expect(await second.identity()).toBeNull();
  expect((await second.post("/two-factor/verify-totp", { code: "000000" })).status).toBe(401);
  expect(await second.identity()).toBeNull();
  later(60_000);
  expect((await second.post("/two-factor/verify-totp", { code: await totp(uri) })).status).toBe(200);
  expect(await (await second.identity())!.query(api.staff.me, {})).toMatchObject({ role: "owner", twoFactor: true });

  const third = new Browser(t);
  await third.post("/sign-in/email", { email, password: PASSWORD });
  expect((await third.post("/two-factor/verify-backup-code", { code: backupCodes[0] })).status).toBe(200);
  const fourth = new Browser(t);
  await fourth.post("/sign-in/email", { email, password: PASSWORD });
  expect((await fourth.post("/two-factor/verify-backup-code", { code: backupCodes[0] })).status).toBe(401);
});

test("5 أكواد غلط بتقفل الخطوة التانية، حتى بالكود الصح", async () => {
  const t = setup();
  const { uri } = await owner(t);
  later(60_000);
  const sign = async (ip: string) => {
    const browser = new Browser(t, ip);
    await browser.post("/sign-in/email", { email: "owner@sweed.test", password: PASSWORD });
    return browser;
  };
  for (let i = 0; i < 5; i++)
    await (await sign(`198.51.100.${i}`)).post("/two-factor/verify-totp", { code: "000000" });
  const right = await (await sign("198.51.100.9")).post("/two-factor/verify-totp", { code: await totp(uri) });
  expect(right.status).toBeGreaterThanOrEqual(400);
});

test("5 محاولات غلط بتقفل البريد 15 دقيقة، حتى بكلمة السر الصح", async () => {
  const t = setup();
  await owner(t);
  const email = "owner@sweed.test";
  for (let i = 0; i < 5; i++)
    expect((await new Browser(t, `198.51.100.${i}`).post("/sign-in/email", { email, password: "wrong-wrong-wrong" })).status).toBe(401);
  const locked = await new Browser(t, "198.51.100.9").post("/sign-in/email", { email, password: PASSWORD });
  expect(locked).toMatchObject({ status: 429, body: { code: "LOCKED" } });
  later(16 * 60_000);
  expect((await new Browser(t).post("/sign-in/email", { email, password: PASSWORD })).status).toBe(200);
});

test("الدعوة لمرة واحدة، وبتخلص بعد 3 أيام، ومحتاجة مفتاح السيرفر", async () => {
  const t = setup();
  const link = await t.action(internal.staff.firstOwner, { email: "a@sweed.test", name: "أول مالك" });
  const token = link.split("#")[1]!;
  const accept = (serverKey: string) => t.action(api.staff.acceptInvite, { serverKey, token, password: PASSWORD });
  await expect(accept("wrong")).rejects.toThrow("denied");
  later(4 * 24 * 60 * 60_000);
  expect(await accept(SERVER_KEY)).toEqual({ ok: false, reason: "invite" });
  const fresh = await t.action(internal.staff.firstOwner, { email: "a@sweed.test", name: "أول مالك" });
  await join(t, fresh, "a@sweed.test");
  await expect(join(t, fresh, "a@sweed.test")).rejects.toThrow("invite");
  await expect(t.action(internal.staff.firstOwner, { email: "b@sweed.test", name: "تاني" })).rejects.toThrow("owner-exists");
});

test("المحرر ما بيفتحش الطلبات، ومسؤول الطلبات ما بيفتحش المحتوى ولا الموظفين", async () => {
  const t = setup();
  const boss = await owner(t);
  await expect(
    boss.as.action(api.staff.invite, { email: "e@sweed.test", name: "محرر", role: "editor" }),
  ).rejects.toThrow("confirm");
  later(60_000);
  expect(await boss.as.action(api.staff.confirm, { code: "000000" })).toBe(false);
  expect(await boss.as.action(api.staff.confirm, { code: await totp(boss.uri) })).toBe(true);
  const invited = async (email: string, role: "editor" | "requests") => {
    const { link } = await boss.as.action(api.staff.invite, { email, name: "موظف", role });
    return (await join(t, link!, email)).as;
  };
  const editor = await invited("e@sweed.test", "editor");
  const clerk = await invited("r@sweed.test", "requests");

  await expect(editor.query(api.requests.list, page)).rejects.toThrow("denied");
  await expect(editor.query(api.stats.rows, { ...page, from: 0 })).rejects.toThrow("denied");
  await expect(editor.query(api.staff.list, {})).rejects.toThrow("denied");
  await expect(clerk.query(api.staff.list, {})).rejects.toThrow("denied");
  await expect(clerk.query(api.staff.log, {})).rejects.toThrow("denied");
  await expect(clerk.mutation(api.requests.eraseCustomer, { phone: "+201000000000" })).rejects.toThrow("denied");
  expect((await clerk.query(api.requests.list, page)).page).toEqual([]);
  expect((await clerk.query(api.stats.rows, { ...page, from: 0 })).page).toEqual([]);

  const people = await boss.as.query(api.staff.list, {});
  const id = (email: string) => people.find((person) => person.email === email)!._id;
  await boss.as.mutation(api.staff.change, { id: id("r@sweed.test"), active: false });
  await expect(clerk.query(api.requests.list, page)).rejects.toThrow("denied");
  await expect(boss.as.mutation(api.staff.change, { id: id("owner@sweed.test"), role: "editor" })).rejects.toThrow("last-owner");
  expect((await boss.as.query(api.staff.log, {})).map((row) => row.action)).toContain("staff:stopped");
});

test("فتح صفحات كتير ورا بعض ما بيطردش الموظف", async () => {
  const t = setup();
  const { browser } = await owner(t);
  for (let i = 0; i < 40; i++) expect(await browser.identity()).not.toBeNull();
});

test("الخروج من كل الأجهزة بيقفل الجلسات القديمة فورا", async () => {
  const t = setup();
  const { browser, as } = await owner(t);
  expect((await browser.post("/revoke-sessions", {})).status).toBe(200);
  await expect(as.query(api.requests.list, page)).rejects.toThrow("denied");
});

test("طلب الدخول من موقع تاني بيترفض", async () => {
  const t = setup();
  const { browser } = await owner(t);
  expect((await browser.post("/revoke-sessions", {}, "https://evil.test")).status).toBe(403);
});

test("الدخول على عنوان القاعدة مباشرة من غير سيرفر الموقع مقفول", async () => {
  const t = setup();
  await owner(t);
  const direct = new Browser(t);
  direct.gateway = {};
  const answer = await direct.post("/sign-in/email", { email: "owner@sweed.test", password: PASSWORD });
  expect(answer.status).toBeGreaterThanOrEqual(400);
  expect(direct.cookies.size).toBe(0);
});

test("اللي ضاع موبايله: حسابه وجلساته القديمة بيقفلوا، ونفس دوره بيرجع بدعوة جديدة", async () => {
  const t = setup();
  const boss = await owner(t);
  later(60_000);
  await boss.as.action(api.staff.confirm, { code: await totp(boss.uri) });
  const { link } = await boss.as.action(api.staff.invite, { email: "r@sweed.test", name: "موظف", role: "requests" });
  const clerk = await join(t, link!, "r@sweed.test");
  const people = await boss.as.query(api.staff.list, {});
  const again = await boss.as.action(api.staff.reset, { id: people.find((p) => p.email === "r@sweed.test")!._id });
  await expect(clerk.as.query(api.requests.list, page)).rejects.toThrow("denied");
  later(60_000);
  const back = await join(t, again.link!, "r@sweed.test");
  expect(await back.as.query(api.staff.me, {})).toMatchObject({ role: "requests", twoFactor: true });
  expect(await boss.as.query(api.staff.list, {})).toHaveLength(2);
});

test("التأكيد بيخلص بعد 5 دقايق، والمسح بيشيل كل بيانات العميل", async () => {
  const t = setup();
  const { as, uri } = await owner(t);
  await t.mutation(api.requests.submit, {
    serverKey: SERVER_KEY, visitor: "v", idempotencyKey: "k", isTest: true, exclusive: false, request: request(),
  });
  const phone = "+201000000000";
  await expect(as.mutation(api.requests.eraseCustomer, { phone })).rejects.toThrow("confirm");
  later(60_000);
  expect(await as.action(api.staff.confirm, { code: await totp(uri) })).toBe(true);
  later(6 * 60_000);
  await expect(as.mutation(api.requests.eraseCustomer, { phone })).rejects.toThrow("confirm");
  expect(await as.action(api.staff.confirm, { code: await totp(uri) })).toBe(true);
  expect(await as.mutation(api.requests.eraseCustomer, { phone })).toBe(1);
  expect(await t.run(async (ctx) => [await ctx.db.query("requests").collect(), await ctx.db.query("outbox").collect()])).toEqual([[], []]);
});
