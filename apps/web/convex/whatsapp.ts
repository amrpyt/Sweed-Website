import { ConvexError, v } from "convex/values";
import { isOpen, optionTitle, payloadFor, remindable, reminder, reply, summary, type Outgoing, type State } from "../src/features/whatsapp/engine";
import { address } from "../content/address";
import type { Doc, Id } from "./_generated/dataModel";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { httpAction, internalMutation, internalQuery, mutation, query } from "./_generated/server";
import { internal } from "./_generated/api";
import { audit, requireStaff } from "./access";
import { raiseAlert } from "./alerts";
import { hmac } from "./crm";
import { hit } from "./limits";
import { enqueue } from "./outbox";
import { announce, newNumber, takenHours } from "./requests";
import { env, isWhatsappLive } from "./services";

/**
 * استقبال رسايل المنصة الرسمية والرد بالمحرك. من غير WHATSAPP_LIVE مفيش رسالة بتتسجل ولا
 * بتطلع، والتجربة كلها من المحاكي في اللوحة.
 */

const HOUR = 60 * 60_000;
const DAY = 24 * HOUR;
const REMIND_AFTER = 2 * HOUR;

const findChat = (ctx: QueryCtx, phone: string) =>
  ctx.db
    .query("waChats")
    .withIndex("by_phone", (q) => q.eq("phone", phone))
    .unique();

const input = v.union(
  v.object({ type: v.literal("choice"), id: v.string() }),
  v.object({ type: v.literal("text"), text: v.string() }),
  v.object({ type: v.literal("media") }),
);

const shownDay = new Intl.DateTimeFormat("ar-EG-u-nu-latn", { weekday: "long", timeZone: "UTC" });
const hours: [string, string][] = [
  ["11:00 ص", "11 الصبح"],
  ["12:30 م", "12 ونص الضهر"],
  ["2:00 م", "2 الضهر"],
  ["4:00 م", "4 العصر"],
];

/** أقرب ميعادين فاضيين، من بكرة ولمدة أسبوعين، من غير الجمعة. */
async function freeSlots(ctx: QueryCtx, now: number) {
  const slots = [];
  for (let i = 1; i <= 14 && slots.length < 2; i++) {
    const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo" }).format(now + i * DAY);
    const noon = new Date(`${date}T12:00:00Z`);
    if (noon.getUTCDay() === 5) continue;
    const taken = await takenHours(ctx, date);
    for (const [hour, label] of hours)
      if (slots.length < 2 && !taken.includes(hour)) slots.push({ title: `${shownDay.format(noon)} ${label}`, date, hour });
  }
  return slots;
}

async function sendOut(ctx: MutationCtx, chat: { _id: Id<"waChats">; phone: string }, from: "bot" | "team", message: Outgoing) {
  const messageId = await ctx.db.insert("waMessages", {
    chatId: chat._id,
    from,
    text: message.link ? `${message.text}\n${message.link.url}` : message.text,
    payload: JSON.stringify(payloadFor(chat.phone.replace(/^\+/, ""), message)),
  });
  await enqueue(ctx, { channel: "whatsapp", template: "message", messageId });
}

/** الطلب الكامل بيتسجل مع طلبات الموقع بنفس الخانات. */
async function saveRequest(ctx: MutationCtx, phone: string, state: State, now: number) {
  const number = await newNumber(ctx, now);
  const { slot } = state;
  const places: Record<string, string> = { "أونلاين على زووم": "زووم", "في مقر سويد": "المقر", "تزورونا في مكاننا": "زيارة" };
  /* الميعاد ممكن يكون اتحجز من الموقع والعميل بيجاوب، فبيتسجل من غير ميعاد والفريق بيتفق معاه. */
  const free = slot && !(await takenHours(ctx, slot.date)).includes(slot.hour);
  const requestId = await ctx.db.insert("requests", {
    form: "whatsapp",
    name: state.name ?? "",
    phone,
    need: state.need ? { value: state.need, shown: state.need } : undefined,
    pain: state.detail ? { value: state.detail, shown: state.detail } : undefined,
    ...state.answers,
    message: state.typed.join("، ").slice(0, 400) || undefined,
    ...(free ? { date: slot.date, day: slot.title, hour: slot.hour, place: places[state.place ?? ""] } : {}),
    consent: state.consent ? { at: now, version: state.consent === "all" ? "whatsapp-1" : "whatsapp-1-this-request" } : undefined,
    page: "/whatsapp",
    source: state.page,
    number,
    idempotencyKey: `whatsapp:${number}`,
    isTest: false,
    status: "new",
    staffNote: "",
    updatedAt: now,
    searchText: [number, state.name, phone, phone.replace(/^\+20/, "0")].filter(Boolean).join(" "),
  });
  await announce(ctx, requestId);
  return requestId;
}

