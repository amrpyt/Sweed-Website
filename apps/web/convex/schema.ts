import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export const role = v.union(v.literal("owner"), v.literal("editor"), v.literal("requests"));

export const requestStatus = v.union(
  v.literal("new"),
  v.literal("contacted"),
  v.literal("scheduled"),
  v.literal("done"),
  v.literal("closed"),
);

/** إجابة من القايمة: القيمة زي ما السي ار ام محتاجها، والكلام اللي الزائر شافه أو كتبه. */
const choice = v.object({ value: v.string(), shown: v.string(), text: v.optional(v.string()) });

/** الخانات بنفس أسماء الفورم المعتمد. */
export const requestFields = {
  form: v.union(v.literal("booking"), v.literal("offer")),
  name: v.string(),
  phone: v.string(),
  offer: v.optional(v.string()),
  need: v.optional(choice),
  pain: v.optional(choice),
  sec: v.optional(choice),
  stg: v.optional(choice),
  goal: v.optional(choice),
  who: v.optional(choice),
  activity: v.optional(v.string()),
  message: v.optional(v.string()),
  /** اليوم بالتاريخ، واليوم زي ما الزائر شافه. */
  date: v.optional(v.string()),
  day: v.optional(v.string()),
  hour: v.optional(v.string()),
  place: v.optional(v.string()),
  consent: v.optional(v.object({ at: v.number(), version: v.string() })),
  page: v.string(),
  source: v.optional(v.string()),
  qr: v.optional(v.string()),
  utm: v.optional(
    v.object({
      source: v.optional(v.string()),
      medium: v.optional(v.string()),
      campaign: v.optional(v.string()),
      content: v.optional(v.string()),
      term: v.optional(v.string()),
    }),
  ),
};

/**
 * قاعدة بيانات الموقع: الطلبات، والطابور اللي بيبعت النسخ والإيميلات، والموظفين وسجل
 * العمليات، والمحتوى.
 */
export default defineSchema({
  requests: defineTable({
    ...requestFields,
    number: v.string(),
    /** ضغطتين على نفس الزرار بيبعتوا نفس المفتاح، فبيتسجل طلب واحد. */
    idempotencyKey: v.string(),
    status: requestStatus,
    staffNote: v.string(),
    /** طلب تجربة. بيبان بعلامة في اللوحة وما بيتحسبش مع العملاء. */
    isTest: v.boolean(),
    searchText: v.string(),
    updatedAt: v.number(),
  })
    .index("by_number", ["number"])
    .index("by_idempotencyKey", ["idempotencyKey"])
    .index("by_phone", ["phone"])
    .index("by_status", ["status"])
    .index("by_date_and_hour", ["date", "hour"])
    .searchIndex("search_text", { searchField: "searchText", filterFields: ["status"] }),

  outbox: defineTable({
    channel: v.union(v.literal("email"), v.literal("sheet")),
    template: v.union(v.literal("request"), v.literal("alert")),
    requestId: v.optional(v.id("requests")),
    alertId: v.optional(v.id("alerts")),
    status: v.union(
      v.literal("waiting"),
      v.literal("sending"),
      v.literal("sent"),
      v.literal("sandbox"),
      v.literal("off"),
      v.literal("failed"),
    ),
    attempts: v.number(),
    nextAt: v.number(),
    /** رقم الخطأ بس، من غير نص الرد ولا بيانات. */
    lastError: v.optional(v.string()),
  })
    .index("by_status_and_nextAt", ["status", "nextAt"])
    .index("by_requestId", ["requestId"]),

  alerts: defineTable({ kind: v.string(), at: v.number(), count: v.number() }).index("by_kind_and_at", [
    "kind",
    "at",
  ]),

  rateLimits: defineTable({ key: v.string(), count: v.number(), expiresAt: v.number() })
    .index("by_key", ["key"])
    .index("by_expiresAt", ["expiresAt"]),

  staff: defineTable({
    authId: v.string(),
    name: v.string(),
    email: v.string(),
    role,
    active: v.boolean(),
  })
    .index("by_authId", ["authId"])
    .index("by_email", ["email"])
    .index("by_role_and_active", ["role", "active"]),

  invites: defineTable({
    /** بصمة الكود مش الكود نفسه. اللينك بيتبعت مرة واحدة ومحدش يقدر يرجعه من القاعدة. */
    tokenHash: v.string(),
    email: v.string(),
    name: v.string(),
    role,
    expiresAt: v.number(),
    claimedAt: v.optional(v.number()),
  })
    .index("by_tokenHash", ["tokenHash"])
    .index("by_email", ["email"]),

  confirmations: defineTable({ sessionId: v.string(), until: v.number() }).index("by_sessionId", ["sessionId"]),

  auditLog: defineTable({
    at: v.number(),
    staffId: v.id("staff"),
    name: v.string(),
    action: v.string(),
    target: v.optional(v.string()),
  }).index("by_at", ["at"]),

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
