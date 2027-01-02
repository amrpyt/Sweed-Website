import { paginationOptsValidator } from "convex/server";
import { ConvexError, v } from "convex/values";
import type { Id } from "./_generated/dataModel";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { internalQuery, mutation, query } from "./_generated/server";
import { audit, requireConfirmed, requireStaff } from "./access";
import { raiseAlert } from "./alerts";
import { add } from "./articles";
import { hit } from "./limits";
import { enqueue } from "./outbox";
import { requireServer } from "./serverKey";
import { eraseRequest } from "./settings";
import { chatLines, eraseChat } from "./whatsapp";
import { requestFields, requestStatus } from "./schema";

const MINUTE = 60_000;
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** SW-YYMMDD-XXXX بتاريخ القاهرة. */
export async function newNumber(ctx: MutationCtx, now: number) {
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", dateStyle: "short" })
    .format(now)
    .replaceAll("-", "")
    .slice(2);
  for (;;) {
    const tail = Array.from({ length: 4 }, () => ALPHABET[Math.floor(Math.random() * ALPHABET.length)]).join("");
    const number = `SW-${day}-${tail}`;
    const taken = await ctx.db
      .query("requests")
      .withIndex("by_number", (q) => q.eq("number", number))
      .first();
    if (!taken) return number;
  }
}

/** كل طلب جديد بيروح للإيميل والشيت والسي ار ام. */
export async function announce(ctx: MutationCtx, requestId: Id<"requests">) {
  await enqueue(ctx, { channel: "email", template: "request", requestId });
  await enqueue(ctx, { channel: "sheet", template: "request", requestId });
  await enqueue(ctx, { channel: "crm", template: "request", event: "request.created", requestId });
}

/** الساعات المحجوزة في يوم. الطلب المقفول وطلب التجربة ما بيحجزوش ميعاد. */
export async function takenHours(ctx: QueryCtx, date: string) {
  const booked = await ctx.db
    .query("requests")
    .withIndex("by_date_and_hour", (q) => q.eq("date", date))
    .take(200);
  return booked.filter((row) => row.status !== "closed" && !row.isTest).map((row) => row.hour ?? "");
}

export const busyHours = query({
  args: { serverKey: v.string(), date: v.string() },
  handler: async (ctx, { serverKey, date }) => {
    requireServer(serverKey);
    return await takenHours(ctx, date);
  },
});

/** التسجيل والطابور في عملية واحدة: يا الاتنين اتحفظوا، يا ولا حاجة. */
export const submit = mutation({
  args: {
    serverKey: v.string(),
    /** بصمة الزائر للحد بس، بتتمسح مع انتهاء الحد، وما بتتحفظش مع الطلب. */
    visitor: v.string(),
    idempotencyKey: v.string(),
    isTest: v.boolean(),
    /** لما التقويم الحقيقي يتوصل: الميعاد الواحد لعميل واحد. */
    exclusive: v.boolean(),
    request: v.object(requestFields),
    /** المقالات اللي اتقرت في نفس الزيارة. بتتعد وبس، وما بتتسجلش مع الطلب. */
    articles: v.optional(v.array(v.string())),
  },
  handler: async (ctx, { serverKey, visitor, idempotencyKey, isTest, exclusive, request, articles = [] }) => {
    requireServer(serverKey);

    const before = await ctx.db
      .query("requests")
      .withIndex("by_idempotencyKey", (q) => q.eq("idempotencyKey", idempotencyKey))
      .unique();
    if (before) return { ok: true as const, number: before.number };

    const allowed =
      (await hit(ctx, `visitor:${visitor}`, 8, 10 * MINUTE)) &&
      (await hit(ctx, `phone:${request.phone}`, 3, 6 * 60 * MINUTE));
    if (!allowed) return { ok: false as const, reason: "limit" as const };
    if (exclusive && request.date && (await takenHours(ctx, request.date)).includes(request.hour ?? ""))
      return { ok: false as const, reason: "taken" as const };
    if (!(await hit(ctx, "requests:all", 60, 60 * MINUTE))) await raiseAlert(ctx, "many-requests");

    const now = Date.now();
    const number = await newNumber(ctx, now);
    const requestId = await ctx.db.insert("requests", {
      ...request,
      number,
      idempotencyKey,
      isTest,
      status: "new",
      staffNote: "",
      updatedAt: now,
      searchText: [number, request.name, request.phone, request.phone.replace(/^\+20/, "0"), request.activity]
        .filter(Boolean)
        .join(" "),
    });
    await announce(ctx, requestId);
    if (!isTest) for (const slug of new Set(articles.slice(0, 20))) await add(ctx, slug, "requests");
    return { ok: true as const, number };
  },
});

export const list = query({
  args: {
    paginationOpts: paginationOptsValidator,
    status: v.optional(requestStatus),
    search: v.optional(v.string()),
    /** الخدمة بالاسم اللي العميل اختاره في الفورم. */
    need: v.optional(v.string()),
  },
  handler: async (ctx, { paginationOpts, status, search, need }) => {
    await requireStaff(ctx, ["requests"]);
    const words = search?.trim();
    if (words)
      return await ctx.db
        .query("requests")
        .withSearchIndex("search_text", (q) => {
          const found = q.search("searchText", words);
          const inStatus = status ? found.eq("status", status) : found;
          return need ? inStatus.eq("need.shown", need) : inStatus;
        })
        .paginate(paginationOpts);
    if (need && status)
      return await ctx.db
        .query("requests")
        .withIndex("by_need_and_status", (q) => q.eq("need.shown", need).eq("status", status))
        .order("desc")
        .paginate(paginationOpts);
    if (need)
      return await ctx.db
        .query("requests")
        .withIndex("by_need", (q) => q.eq("need.shown", need))
        .order("desc")
        .paginate(paginationOpts);
    if (status)
      return await ctx.db
        .query("requests")
        .withIndex("by_status", (q) => q.eq("status", status))
        .order("desc")
        .paginate(paginationOpts);
    return await ctx.db.query("requests").order("desc").paginate(paginationOpts);
  },
});