export const receive = internalMutation({
  args: { phone: v.string(), externalId: v.string(), input },
  handler: async (ctx, { phone, externalId, input: message }) => {
    if (!isWhatsappLive()) return null;
    const before = await ctx.db
      .query("waMessages")
      .withIndex("by_externalId", (q) => q.eq("externalId", externalId))
      .first();
    if (before || !(await hit(ctx, `whatsapp:${phone}`, 60, HOUR))) return null;

    const now = Date.now();
    const chat = await findChat(ctx, phone);
    /* بعد يوم سكوت المحادثة بتبدأ من الأول، إلا لو في حد من الفريق لسه ما ردش. */
    const stale = chat && !chat.waiting && now - chat.lastInboundAt > DAY;
    const state = chat && !stale ? (JSON.parse(chat.state) as State) : null;
    const result = reply(state, message, {
      now,
      site: env("SITE_URL").replace(/\/$/, ""),
      address,
      slots: await freeSlots(ctx, now),
    });
    const requestId = result.complete ? await saveRequest(ctx, phone, result.state, now) : chat?.requestId;
    const row = {
      phone,
      state: JSON.stringify(result.state),
      waiting: result.handover && result.handover !== "more" ? result.handover : result.state.at === "human" ? chat?.waiting : undefined,
      stopped: Boolean(result.state.stopped),
      lastInboundAt: now,
      remindAt: remindable(result.state) ? now + REMIND_AFTER : undefined,
      summary: summary(result.state, phone),
      requestId,
    };
    let chatId = chat?._id;
    if (chatId) await ctx.db.patch("waChats", chatId, row);
    else chatId = await ctx.db.insert("waChats", row);
    await ctx.db.insert("waMessages", {
      chatId,
      from: "client",
      externalId,
      text: message.type === "text" ? message.text.slice(0, 4000) : message.type === "media" ? "بعت ملف أو تسجيل" : optionTitle(state, message.id),
    });
    for (const item of result.send) await sendOut(ctx, { _id: chatId, phone }, "bot", item);
    if (row.waiting && row.waiting !== chat?.waiting) await raiseAlert(ctx, "whatsapp-waiting");
    return null;
  },
});

/** تذكير واحد بعد ساعتين، في مواعيد الشغل بس، وقبل ما نافذة الـ 24 ساعة تقفل. */
export const remind = internalMutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    if (!isWhatsappLive() || !isOpen(now)) return null;
    const quiet = await ctx.db
      .query("waChats")
      .withIndex("by_remindAt", (q) => q.gt("remindAt", 0).lte("remindAt", now))
      .take(50);
    for (const chat of quiet) {
      await ctx.db.patch("waChats", chat._id, { remindAt: undefined });
      if (now - chat.lastInboundAt < DAY - HOUR) await sendOut(ctx, chat, "bot", reminder());
    }
    return null;
  },
});

export const forDelivery = internalQuery({
  args: { id: v.id("waMessages") },
  handler: async (ctx, { id }) => {
    const message = await ctx.db.get("waMessages", id);
    const chat = message && (await ctx.db.get("waChats", message.chatId));
    return message?.payload && chat ? { payload: message.payload, lastInboundAt: chat.lastInboundAt } : null;
  },
});

/* ———— اللوحة ———— */

export const chats = query({
  args: {},
  handler: async (ctx) => {
    await requireStaff(ctx, ["requests"]);
    const recent = await ctx.db.query("waChats").withIndex("by_lastInboundAt").order("desc").take(100);
    return recent
      .map(({ _id, phone, waiting, stopped, lastInboundAt, summary: text }) => ({ _id, phone, waiting, stopped, lastInboundAt, summary: text }))
      .toSorted((a, b) => Number(Boolean(b.waiting)) - Number(Boolean(a.waiting)));
  },
});

export const chat = query({
  args: { phone: v.string() },
  handler: async (ctx, { phone }) => {
    await requireStaff(ctx, ["requests"]);
    const found = await findChat(ctx, phone);
    if (!found) return null;
    const messages = await ctx.db
      .query("waMessages")
      .withIndex("by_chatId", (q) => q.eq("chatId", found._id))
      .order("desc")
      .take(100);
    return {
      chat: found,
      messages: messages.toReversed().map(({ _id, _creationTime, from, text }) => ({ _id, at: _creationTime, from, text })),
    };
  },
});

async function openChat(ctx: MutationCtx, id: Id<"waChats">): Promise<Doc<"waChats">> {
  const found = await ctx.db.get("waChats", id);
  if (!found) throw new ConvexError("missing");
  return found;
}

