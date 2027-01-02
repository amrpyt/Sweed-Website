import { ConvexError } from "convex/values";
import type { Doc } from "./_generated/dataModel";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { authComponent } from "./auth";
import { denied } from "./serverKey";

export type Role = Doc<"staff">["role"];

/**
 * الشخص الداخل، بعد التأكد إن جلسته لسه شغالة في القاعدة، وإن الخطوتين متفعلين، وإن دوره
 * مسموح. بيتنادى في أول كل دالة إدارة.
 */
export async function requireStaff(ctx: QueryCtx | MutationCtx, roles?: readonly Role[]) {
  const user = await authComponent.safeGetAuthUser(ctx);
  if (!user?.twoFactorEnabled) throw denied();
  const staff = await ctx.db
    .query("staff")
    .withIndex("by_authId", (q) => q.eq("authId", user._id))
    .unique();
  if (!staff?.active || (roles && staff.role !== "owner" && !roles.includes(staff.role))) throw denied();
  return staff;
}

export async function sessionId(ctx: QueryCtx | MutationCtx) {
  const identity = await ctx.auth.getUserIdentity();
  return String(identity?.sessionId ?? "");
}

/** المسح وتغيير الصلاحيات محتاجين كود جديد من التطبيق، وصالح 5 دقايق لنفس الجلسة. */
export async function requireConfirmed(ctx: QueryCtx | MutationCtx) {
  const session = await sessionId(ctx);
  const row = await ctx.db
    .query("confirmations")
    .withIndex("by_sessionId", (q) => q.eq("sessionId", session))
    .unique();
  if (!session || !row || row.until <= Date.now()) throw new ConvexError("confirm");
}

/** سجل العمليات. مفيش أي دالة في المشروع بتعدله أو بتمسح منه. */
export async function audit(ctx: MutationCtx, staff: Doc<"staff">, action: string, target?: string) {
  await ctx.db.insert("auditLog", { at: Date.now(), staffId: staff._id, name: staff.name, action, target });
}
