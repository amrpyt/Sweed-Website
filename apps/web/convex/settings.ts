import { ConvexError, v } from "convex/values";
import type { Id } from "./_generated/dataModel";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { internalMutation, mutation, query } from "./_generated/server";
import { internal } from "./_generated/api";
import { audit, requireConfirmed, requireStaff } from "./access";
import { eraseChat } from "./whatsapp";

/**
 * مدة الاحتفاظ ببيانات العملاء بالشهور. فاضية يعني مفيش مسح تلقائي، وده الوضع لحد ما صاحب
 * المشروع يحدد المدة.
 */
const MONTH = 30.44 * 24 * 60 * 60_000;
const find = (ctx: QueryCtx) => ctx.db.query("settings").first();

export const retention = query({
  args: {},
  handler: async (ctx) => {
    await requireStaff(ctx, []);
    return (await find(ctx))?.retentionMonths ?? null;
  },
});

export const setRetention = mutation({
  args: { months: v.union(v.number(), v.null()) },
  handler: async (ctx, { months }) => {
    const staff = await requireStaff(ctx, []);
    await requireConfirmed(ctx);
    if (months !== null && (!Number.isInteger(months) || months < 1 || months > 120)) throw new ConvexError("months");
    const row = await find(ctx);
    const value = { retentionMonths: months ?? undefined };
    if (row) await ctx.db.patch("settings", row._id, value);
    else await ctx.db.insert("settings", value);
    await audit(ctx, staff, "settings:retention", months === null ? undefined : String(months));
    return null;
  },
});

export async function eraseRequest(ctx: MutationCtx, id: Id<"requests">) {
  const deliveries = await ctx.db
    .query("outbox")
    .withIndex("by_requestId", (q) => q.eq("requestId", id))
    .take(500);
  for (const row of deliveries) await ctx.db.delete("outbox", row._id);
  await ctx.db.delete("requests", id);
}

/** كل يوم: الطلب اللي عدت عليه المدة من آخر حركة بيتمسح هو ونسخه في الطابور. */
export const removeOld = internalMutation({
  args: {},
  handler: async (ctx) => {
    const months = (await find(ctx))?.retentionMonths;
    if (!months) return null;
    const before = Date.now() - months * MONTH;
    const requests = await ctx.db
      .query("requests")
      .withIndex("by_updatedAt", (q) => q.lt("updatedAt", before))
      .take(50);
    for (const request of requests) await eraseRequest(ctx, request._id);
    const chats = await ctx.db
      .query("waChats")
      .withIndex("by_lastInboundAt", (q) => q.lt("lastInboundAt", before))
      .take(2);
    for (const chat of chats) await eraseChat(ctx, chat.phone);
    if (requests.length === 50 || chats.length === 2) await ctx.scheduler.runAfter(0, internal.settings.removeOld, {});
    return null;
  },
});
