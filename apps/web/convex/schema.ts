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

/** عنوان الخانة في ملف المحتوى، والكلام الجديد. */
export const contentValues = v.array(v.object({ path: v.string(), value: v.string() }));

/** اللي بيتعد على المقال من صفحته. */
export const articleEvent = v.union(
  v.literal("reads"),
  v.literal("finished"),
  v.literal("booking"),
  v.literal("whatsapp"),
);

/** إجابة من القايمة: القيمة زي ما السي ار ام محتاجها، والكلام اللي الزائر شافه أو كتبه. */
const choice = v.object({ value: v.string(), shown: v.string(), text: v.optional(v.string()) });

/** الخانات بنفس أسماء الفورم المعتمد. */
export const requestFields = {
  form: v.union(v.literal("booking"), v.literal("offer"), v.literal("whatsapp"), v.literal("landing")),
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
    /** وقت الطلب الأصلي، للي رجع من نسخة احتياطية بس. */
    createdAt: v.optional(v.number()),
  })
    .index("by_number", ["number"])
    .index("by_updatedAt", ["updatedAt"])
    .index("by_idempotencyKey", ["idempotencyKey"])
    .index("by_phone", ["phone"])
    .index("by_status", ["status"])
    .index("by_date_and_hour", ["date", "hour"])
    /* الاتنين لازمين: الأول بيرتب طلبات الخدمة بالأحدث، والتاني بيفرزها بالحالة كمان. */
    .index("by_need", ["need.shown"])
    .index("by_need_and_status", ["need.shown", "status"])
    .searchIndex("search_text", { searchField: "searchText", filterFields: ["status", "need.shown"] }),

  outbox: defineTable({
    channel: v.union(v.literal("email"), v.literal("sheet"), v.literal("crm"), v.literal("whatsapp")),
    template: v.union(v.literal("request"), v.literal("alert"), v.literal("message")),
    event: v.optional(v.union(v.literal("request.created"), v.literal("request.updated"))),
    messageId: v.optional(v.id("waMessages")),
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
    .index("by_channel_and_status", ["channel", "status"])
    .index("by_requestId", ["requestId"]),

  /** محادثة واتساب واحدة: مكان العميل في القايمة، وهل محتاج حد من الفريق. */
  waChats: defineTable({
    phone: v.string(),
    /** حالة المحرك، بنفس شكلها في src/features/whatsapp/engine.ts. */
    state: v.string(),
    /** شخص لازم يكمل، والسبب. */
    waiting: v.optional(v.string()),
    /** الرسايل الآلية واقفة بطلب العميل. */
    stopped: v.boolean(),
    lastInboundAt: v.number(),
    /** وقت تذكير اللي سكت في نص الأسئلة. */
    remindAt: v.optional(v.number()),
    summary: v.string(),
    requestId: v.optional(v.id("requests")),
  })
    .index("by_phone", ["phone"])
    .index("by_lastInboundAt", ["lastInboundAt"])
    .index("by_remindAt", ["remindAt"]),

  waMessages: defineTable({
    chatId: v.id("waChats"),
    from: v.union(v.literal("client"), v.literal("bot"), v.literal("team")),
    text: v.string(),
    /** جسم الرسالة بشكل واتساب، للي طالع بس. */
    payload: v.optional(v.string()),
    /** رقم الرسالة عند واتساب، عشان اللي يوصل مرتين يتحسب مرة. */
    externalId: v.optional(v.string()),
  })
    .index("by_chatId", ["chatId"])
    .index("by_externalId", ["externalId"]),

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

  /** ملف محتوى واحد: المسودة، والمنشور، ورقم آخر نسخة. الكلام الأصلي نفسه في ملفات content. */
  contentPieces: defineTable({
    key: v.string(),
    draft: v.optional(contentValues),
    draftBy: v.optional(v.string()),
    draftAt: v.optional(v.number()),
    live: v.optional(contentValues),
    version: v.number(),
    publishedAt: v.optional(v.number()),
    publishedBy: v.optional(v.string()),
    /** بيزيد مع كل تغيير، عشان شخصين ما يمسحوش شغل بعض. */
    revision: v.number(),
  }).index("by_key", ["key"]),

  contentVersions: defineTable({
    key: v.string(),
    version: v.number(),
    values: contentValues,
    by: v.string(),
    /** لو النسخة دي رجوع، رقم النسخة اللي رجعنا لها. */
    from: v.optional(v.number()),
  }).index("by_key_and_version", ["key", "version"]),

  /** أرقام كل مقال في اليوم. عداد بس، من غير أي حاجة عن الزائر أو الطلب. */
  articleReads: defineTable({
    slug: v.string(),
    /** بتوقيت القاهرة. */
    day: v.string(),
    reads: v.number(),
    finished: v.number(),
    booking: v.number(),
    whatsapp: v.number(),
    requests: v.number(),
  })
    .index("by_slug_and_day", ["slug", "day"])
    .index("by_day", ["day"]),

  /** آخر النسخ الاحتياطية ونجحت ولا لأ. النسخ نفسها في التخزين البعيد. */
  backups: defineTable({ day: v.string(), ok: v.boolean(), rows: v.number() }),

  /** سطر واحد. */
  settings: defineTable({ retentionMonths: v.optional(v.number()) }),

  contentImages: defineTable({
    name: v.string(),
    storageId: v.id("_storage"),
    width: v.number(),
    height: v.number(),
    by: v.string(),
  }).index("by_name", ["name"]),
});
