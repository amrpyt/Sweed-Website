import { query } from "./_generated/server";
import { requireStaff } from "./access";
import { states } from "./services";

/** حالة كل خدمة، من غير أي قيمة أو جزء من مفتاح. */
export const services = query({
  args: {},
  handler: async (ctx) => {
    await requireStaff(ctx, []);
    const last = await ctx.db.query("backups").order("desc").first();
    return { states: states(), backup: last && { at: last._creationTime, ok: last.ok } };
  },
});
