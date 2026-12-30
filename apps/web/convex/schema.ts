import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

/**
 * T14-5 N10: إدارة المحتوى.
 *
 * كل جدول فيه حالة النشر، وتاريخ آخر تعديل، ومين عدّله. والمشروع
 * والرأي فيهم خانة الإذن وهي إجباري: من غير إذن مسجّل ما ينفعش ينشروا،
 * والميوتيشن نفسها بترفض.
 */
export default defineSchema({
  offerFunnelSettings: defineTable({
    key: v.string(),
    valueJson: v.string(),
    updatedAt: v.number(),
  }).index("by_key", ["key"]),

  cmsArticles: defineTable({
    slug: v.string(),
    title: v.string(),
    summary: v.string(),
    category: v.string(),
    readingTime: v.string(),
    bodyJson: v.string(),
    imageStorageId: v.optional(v.id("_storage")),
    imageAlt: v.optional(v.string()),
    published: v.boolean(),
    updatedAt: v.number(),
    updatedBy: v.string(),
  })
    .index("by_slug", ["slug"])
    .index("by_published", ["published"]),

  cmsProjects: defineTable({
    slug: v.string(),
    name: v.string(),
    sector: v.string(),
    story: v.string(),
    problem: v.string(),
    result: v.string(),
    imageStorageId: v.optional(v.id("_storage")),
    imageAlt: v.optional(v.string()),
    /** إذن العميل بعرض الشغل. إجباري قبل النشر. */
    permissionGranted: v.boolean(),
    permissionNote: v.optional(v.string()),
    published: v.boolean(),
    updatedAt: v.number(),
    updatedBy: v.string(),
  })
    .index("by_slug", ["slug"])
    .index("by_published", ["published"]),

  cmsReviews: defineTable({
    text: v.string(),
    name: v.string(),
    activity: v.string(),
    /** إذن صاحب الرأي بالنشر. إجباري قبل النشر. */
    permissionGranted: v.boolean(),
    approvedOn: v.string(),
    published: v.boolean(),
    updatedAt: v.number(),
    updatedBy: v.string(),
  }).index("by_published", ["published"]),

  cmsTeam: defineTable({
    name: v.string(),
    role: v.string(),
    initials: v.string(),
    imageStorageId: v.optional(v.id("_storage")),
    order: v.number(),
    published: v.boolean(),
    updatedAt: v.number(),
    updatedBy: v.string(),
  }).index("by_order", ["order"]),

  cmsImages: defineTable({
    storageId: v.id("_storage"),
    /** وصف عربي للي في الصورة. إجباري عشان كل صورة ليها alt. */
    alt: v.string(),
    usage: v.string(),
    updatedAt: v.number(),
    updatedBy: v.string(),
  }).index("by_usage", ["usage"]),
});
