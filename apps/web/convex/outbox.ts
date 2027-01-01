import { v } from "convex/values";
import { internal } from "./_generated/api";
import type { Doc } from "./_generated/dataModel";
import type { MutationCtx } from "./_generated/server";
import { internalMutation } from "./_generated/server";
import { raiseAlert } from "./alerts";

/**
 * طابور الإيميلات والنسخ التانية. الطلب بيكون اتحفظ خلاص قبل ما أي حاجة هنا تتبعت،
 * ففشل الإيميل ما بيضيعش طلب.
 */

const MINUTE = 60_000;
/** المسافة بين كل محاولة واللي بعدها. بعد آخر واحدة بيطلع تنبيه. */
const RETRY_AFTER = [1, 5, 30, 120, 360, 1440].map((minutes) => minutes * MINUTE);
/** لو السيرفر وقع في نص الإرسال، الرسالة ترجع للطابور بعد المدة دي. */
const LEASE = 5 * MINUTE;

type NewRow = Pick<Doc<"outbox">, "channel" | "template" | "requestId" | "alertId">;

export async function enqueue(ctx: MutationCtx, row: NewRow) {
  await ctx.db.insert("outbox", { ...row, status: "waiting", attempts: 0, nextAt: Date.now() });
  await ctx.scheduler.runAfter(0, internal.delivery.run, {});
}

export const claim = internalMutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    const due: Doc<"outbox">[] = [];
    for (const status of ["waiting", "sending"] as const)
      due.push(
        ...(await ctx.db
          .query("outbox")
          .withIndex("by_status_and_nextAt", (q) => q.eq("status", status).lte("nextAt", now))
          .take(10)),
      );
    for (const row of due)
      await ctx.db.patch("outbox", row._id, {
        status: "sending",
        attempts: row.attempts + 1,
        nextAt: now + LEASE,
      });
    return due;
  },
});

export const finish = internalMutation({
  args: {
    id: v.id("outbox"),
    result: v.union(v.literal("sent"), v.literal("sandbox"), v.literal("off"), v.literal("error")),
    error: v.optional(v.string()),
  },
  handler: async (ctx, { id, result, error }) => {
    const row = await ctx.db.get("outbox", id);
    if (!row || row.status !== "sending") return null;
    if (result !== "error") {
      await ctx.db.patch("outbox", id, { status: result, lastError: undefined });
      return null;
    }
    const wait = RETRY_AFTER[row.attempts - 1];
    if (wait) {
      await ctx.db.patch("outbox", id, { status: "waiting", nextAt: Date.now() + wait, lastError: error });
      return null;
    }
    await ctx.db.patch("outbox", id, { status: "failed", lastError: error });
    /* تنبيه إن التنبيه نفسه فشل كان هيلف في دايرة. */
    if (row.template !== "alert") await raiseAlert(ctx, "delivery-failed");
    return null;
  },
});
