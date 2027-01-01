import { paginationOptsValidator } from "convex/server";
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { audit, requireStaff } from "./access";

/**
 * سطور الإحصائيات: اللي بيتعد بس، من غير اسم ولا رقم ولا كلام العميل.
 * الطلب الراجع من نسخة احتياطية وقته الأصلي في createdAt، وبيكون أقدم من وقت التسجيل، فالفلتر
 * هنا ممكن يرجع سطور زيادة وصفحة اللوحة بتراجع الوقت الأصلي.
 */
export const rows = query({
  args: { paginationOpts: paginationOptsValidator, from: v.number() },
  handler: async (ctx, { paginationOpts, from }) => {
    await requireStaff(ctx, ["requests"]);
    const result = await ctx.db
      .query("requests")
      .withIndex("by_creation_time", (q) => q.gte("_creationTime", from))
      .order("desc")
      .paginate(paginationOpts);
    return {
      ...result,
      page: result.page.map((request) => ({
        at: request.createdAt ?? request._creationTime,
        isTest: request.isTest,
        status: request.status,
        form: request.form,
        page: request.page,
        source: request.source,
        need: request.need?.shown,
        offer: request.offer,
        qr: request.qr,
        utmSource: request.utm?.source,
        utmCampaign: request.utm?.campaign,
      })),
    };
  },
});

export const recordExport = mutation({
  args: {},
  handler: async (ctx) => {
    await audit(ctx, await requireStaff(ctx, ["requests"]), "stats:export");
    return null;
  },
});
