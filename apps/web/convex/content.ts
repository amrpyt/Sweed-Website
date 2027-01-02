import { ConvexError, v } from "convex/values";
import { internal } from "./_generated/api";
import type { Doc } from "./_generated/dataModel";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import {
  action,
  internalMutation,
  internalQuery,
  mutation,
  query,
} from "./_generated/server";
import { audit, requireStaff } from "./access";
import { hit } from "./limits";
import { contentValues } from "./schema";
import { requireServer } from "./serverKey";

/**
 * تعديل المحتوى: مسودة، ونشر، ورجوع لأي نسخة. المتخزن هنا عنوان الخانة وقيمتها بس. الموقع
 * بيراجع كل خانة على ملفات المحتوى قبل ما يعرضها، فمفيش تعديل يقدر يغير الشكل.
 */

const MOST_FIELDS = 2_000;
const MOST_LETTERS = 300_000;

const find = (ctx: QueryCtx, key: string) =>
  ctx.db
    .query("contentPieces")
    .withIndex("by_key", (q) => q.eq("key", key))
    .unique();

const requireEditor = (ctx: QueryCtx | MutationCtx) =>
  requireStaff(ctx, ["editor"]);

const everyPiece = (ctx: QueryCtx) => ctx.db.query("contentPieces").take(300);

type Values = NonNullable<Doc<"contentPieces">["live"]>;
const at = (values: Values, name: string) =>
  values.find(({ path }) => path === name)?.value;
const nameOf = (values: Values) =>
  at(values, "name") ??
  [at(values, "title"), at(values, "highlight")].filter(Boolean).join(" ");
/**
 * اتضاف من اللوحة ومالوش ملف في الموقع، وكل صفحات الهبوط. المقال الجديد عنوانه في خانة title، ومقالات
 * الملفات عنوانها في title.0 وtitle.1.
 */
const isAdded = (key: string, values?: Values) =>
  key.startsWith("services/") ||
  key.startsWith("offer/") ||
  (key.startsWith("articles/") && Boolean(values && at(values, "title")));

/** المنشور كله، لسيرفر الموقع بس. */
export const published = query({
  args: { serverKey: v.string() },
  handler: async (ctx, { serverKey }) => {
    requireServer(serverKey);
    return (await everyPiece(ctx)).flatMap(({ key, live }) =>
      live?.length ? [{ key, values: live }] : [],
    );
  },
});

/** المنشور ومعاه المسودات، لمعاينة المحرر. */
export const drafts = query({
  args: {},
  handler: async (ctx) => {
    await requireEditor(ctx);
    return (await everyPiece(ctx)).map(({ key, draft, live }) => ({
      key,
      values: draft ?? live ?? [],
    }));
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    await requireEditor(ctx);
    return (await everyPiece(ctx)).map(
      ({
        key,
        draft,
        draftBy,
        draftAt,
        version,
        publishedAt,
        publishedBy,
        live,
      }) => ({
        key,
        /* اسم الخدمة أو المقال الجديد وحالته. باقي الملفات اسمها معروف في الموقع. */
        ...(isAdded(key, draft ?? live)
          ? {
              name: nameOf(draft ?? live ?? []),
              hidden: live?.some(({ path }) => path === "hidden") ?? false,
            }
          : {}),
        waiting: Boolean(draft),
        draftBy,
        draftAt,
        version,
        publishedAt,
        publishedBy,
      }),
    );
  },
});

export const piece = query({
  args: { key: v.string() },
  handler: async (ctx, { key }) => {
    await requireEditor(ctx);
    const versions = await ctx.db
      .query("contentVersions")
      .withIndex("by_key_and_version", (q) => q.eq("key", key))
      .order("desc")
      .take(50);
    return { piece: await find(ctx, key), versions };
  },
});

/** لو شخص تاني عدل نفس الملف بعد ما الصفحة اتفتحت، الحفظ بيقف بدل ما يمسح شغله. */
function requireFresh(row: Doc<"contentPieces"> | null, revision: number) {
  if ((row?.revision ?? 0) !== revision) throw new ConvexError("stale");
}

export const saveDraft = mutation({
  args: { key: v.string(), values: contentValues, revision: v.number() },
  handler: async (ctx, { key, values, revision }) => {
    const staff = await requireEditor(ctx);
    const letters = values.reduce(
      (sum, { path, value }) => sum + path.length + value.length,
      0,
    );
    if (
      values.length > MOST_FIELDS ||
      letters > MOST_LETTERS ||
      (at(values, "title") && letters > MOST_ARTICLE_LETTERS) ||
      key.length > 80
    )
      throw new ConvexError("too-long");
    const row = await find(ctx, key);
    requireFresh(row, revision);
    const draft = {
      draft: values,
      draftBy: staff.name,
      draftAt: Date.now(),
      revision: revision + 1,
    };
    if (row) await ctx.db.patch("contentPieces", row._id, draft);
    else await ctx.db.insert("contentPieces", { key, version: 0, ...draft });
    await audit(ctx, staff, "content:draft", key);
    return revision + 1;
  },
});

