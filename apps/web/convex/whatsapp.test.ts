import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { api, internal } from "./_generated/api";
import { hmac } from "./crm";
import { join, owner, setup, totp, type T } from "./testing.setup";

const KEYS = {
  WHATSAPP_PHONE_ID: "1000",
  WHATSAPP_TOKEN: "token",
  WHATSAPP_APP_SECRET: "app-secret",
  WHATSAPP_VERIFY_TOKEN: "verify-me",
  WHATSAPP_LIVE: "true",
};
const CLIENT = "201000000000";
const HOUR = 60 * 60_000;

/** كل اللي خرج لواتساب. منصة ميتا نفسها ما بتتكلمش في الاختبار. */
let out: { to: string; text?: { body: string }; interactive?: { body: { text: string } } }[] = [];
let id = 0;
beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(Date.parse("2027-01-05T10:00:00Z"));
  out = [];
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    expect(url).toMatch(/^https:\/\/graph\.facebook\.com\/v[\d.]+\/1000\/messages$/);
    out.push(JSON.parse(String(init.body)));
    return Response.json({});
  });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const live = () => {
  const t = setup();
  Object.assign(process.env, KEYS);
  return t;
};
const said = () => out.map((message) => message.text?.body ?? message.interactive?.body.text);

async function hook(t: T, message: object, { secret = KEYS.WHATSAPP_APP_SECRET, number = "1000", key = `m${id++}` } = {}) {
  const body = JSON.stringify({
    entry: [{ changes: [{ value: { metadata: { phone_number_id: number }, messages: [{ id: key, from: CLIENT, ...message }] } }] }],
  });
  const response = await t.fetch("/whatsapp", {
    method: "POST",
    body,
    headers: { "x-hub-signature-256": `sha256=${await hmac(secret, body)}` },
  });
  await t.finishAllScheduledFunctions(vi.runAllTimers);
  return response.status;
}
const text = (body: string) => ({ type: "text", text: { body } });
const pick = (choice: string) => ({ type: "interactive", interactive: { list_reply: { id: choice } } });
const chats = (t: T) => t.run((ctx) => ctx.db.query("waChats").collect());

test("التفعيل والتوقيع: الرمز الغلط والتوقيع الغلط بيترفضوا ومفيش حاجة بتتسجل", async () => {
  const t = live();
  const verify = (token: string) => t.fetch(`/whatsapp?hub.mode=subscribe&hub.verify_token=${token}&hub.challenge=123`);
  expect([(await verify("verify-me")).status, await (await verify("verify-me")).text()]).toEqual([200, "123"]);
  expect((await verify("guess")).status).toBe(403);
  expect(await hook(t, text("سلام"), { secret: "guess" })).toBe(401);
  expect((await t.fetch("/whatsapp", { method: "POST", body: "{}" })).status).toBe(401);
  expect(await hook(t, text("سلام"), { number: "2000" })).toBe(200);
  expect([await chats(t), out]).toEqual([[], []]);
});

test("من غير كلمة التشغيل مفيش رسالة بتتسجل ولا بتطلع، حتى بكل المفاتيح", async () => {
  const t = live();
  process.env.WHATSAPP_LIVE = "false";
  expect(await hook(t, text("سلام"))).toBe(200);
  expect([await chats(t), out]).toEqual([[], []]);
});

test("الرحلة كاملة بتعمل طلب واحد وبتستنى حد من الفريق، والرسالة المكررة ما بتتعدش", async () => {
  const t = live();
  await hook(t, text("سلام"), { key: "same" });
  await hook(t, text("سلام"), { key: "same" });
  expect(out).toHaveLength(1);
  for (const choice of ["WM01:2", "WM04:2", "WM10:4", "WM11:0", "WM12:0", "WM13:0", "WM15:0"]) await hook(t, pick(choice));
  await hook(t, text("كريم"));
  await hook(t, pick("WM17:0"));
  expect(said().at(-1)).toMatch(/^تمام يا كريم، طلبك/);
  expect(await t.run((ctx) => ctx.db.query("requests").collect())).toMatchObject([
    { form: "whatsapp", name: "كريم", phone: `+${CLIENT}`, page: "/whatsapp", sec: { value: "محل أو مطعم أو خدمة" }, consent: { version: "whatsapp-1" } },
  ]);
  expect(await chats(t)).toMatchObject([{ waiting: "review" }]);
  const sent = out.length;
  await hook(t, text("ألو"));
  expect(out).toHaveLength(sent);
  expect(await chats(t)).toMatchObject([{ waiting: "review" }]);
});

test("وقف بتوقف، والتذكير مرة واحدة بعد ساعتين وفي مواعيد الشغل بس", async () => {
  const t = live();
  await hook(t, text("سلام"));
  const start = Date.parse("2027-01-05T10:00:00Z");
  vi.setSystemTime(start + HOUR);
  await t.mutation(internal.whatsapp.remind, {});
  vi.setSystemTime(start + 11 * HOUR);
  await t.mutation(internal.whatsapp.remind, {});
  expect(out).toHaveLength(1);
  vi.setSystemTime(start + 22.5 * HOUR);
  for (let i = 0; i < 2; i++) await t.mutation(internal.whatsapp.remind, {});
  await t.finishAllScheduledFunctions(vi.runAllTimers);
  expect(out).toHaveLength(2);

  await hook(t, text("وقف"));
  expect(await chats(t)).toMatchObject([{ stopped: true }]);
  expect((await chats(t))[0]!.remindAt).toBeUndefined();
});

test("رد الفريق: جوه 24 ساعة بس، وللي معاه صلاحية الطلبات بس، والمسح بيشيل المحادثة", async () => {
  const t = live();
  await hook(t, text("سلام"));
  const boss = await owner(t);
  const chat = (await chats(t))[0]!;
  vi.setSystemTime(Date.now() + 60_000);
  expect(await boss.as.action(api.staff.confirm, { code: await totp(boss.uri) })).toBe(true);
  const { link } = await boss.as.action(api.staff.invite, { email: "e@sweed.test", name: "محرر", role: "editor" });
  const editor = await join(t, link!, "e@sweed.test");
  await expect(editor.as.query(api.whatsapp.chats, {})).rejects.toThrow("denied");
  await expect(t.query(api.whatsapp.chats, {})).rejects.toThrow();
  out = [];
  await boss.as.mutation(api.whatsapp.teamReply, { id: chat._id, text: "أهلا بيك" });
  await t.finishAllScheduledFunctions(vi.runAllTimers);
  expect(said().at(-1)).toBe("أهلا بيك");
  await t.run((ctx) => ctx.db.patch("waChats", chat._id, { lastInboundAt: Date.now() - 24 * HOUR - 1 }));
  await expect(boss.as.mutation(api.whatsapp.teamReply, { id: chat._id, text: "متأخر" })).rejects.toThrow("window");
  const { requests, messages } = await boss.as.mutation(api.requests.exportCustomer, { phone: `+${CLIENT}` });
  expect([requests, messages.map(({ from }) => from)]).toEqual([[], ["client", "bot", "team"]]);
  await boss.as.mutation(api.requests.eraseCustomer, { phone: `+${CLIENT}` });
  expect(await chats(t)).toEqual([]);
  expect(await t.run((ctx) => ctx.db.query("waMessages").collect())).toEqual([]);
});
