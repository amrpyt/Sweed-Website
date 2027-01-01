import type { MutationCtx } from "./_generated/server";
import { enqueue } from "./outbox";

/** أنواع التنبيهات. من غير أي بيانات عميل، لا في التنبيه ولا في السجل. */
export type AlertKind = "delivery-failed" | "login-locked" | "many-requests" | "whatsapp-waiting" | "backup-failed" | "save-failed" | "many-errors";

const HOUR = 60 * 60_000;

/** تنبيه واحد من كل نوع في الساعة، عشان العطل الواحد ما يبعتش عشرات الإيميلات. */
export async function raiseAlert(ctx: MutationCtx, kind: AlertKind) {
  const now = Date.now();
  const last = await ctx.db
    .query("alerts")
    .withIndex("by_kind_and_at", (q) => q.eq("kind", kind))
    .order("desc")
    .first();
  if (last && now - last.at < HOUR) {
    await ctx.db.patch("alerts", last._id, { count: last.count + 1 });
    return;
  }
  const alertId = await ctx.db.insert("alerts", { kind, at: now, count: 1 });
  await enqueue(ctx, { channel: "email", template: "alert", alertId });
}
