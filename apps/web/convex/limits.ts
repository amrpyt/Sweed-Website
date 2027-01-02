import { v } from "convex/values";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { internalMutation, internalQuery } from "./_generated/server";
import { raiseAlert } from "./alerts";

/** الحدود متخزنة في القاعدة، لأن الموقع بيشتغل على أكتر من سيرفر وكل واحد ذاكرته لوحده. */

const LOGIN_WINDOW = 15 * 60_000;

const find = (ctx: QueryCtx, key: string) =>
  ctx.db
    .query("rateLimits")
    .withIndex("by_key", (q) => q.eq("key", key))
    .unique();

/** بيعد محاولة، وبيرجع false لو الحد اتخطى. */
export async function hit(ctx: MutationCtx, key: string, max: number, windowMs: number) {
  const now = Date.now();
  const row = await find(ctx, key);
  if (!row) {
    await ctx.db.insert("rateLimits", { key, count: 1, expiresAt: now + windowMs });
    return true;
  }
  if (row.expiresAt <= now) {
    await ctx.db.patch("rateLimits", row._id, { count: 1, expiresAt: now + windowMs });
    return true;
  }
  if (row.count >= max) return false;
  await ctx.db.patch("rateLimits", row._id, { count: row.count + 1 });
  return true;
}

export const isOpen = internalQuery({
  args: { key: v.string(), max: v.number() },
  handler: async (ctx, { key, max }) => {
    const row = await find(ctx, key);
    return !row || row.expiresAt <= Date.now() || row.count < max;
  },
});

export const recordFailedLogin = internalMutation({
  args: { key: v.string() },
  handler: async (ctx, { key }) => {
    await hit(ctx, key, 5, LOGIN_WINDOW);
    const row = await find(ctx, key);
    if (row?.count === 5) await raiseAlert(ctx, "login-locked");
    return null;
  },
});

export const clear = internalMutation({
  args: { key: v.string() },
  handler: async (ctx, { key }) => {
    const row = await find(ctx, key);
    if (row) await ctx.db.delete("rateLimits", row._id);
    return null;
  },
});

export const removeExpired = internalMutation({
  args: {},
  handler: async (ctx) => {
    const old = await ctx.db
      .query("rateLimits")
      .withIndex("by_expiresAt", (q) => q.lt("expiresAt", Date.now()))
      .take(500);
    for (const row of old) await ctx.db.delete("rateLimits", row._id);
    return null;
  },
});