const MOST = { services: 30, articles: 60, offer: 40 };
/** أطول مقال جديد. كل المنشور بيتقري مرة واحدة، فلازم يفضل خفيف. */
const MOST_ARTICLE_LETTERS = 60_000;

/** صفحة جديدة من اللوحة. بتبدأ مسودة، وما بتظهرش للزوار غير بعد النشر. */
async function create(
  ctx: MutationCtx,
  folder: keyof typeof MOST,
  slug: string,
  first: Values,
) {
  const staff = await requireEditor(ctx);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 60)
    throw new ConvexError("slug");
  const letters = first.reduce(
    (sum, { path, value }) => sum + path.length + value.length,
    0,
  );
  if (!first[0] || first[0].value.length > 80 || letters > MOST_ARTICLE_LETTERS)
    throw new ConvexError("too-long");
  const key = `${folder}/${slug}`;
  const row = await find(ctx, key);
  /* صفحة اتلغت قبل ما تتنشر خالص، فاللينك بتاعها فاضي. */
  const unused = row && !row.draft && !row.version;
  if (row && !unused) throw new ConvexError("slug-taken");
  /* مقالات الملفات اللي اتعدلت ليها سطور هنا، ومش محسوبة في العدد. */
  const others = (
    await ctx.db
      .query("contentPieces")
      .withIndex("by_key", (q) =>
        q.gte("key", `${folder}/`).lt("key", `${folder}0`),
      )
      .take(MOST[folder] * 2)
  ).filter(({ key, draft, live }) => isAdded(key, draft ?? live));
  if (!unused && others.length >= MOST[folder])
    throw new ConvexError(`many-${folder}`);
  const draft = {
    draft: first,
    draftBy: staff.name,
    draftAt: Date.now(),
    revision: (row?.revision ?? 0) + 1,
  };
  if (row) await ctx.db.patch("contentPieces", row._id, draft);
  else await ctx.db.insert("contentPieces", { key, version: 0, ...draft });
  return { staff, key };
}

export const createService = mutation({
  args: { slug: v.string(), name: v.string() },
  handler: async (ctx, { slug, name }) => {
    const { staff, key } = await create(ctx, "services", slug, [
      { path: "name", value: name },
    ]);
    await audit(ctx, staff, "content:service", key);
    return null;
  },
});

export const createArticle = mutation({
  args: { slug: v.string(), title: v.string() },
  handler: async (ctx, { slug, title }) => {
    const { staff, key } = await create(ctx, "articles", slug, [
      { path: "title", value: title },
    ]);
    await audit(ctx, staff, "content:article", key);
    return null;
  },
});

/** صفحة هبوط جديدة. بتبدأ بكلام عرض موجود أو فاضية، وأول خانة فيها اسمها. */
export const createOffer = mutation({
  args: { slug: v.string(), values: contentValues },
  handler: async (ctx, { slug, values }) => {
    const { staff, key } = await create(ctx, "offer", slug, values);
    await audit(ctx, staff, "content:offer", key);
    return null;
  },
});

/**
 * إخفاء خدمة أو مقال جديد أو صفحة هبوط أو رجوعها. بيتسجل كنسخة، والمسودة اللي مستنية بتفضل
 * زي ما هي. صفحة الهبوط المكتوبة في الملفات بتتخفي حتى لو عمرها ما اتعدلت.
 */
export const setHidden = mutation({
  args: { key: v.string(), hidden: v.boolean(), revision: v.number() },
  handler: async (ctx, { key, hidden, revision }) => {
    const staff = await requireEditor(ctx);
    const found = await find(ctx, key);
    requireFresh(found, revision);
    const written = /^offer\/[a-z0-9-]{1,40}$/.test(key);
    if (!written && (!found?.live?.length || !isAdded(key, found.live)))
      throw new ConvexError("nothing");
    const row =
      found ??
      (await ctx.db.get(
        "contentPieces",
        await ctx.db.insert("contentPieces", { key, version: 0, revision: 0 }),
      ))!;
    const values = (row.live ?? []).filter(({ path }) => path !== "hidden");
    if (hidden) values.push({ path: "hidden", value: "1" });
    await goLive(ctx, staff, row, values, { keepDraft: true });
    await audit(ctx, staff, hidden ? "content:hide" : "content:show", key);
    return null;
  },
});

export const discardDraft = mutation({
  args: { key: v.string(), revision: v.number() },
  handler: async (ctx, { key, revision }) => {
    const staff = await requireEditor(ctx);
    const row = await find(ctx, key);
    requireFresh(row, revision);
    if (!row?.draft) return null;
    await ctx.db.patch("contentPieces", row._id, {
      draft: undefined,
      draftBy: undefined,
      draftAt: undefined,
      revision: revision + 1,
    });
    await audit(ctx, staff, "content:discard", key);
    return null;
  },
});

