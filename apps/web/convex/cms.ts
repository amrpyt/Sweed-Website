import { v } from "convex/values";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { mutation, query } from "./_generated/server";

/**
 * T14-5 N10: إدارة المحتوى.
 *
 * كل ميوتيشن بتتأكد الأول إن في حساب داخل. من غير حساب بترفض، فمفيش
 * كلمة سر مشتركة ولا باب مفتوح. واسم اللي عدّل بيتسجل مع كل تعديل.
 *
 * الإذن إجباري للمشروع والرأي: لو published: true والإذن مش مسجل
 * الميوتيشن بترفض، فمستحيل ينشروا من غير إذن.
 */

async function requireEditor(ctx: QueryCtx | MutationCtx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("لازم تكون داخل بحسابك");

  return identity.tokenIdentifier;
}

function requirePermission(published: boolean, permissionGranted: boolean) {
  if (published && !permissionGranted) {
    throw new Error("مينفعش ينشر من غير إذن مسجل");
  }
}

/* ———————————— المقالات ———————————— */

export const listArticles = query({
  args: {},
  handler: async (ctx) => {
    await requireEditor(ctx);
    return await ctx.db.query("cmsArticles").order("desc").collect();
  },
});

export const publishedArticles = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("cmsArticles")
      .withIndex("by_published", (q) => q.eq("published", true))
      .collect();
  },
});

export const saveArticle = mutation({
  args: {
    id: v.optional(v.id("cmsArticles")),
    slug: v.string(),
    title: v.string(),
    summary: v.string(),
    category: v.string(),
    readingTime: v.string(),
    bodyJson: v.string(),
    imageStorageId: v.optional(v.id("_storage")),
    imageAlt: v.optional(v.string()),
    published: v.boolean(),
  },
  handler: async (ctx, args) => {
    const updatedBy = await requireEditor(ctx);
    const { id, ...fields } = args;
    const doc = { ...fields, updatedAt: Date.now(), updatedBy };

    if (id) {
      await ctx.db.patch(id, doc);
      return id;
    }

    return await ctx.db.insert("cmsArticles", doc);
  },
});

/* ———————————— المشاريع ———————————— */

export const listProjects = query({
  args: {},
  handler: async (ctx) => {
    await requireEditor(ctx);
    return await ctx.db.query("cmsProjects").order("desc").collect();
  },
});

export const publishedProjects = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("cmsProjects")
      .withIndex("by_published", (q) => q.eq("published", true))
      .collect();
  },
});

export const saveProject = mutation({
  args: {
    id: v.optional(v.id("cmsProjects")),
    slug: v.string(),
    name: v.string(),
    sector: v.string(),
    story: v.string(),
    problem: v.string(),
    result: v.string(),
    imageStorageId: v.optional(v.id("_storage")),
    imageAlt: v.optional(v.string()),
    permissionGranted: v.boolean(),
    permissionNote: v.optional(v.string()),
    published: v.boolean(),
  },
  handler: async (ctx, args) => {
    const updatedBy = await requireEditor(ctx);
    requirePermission(args.published, args.permissionGranted);

    const { id, ...fields } = args;
    const doc = { ...fields, updatedAt: Date.now(), updatedBy };

    if (id) {
      await ctx.db.patch(id, doc);
      return id;
    }

    return await ctx.db.insert("cmsProjects", doc);
  },
});

/* ———————————— آراء العملاء ———————————— */

export const listReviews = query({
  args: {},
  handler: async (ctx) => {
    await requireEditor(ctx);
    return await ctx.db.query("cmsReviews").order("desc").collect();
  },
});

export const publishedReviews = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("cmsReviews")
      .withIndex("by_published", (q) => q.eq("published", true))
      .collect();
  },
});

export const saveReview = mutation({
  args: {
    id: v.optional(v.id("cmsReviews")),
    text: v.string(),
    name: v.string(),
    activity: v.string(),
    permissionGranted: v.boolean(),
    approvedOn: v.string(),
    published: v.boolean(),
  },
  handler: async (ctx, args) => {
    const updatedBy = await requireEditor(ctx);
    requirePermission(args.published, args.permissionGranted);

    const { id, ...fields } = args;
    const doc = { ...fields, updatedAt: Date.now(), updatedBy };

    if (id) {
      await ctx.db.patch(id, doc);
      return id;
    }

    return await ctx.db.insert("cmsReviews", doc);
  },
});

/* ———————————— الفريق ———————————— */

export const listTeam = query({
  args: {},
  handler: async (ctx) => {
    await requireEditor(ctx);
    return await ctx.db.query("cmsTeam").withIndex("by_order").collect();
  },
});

export const saveTeamMember = mutation({
  args: {
    id: v.optional(v.id("cmsTeam")),
    name: v.string(),
    role: v.string(),
    initials: v.string(),
    imageStorageId: v.optional(v.id("_storage")),
    order: v.number(),
    published: v.boolean(),
  },
  handler: async (ctx, args) => {
    const updatedBy = await requireEditor(ctx);
    const { id, ...fields } = args;
    const doc = { ...fields, updatedAt: Date.now(), updatedBy };

    if (id) {
      await ctx.db.patch(id, doc);
      return id;
    }

    return await ctx.db.insert("cmsTeam", doc);
  },
});

/* ———————————— الصور ———————————— */

export const uploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    await requireEditor(ctx);
    return await ctx.storage.generateUploadUrl();
  },
});

export const listImages = query({
  args: {},
  handler: async (ctx) => {
    await requireEditor(ctx);
    const images = await ctx.db.query("cmsImages").order("desc").collect();

    return await Promise.all(
      images.map(async (image) => ({ ...image, url: await ctx.storage.getUrl(image.storageId) })),
    );
  },
});

export const saveImage = mutation({
  args: {
    storageId: v.id("_storage"),
    /** وصف عربي إجباري، فمفيش صورة من غير alt. */
    alt: v.string(),
    usage: v.string(),
  },
  handler: async (ctx, args) => {
    const updatedBy = await requireEditor(ctx);
    if (!args.alt.trim()) throw new Error("لازم وصف للصورة");

    return await ctx.db.insert("cmsImages", { ...args, updatedAt: Date.now(), updatedBy });
  },
});

export const removeDraft = mutation({
  args: {
    table: v.union(
      v.literal("cmsArticles"),
      v.literal("cmsProjects"),
      v.literal("cmsReviews"),
      v.literal("cmsTeam"),
    ),
    id: v.union(v.id("cmsArticles"), v.id("cmsProjects"), v.id("cmsReviews"), v.id("cmsTeam")),
  },
  handler: async (ctx, args) => {
    await requireEditor(ctx);

    const doc = await ctx.db.get(args.id);
    if (!doc) return null;
    /* المنشور ما يتمسحش من هنا: يتشال من النشر الأول. */
    if ("published" in doc && doc.published) throw new Error("شيله من النشر الأول");

    await ctx.db.delete(args.id);
    return null;
  },
});
