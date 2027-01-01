import { paginationOptsValidator } from "convex/server";
import { ConvexError, v } from "convex/values";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { internalQuery, mutation, query } from "./_generated/server";
import { audit, requireConfirmed, requireStaff } from "./access";
import { raiseAlert } from "./alerts";
import { hit } from "./limits";
import { enqueue } from "./outbox";
import { requireServer } from "./serverKey";
import { requestFields, requestStatus } from "./schema";

const MINUTE = 60_000;
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** SW-YYMMDD-XXXX بتاريخ القاهرة. */
async function newNumber(ctx: MutationCtx, now: number) {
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

/** الساعات المحجوزة في يوم. الطلب المقفول وطلب التجربة ما بيحجزوش ميعاد. */
async function takenHours(ctx: QueryCtx, date: string) {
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
  },
  handler: async (ctx, { serverKey, visitor, idempotencyKey, isTest, exclusive, request }) => {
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
    await enqueue(ctx, { channel: "email", template: "request", requestId });
    await enqueue(ctx, { channel: "sheet", template: "request", requestId });
    return { ok: true as const, number };
  },
});

export const list = query({
  args: {
    paginationOpts: paginationOptsValidator,
    status: v.optional(requestStatus),
    search: v.optional(v.string()),
  },
  handler: async (ctx, { paginationOpts, status, search }) => {
    await requireStaff(ctx, ["requests"]);
    const words = search?.trim();
    if (words)
      return await ctx.db
        .query("requests")
        .withSearchIndex("search_text", (q) => {
          const found = q.search("searchText", words);
          return status ? found.eq("status", status) : found;
        })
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
      .take(10);
    return { request, deliveries: deliveries.map(({ channel, status }) => ({ channel, status })) };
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
    return requests;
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
      const deliveries = await ctx.db
        .query("outbox")
        .withIndex("by_requestId", (q) => q.eq("requestId", request._id))
        .take(50);
      for (const row of deliveries) await ctx.db.delete("outbox", row._id);
      await ctx.db.delete("requests", request._id);
    }
    await audit(ctx, staff, "customer:erase", requests.map((request) => request.number).join(" "));
    return requests.length;
  },
});

export const forDelivery = internalQuery({
  args: { id: v.id("requests") },
  handler: async (ctx, { id }) => await ctx.db.get("requests", id),
});