async function goLive(
  ctx: MutationCtx,
  staff: Doc<"staff">,
  row: Doc<"contentPieces">,
  values: Values,
  { from, keepDraft }: { from?: number; keepDraft?: boolean } = {},
) {
  const version = row.version + 1;
  await ctx.db.patch("contentPieces", row._id, {
    live: values,
    ...(keepDraft
      ? {}
      : { draft: undefined, draftBy: undefined, draftAt: undefined }),
    version,
    publishedAt: Date.now(),
    publishedBy: staff.name,
    revision: row.revision + 1,
  });
  await ctx.db.insert("contentVersions", {
    key: row.key,
    version,
    values,
    by: staff.name,
    from,
  });
}

export const publish = mutation({
  /* day تاريخ المقال الجديد لو المحرر ما كتبش تاريخ. */
  args: {
    key: v.string(),
    revision: v.number(),
    day: v.optional(v.string()),
  },
  handler: async (ctx, { key, revision, day }) => {
    const staff = await requireEditor(ctx);
    const row = await find(ctx, key);
    requireFresh(row, revision);
    if (!row?.draft) throw new ConvexError("nothing");
    const dated =
      !day || !isAdded(key, row.draft) || at(row.draft, "date")
        ? row.draft
        : [
            ...row.draft,
            /* التعديل اللي بعده بيفضل على تاريخ أول نشر. */
            { path: "date", value: at(row.live ?? [], "date") ?? day },
          ];
    await goLive(ctx, staff, row, dated);
    await audit(
      ctx,
      staff,
      "content:publish",
      `${key}، نسخة ${row.version + 1}`,
    );
    return null;
  },
});

/** الرجوع بيتسجل كنسخة جديدة، فالنسخ اللي بعده ما بتضيعش. نسخة صفر هي الكلام اللي في الملفات. */
export const restore = mutation({
  args: { key: v.string(), version: v.number(), revision: v.number() },
  handler: async (ctx, { key, version, revision }) => {
    const staff = await requireEditor(ctx);
    const row = await find(ctx, key);
    requireFresh(row, revision);
    const old =
      version > 0
        ? await ctx.db
            .query("contentVersions")
            .withIndex("by_key_and_version", (q) =>
              q.eq("key", key).eq("version", version),
            )
            .unique()
        : null;
    if (!row || (version !== 0 && !old)) throw new ConvexError("nothing");
    await goLive(ctx, staff, row, old?.values ?? [], { from: version });
    await audit(ctx, staff, "content:restore", `${key}، من نسخة ${version}`);
    return null;
  },
});

/* الصور بتوصل هنا بعد ما سيرفر الموقع فحصها وكتبها من جديد webp على مقاس مكانها. */

export const beforeImage = internalMutation({
  args: {},
  handler: async (ctx) => {
    const staff = await requireEditor(ctx);
    if (!(await hit(ctx, `image:${staff._id}`, 60, 60 * 60_000)))
      throw new ConvexError("slow-down");
    return null;
  },
});

export const recordImage = internalMutation({
  args: {
    name: v.string(),
    storageId: v.id("_storage"),
    width: v.number(),
    height: v.number(),
  },
  handler: async (ctx, image) => {
    const staff = await requireEditor(ctx);
    await ctx.db.insert("contentImages", { ...image, by: staff.name });
    await audit(ctx, staff, "content:image", image.name);
    return null;
  },
});

export const storeImage = action({
  args: {
    serverKey: v.string(),
    name: v.string(),
    bytes: v.bytes(),
    width: v.number(),
    height: v.number(),
  },
  handler: async (ctx, { serverKey, name, bytes, width, height }) => {
    requireServer(serverKey);
    if (!/^[a-z0-9]{32}$/.test(name) || bytes.byteLength > 4_000_000)
      throw new ConvexError("too-long");
    await ctx.runMutation(internal.content.beforeImage, {});
    const storageId = await ctx.storage.store(
      new Blob([bytes], { type: "image/webp" }),
    );
    await ctx.runMutation(internal.content.recordImage, {
      name,
      storageId,
      width,
      height,
    });
    return null;
  },
});

export const findImage = internalQuery({
  args: { name: v.string() },
  handler: async (ctx, { name }) =>
    await ctx.db
      .query("contentImages")
      .withIndex("by_name", (q) => q.eq("name", name))
      .unique(),
});

export const image = action({
  args: { serverKey: v.string(), name: v.string() },
  handler: async (ctx, { serverKey, name }): Promise<ArrayBuffer | null> => {
    requireServer(serverKey);
    const row: Doc<"contentImages"> | null = await ctx.runQuery(
      internal.content.findImage,
      { name },
    );
    const file = row && (await ctx.storage.get(row.storageId));
    return file ? await file.arrayBuffer() : null;
  },
});
