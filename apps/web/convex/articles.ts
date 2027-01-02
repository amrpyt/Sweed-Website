import { paginationOptsValidator } from "convex/server";
import { v } from "convex/values";
import type { MutationCtx } from "./_generated/server";
import { mutation, query } from "./_generated/server";
import { requireStaff } from "./access";
import { hit } from "./limits";
import { articleEvent } from "./schema";
import { requireServer } from "./serverKey";

/**
 * عداد المقالات: رقم لكل مقال في كل يوم وبس. مفيش زائر ولا جهاز ولا طلب متسجل هنا، فمحدش
 * يقدر يعرف مين قرا إيه. العد بيحصل للي وافق على القياس، والشرط ده على الموقع قبل ما يبعت.
 */

type Event = "reads" | "finished" | "booking" | "whatsapp" | "requests";

const today = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    dateStyle: "short",
  }).format(Date.now());

/** بيزود واحد على عداد المقال النهارده. */
export async function add(ctx: MutationCtx, slug: string, event: Event) {
  const day = today();
  const row = await ctx.db
    .query("articleReads")
    .withIndex("by_slug_and_day", (q) => q.eq("slug", slug).eq("day", day))
    .unique();
  if (row)
    await ctx.db.patch("articleReads", row._id, { [event]: row[event] + 1 });
  else
    await ctx.db.insert("articleReads", {
      slug,
      day,
      reads: 0,
      finished: 0,
      booking: 0,
      whatsapp: 0,
      requests: 0,
      [event]: 1,
    });
}

export const count = mutation({
  args: {
    serverKey: v.string(),
    /** بصمة الزائر للحد بس، وبتتمسح مع انتهاء الحد. */
    visitor: v.string(),
    slug: v.string(),
    event: articleEvent,
  },
  handler: async (ctx, { serverKey, visitor, slug, event }) => {
    requireServer(serverKey);
    if (await hit(ctx, `reads:${visitor}`, 80, 60 * 60_000))
      await add(ctx, slug, event);
    return null;
  },
});

/** أيام كتير × مقالات كتير بالكتير: 90 يوم في 66 مقال. */
const MOST_ROWS = 6_000;

/** قراءات كل مقال من يوم معين، لترتيب الأكثر قراءة في الموقع. */
export const popular = query({
  args: { serverKey: v.string(), from: v.string() },
  handler: async (ctx, { serverKey, from }) => {
    requireServer(serverKey);
    const rows = await ctx.db
      .query("articleReads")
      .withIndex("by_day", (q) => q.gte("day", from))
      .order("desc")
      .take(MOST_ROWS);
    const reads = new Map<string, number>();
    for (const row of rows)
      reads.set(row.slug, (reads.get(row.slug) ?? 0) + row.reads);
    return [...reads].map(([slug, count]) => ({ slug, count }));
  },
});

/** سطور صفحة الإحصائيات. */
export const rows = query({
  args: {
    paginationOpts: paginationOptsValidator,
    from: v.string(),
    to: v.string(),
  },
  handler: async (ctx, { paginationOpts, from, to }) => {
    await requireStaff(ctx, ["requests"]);
    const result = await ctx.db
      .query("articleReads")
      .withIndex("by_day", (q) => q.gte("day", from).lte("day", to))
      .order("desc")
      .paginate(paginationOpts);
    return {
      ...result,
      page: result.page.map(({ _id, _creationTime, ...row }) => row),
    };
  },
});