/** رد من الفريق. بعد 24 ساعة من آخر رسالة للعميل المنصة نفسها بتمنع الرد الحر. */
export const teamReply = mutation({
  args: { id: v.id("waChats"), text: v.string() },
  handler: async (ctx, { id, text }) => {
    const staff = await requireStaff(ctx, ["requests"]);
    const found = await openChat(ctx, id);
    const words = text.trim();
    if (!words || words.length > 1000) throw new ConvexError("too-long");
    if (!isWhatsappLive() || found.stopped || Date.now() - found.lastInboundAt > DAY) throw new ConvexError("window");
    const state: State = { ...(JSON.parse(found.state) as State), at: "human" };
    await ctx.db.patch("waChats", id, { state: JSON.stringify(state), waiting: undefined, remindAt: undefined });
    await sendOut(ctx, found, "team", { text: words });
    await audit(ctx, staff, "whatsapp:reply");
    return null;
  },
});

/** الشخص خلص، والمساعد يرد على الرسالة الجاية من الأول. */
export const handBack = mutation({
  args: { id: v.id("waChats") },
  handler: async (ctx, { id }) => {
    const staff = await requireStaff(ctx, ["requests"]);
    const found = await openChat(ctx, id);
    const state: State = { ...(JSON.parse(found.state) as State), at: "end" };
    await ctx.db.patch("waChats", id, { state: JSON.stringify(state), waiting: undefined });
    await audit(ctx, staff, "whatsapp:done");
    return null;
  },
});

/** كلام المحادثة، لملف بيانات العميل. */
export async function chatLines(ctx: QueryCtx, phone: string) {
  const found = await findChat(ctx, phone);
  if (!found) return [];
  const messages = await ctx.db
    .query("waMessages")
    .withIndex("by_chatId", (q) => q.eq("chatId", found._id))
    .take(4000);
  return messages.map(({ _creationTime, from, text }) => ({ at: _creationTime, from, text }));
}

/** مسح محادثة العميل مع باقي بياناته. */
export async function eraseChat(ctx: MutationCtx, phone: string) {
  const found = await findChat(ctx, phone);
  if (!found) return;
  const messages = await ctx.db
    .query("waMessages")
    .withIndex("by_chatId", (q) => q.eq("chatId", found._id))
    .take(4000);
  for (const message of messages) {
    await ctx.db.delete("waMessages", message._id);
  }
  await ctx.db.delete("waChats", found._id);
}

/* ———— المنصة الرسمية ———— */

const same = (a: string, b: string) => {
  let difference = a.length ^ b.length;
  for (let i = 0; i < b.length; i++) difference |= (a.charCodeAt(i) || 0) ^ b.charCodeAt(i);
  return difference === 0;
};

/** خطوة التفعيل مرة واحدة من حساب ميتا. */
export const verify = httpAction(async (_, request) => {
  const params = new URL(request.url).searchParams;
  const token = env("WHATSAPP_VERIFY_TOKEN");
  const challenge = params.get("hub.challenge") ?? "";
  const right = token && params.get("hub.mode") === "subscribe" && same(params.get("hub.verify_token") ?? "", token);
  return right && /^\d{1,40}$/.test(challenge)
    ? new Response(challenge, { headers: { "Content-Type": "text/plain" } })
    : new Response(null, { status: 403 });
});

type Incoming = {
  id?: string;
  from?: string;
  type?: string;
  text?: { body?: string };
  interactive?: { button_reply?: { id?: string }; list_reply?: { id?: string } };
};
type Hook = { entry?: { changes?: { value?: { metadata?: { phone_number_id?: string }; messages?: Incoming[] } }[] }[] };

export const webhook = httpAction(async (ctx, request) => {
  const secret = env("WHATSAPP_APP_SECRET");
  const body = await request.text();
  const signature = request.headers.get("x-hub-signature-256") ?? "";
  if (!secret || body.length > 1_000_000 || !same(signature, `sha256=${await hmac(secret, body)}`))
    return new Response(null, { status: 401 });

  let hook: Hook;
  try {
    hook = JSON.parse(body) as Hook;
  } catch {
    return new Response(null, { status: 400 });
  }
  const values = (hook.entry ?? []).flatMap(({ changes }) => (changes ?? []).map(({ value }) => value));
  for (const value of values) {
    if (value?.metadata?.phone_number_id !== env("WHATSAPP_PHONE_ID")) continue;
    for (const message of value.messages ?? []) {
      const choice = message.interactive?.button_reply?.id ?? message.interactive?.list_reply?.id;
      if (!message.id || !/^\d{8,15}$/.test(message.from ?? "") || message.type === "reaction") continue;
      await ctx.runMutation(internal.whatsapp.receive, {
        phone: `+${message.from}`,
        externalId: message.id,
        input: choice
          ? { type: "choice", id: choice }
          : message.type === "text" && message.text?.body
            ? { type: "text", text: message.text.body }
            : { type: "media" },
      });
    }
  }
  return new Response(null, { status: 200 });
});