export const get = query({
  args: { number: v.string() },
  handler: async (ctx, { number }) => {
    await requireStaff(ctx, ["requests"]);
    const request = await ctx.db
      .query("requests")
      .withIndex("by_number", (q) => q.eq("number", number))
      .unique();
    if (!request) return null;
    const deliveries = await ctx.db
      .query("outbox")
      .withIndex("by_requestId", (q) => q.eq("requestId", request._id))
      .order("desc")
      .take(50);
    /* آخر حالة لكل خدمة. */
    const latest = new Map(deliveries.toReversed().map(({ channel, status }) => [channel, status]));
    return { request, deliveries: [...latest].map(([channel, status]) => ({ channel, status })) };
  },
});

export const update = mutation({
  args: {
    id: v.id("requests"),
    status: v.optional(requestStatus),
    staffNote: v.optional(v.string()),
    isTest: v.optional(v.boolean()),
  },
  handler: async (ctx, { id, ...change }) => {
    const staff = await requireStaff(ctx, ["requests"]);
    const request = await ctx.db.get("requests", id);
    if (!request) throw new ConvexError("missing");
    if (change.staffNote && change.staffNote.length > 2000) throw new ConvexError("too-long");
    await ctx.db.patch("requests", id, { ...change, updatedAt: Date.now() });
    /* الملاحظة للفريق بس، فما بتتبعتش. */
    if ((change.status ?? request.status) !== request.status || (change.isTest ?? request.isTest) !== request.isTest)
      await enqueue(ctx, { channel: "crm", template: "request", event: "request.updated", requestId: id });
    await audit(ctx, staff, `request:${Object.keys(change).join("+")}`, request.number);
    return null;
  },
});

/** تنزيل الملف بيتسجل باسم اللي نزله. */
export const recordExport = mutation({
  args: {},
  handler: async (ctx) => {
    await audit(ctx, await requireStaff(ctx, ["requests"]), "requests:export");
    return null;
  },
});

/** كل طلبات العميل، عشان لو طلب نسخة من بياناته. */
export const exportCustomer = mutation({
  args: { phone: v.string() },
  handler: async (ctx, { phone }) => {
    const staff = await requireStaff(ctx, ["requests"]);
    const requests = await ctx.db
      .query("requests")
      .withIndex("by_phone", (q) => q.eq("phone", phone))
      .take(200);
    await audit(ctx, staff, "customer:export", `${requests.length}`);
    return { requests, messages: await chatLines(ctx, phone) };
  },
});

/** مسح كل بيانات عميل. للمالك بس، وبعد كود جديد من تطبيق الأكواد. */
export const eraseCustomer = mutation({
  args: { phone: v.string() },
  handler: async (ctx, { phone }) => {
    const staff = await requireStaff(ctx, []);
    await requireConfirmed(ctx);
    const requests = await ctx.db
      .query("requests")
      .withIndex("by_phone", (q) => q.eq("phone", phone))
      .take(200);
    for (const request of requests) {
      await eraseRequest(ctx, request._id);
    }
    await eraseChat(ctx, phone);
    await audit(ctx, staff, "customer:erase", requests.map((request) => request.number).join(" "));
    return requests.length;
  },
});

export const forDelivery = internalQuery({
  args: { id: v.id("requests") },
  handler: async (ctx, { id }) => await ctx.db.get("requests", id),
});

/* السي ار ام بيدخل من سيرفر الموقع برمز خاص بيه. بيشوف حالة الطلب وميعاده بس، من غير اسم ولا رقم. */

const limitCrm = async (ctx: MutationCtx) => {
  if (!(await hit(ctx, "crm:in", 300, 5 * MINUTE))) throw new ConvexError("slow-down");
};

export const crmRead = mutation({
  args: { serverKey: v.string(), number: v.string() },
  handler: async (ctx, { serverKey, number }) => {
    requireServer(serverKey);
    await limitCrm(ctx);
    const request = await ctx.db
      .query("requests")
      .withIndex("by_number", (q) => q.eq("number", number))
      .unique();
    if (!request) return null;
    const { status, updatedAt, date, hour, place, isTest } = request;
    return { number, status, updatedAt, date, hour, place, isTest };
  },
});

export const crmSetStatus = mutation({
  args: { serverKey: v.string(), number: v.string(), status: requestStatus },
  handler: async (ctx, { serverKey, number, status }) => {
    requireServer(serverKey);
    await limitCrm(ctx);
    const request = await ctx.db
      .query("requests")
      .withIndex("by_number", (q) => q.eq("number", number))
      .unique();
    if (!request) return false;
    /* جاية من السي ار ام نفسه، فما بتترجعلوش تاني. */
    if (request.status !== status) await ctx.db.patch("requests", request._id, { status, updatedAt: Date.now() });
    return true;
  },
});

export const crmBusy = mutation({
  args: { serverKey: v.string(), dates: v.array(v.string()) },
  handler: async (ctx, { serverKey, dates }) => {
    requireServer(serverKey);
    await limitCrm(ctx);
    const days: Record<string, string[]> = {};
    for (const date of dates.slice(0, 14)) days[date] = await takenHours(ctx, date);
    return days;
  },
});
