import { v } from "convex/values";
import { internalQuery, query } from "./_generated/server";
import { requireStaff } from "./access";

export const forDelivery = internalQuery({
  args: { id: v.id("alerts") },
  handler: async (ctx, { id }) => await ctx.db.get("alerts", id),
});

export const recent = query({
  args: {},
  handler: async (ctx) => {
    await requireStaff(ctx, []);
    return await ctx.db.query("alerts").order("desc").take(50);
  },
});
