import { AwsClient } from "aws4fetch";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import type { Doc } from "./_generated/dataModel";
import type { ActionCtx } from "./_generated/server";
import { internalAction, internalMutation, internalQuery } from "./_generated/server";
import { raiseAlert } from "./alerts";
import { env, isBackupConnected } from "./services";

/**
 * نسخة كل يوم من الطلبات ومحادثات واتساب والمحتوى والصور المرفوعة. بتتشفر قبل ما تخرج من القاعدة،
 * وبتتحفظ في مساحة تخزين بعيدة عنها، وآخر 30 نسخة بس اللي بيفضلوا.
 *
 * الرجوع: npx convex run backup:restore '{"day":"2027-01-01"}'. بيضيف الناقص بس، وما بيمسحش ولا
 * بيغير سطر موجود. الخطوات في docs/RUNBOOK.md.
 */

const KEEP = 30;
const PAGE = 200;
const TIMEOUT = 60_000;
const TABLES = ["requests", "waChats", "waMessages", "contentPieces", "contentVersions", "contentImages", "articleReads"] as const;
type Table = (typeof TABLES)[number];
type Snapshot = { version: 1; at: number; tables: { [T in Table]: Doc<T>[] } };

/* ———— مساحة التخزين، أي خدمة بتفهم S3 ———— */

function bucket() {
  const client = new AwsClient({
    accessKeyId: env("BACKUP_ACCESS_KEY_ID"),
    secretAccessKey: env("BACKUP_SECRET_ACCESS_KEY"),
    region: env("BACKUP_REGION") || "auto",
    service: "s3",
    retries: 2,
  });
  const base = `${env("BACKUP_ENDPOINT").replace(/\/+$/, "")}/${env("BACKUP_BUCKET")}`;
  const send = (path: string, init: RequestInit = {}) =>
    client.fetch(`${base}/${path}`, { ...init, signal: AbortSignal.timeout(TIMEOUT) });
  const must = async (path: string, init?: RequestInit) => {
    const response = await send(path, init);
    if (!response.ok) throw new Error(`http-${response.status}`);
    return response;
  };
  return {
    has: async (name: string) => (await send(name, { method: "HEAD" })).ok,
    put: async (name: string, bytes: Uint8Array<ArrayBuffer>) => void (await must(name, { method: "PUT", body: bytes })),
    get: async (name: string) => new Uint8Array(await (await must(name)).arrayBuffer()),
    drop: async (name: string) => void (await must(name, { method: "DELETE" })),
    list: async (prefix: string) => {
      const xml = await (await must(`?list-type=2&prefix=${encodeURIComponent(prefix)}`)).text();
      return [...xml.matchAll(/<Key>([^<]+)<\/Key>/g)].map((match) => match[1]!).sort();
    },
  };
}

/* ———— التشفير ———— */

const importKey = () =>
  crypto.subtle.importKey("raw", Uint8Array.from(atob(env("BACKUP_KEY")), (char) => char.charCodeAt(0)), "AES-GCM", false, [
    "encrypt",
    "decrypt",
  ]);

/** اسم الملف داخل في التشفير، فمحدش يقدر يبدل نسخة بنسخة. */
const guard = (name: string, iv: Uint8Array<ArrayBuffer>) => ({
  name: "AES-GCM",
  iv,
  additionalData: new TextEncoder().encode(name),
});

async function seal(name: string, bytes: BufferSource) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const body = new Uint8Array(await crypto.subtle.encrypt(guard(name, iv), await importKey(), bytes));
  const out = new Uint8Array(iv.length + body.length);
  out.set(iv);
  out.set(body, iv.length);
  return out;
}

const open = async (name: string, bytes: Uint8Array<ArrayBuffer>) =>
  crypto.subtle.decrypt(guard(name, bytes.slice(0, 12)), await importKey(), bytes.slice(12));

const dataName = (day: string) => `data/${day}.enc`;
const imageName = (name: string) => `images/${name}.enc`;

/* ———— النسخ ———— */

const tableName = v.union(
  v.literal("requests"),
  v.literal("waChats"),
  v.literal("waMessages"),
  v.literal("contentPieces"),
  v.literal("contentVersions"),
  v.literal("contentImages"),
  v.literal("articleReads"),
);

export const page = internalQuery({
  args: { table: tableName, cursor: v.union(v.string(), v.null()) },
  handler: async (ctx, { table, cursor }) => await ctx.db.query(table).paginate({ numItems: PAGE, cursor }),
});

async function readAll(ctx: ActionCtx): Promise<Snapshot> {
  const tables = {} as Record<Table, unknown[]>;
  for (const table of TABLES) {
    const rows: unknown[] = [];
    let cursor: string | null = null;
    for (;;) {
      const result: { page: unknown[]; isDone: boolean; continueCursor: string } = await ctx.runQuery(internal.backup.page, {
        table,
        cursor,
      });
      rows.push(...result.page);
      if (result.isDone) break;
      cursor = result.continueCursor;
    }
    tables[table] = rows;
  }
  return { version: 1, at: Date.now(), tables: tables as Snapshot["tables"] };
}

export const record = internalMutation({
  args: { day: v.string(), ok: v.boolean(), rows: v.number() },
  handler: async (ctx, { day, ok, rows }) => {
    await ctx.db.insert("backups", { day, ok, rows });
    const old = await ctx.db.query("backups").order("desc").take(200);
    for (const row of old.slice(60)) await ctx.db.delete("backups", row._id);
    if (!ok) await raiseAlert(ctx, "backup-failed");
    return null;
  },
});

export const run = internalAction({
  args: {},
  handler: async (ctx) => {
    if (!isBackupConnected()) return null;
    const day = new Date().toISOString().slice(0, 10);
    try {
      const store = bucket();
      const snapshot = await readAll(ctx);
      for (const { name, storageId } of snapshot.tables.contentImages) {
        /* الصورة اسمها عشوائي وما بتتغيرش، فبتتنسخ مرة واحدة. */
        if (await store.has(imageName(name))) continue;
        const file = await ctx.storage.get(storageId);
        if (file) await store.put(imageName(name), await seal(imageName(name), await file.arrayBuffer()));
      }
      await store.put(dataName(day), await seal(dataName(day), new TextEncoder().encode(JSON.stringify(snapshot))));
      const kept = await store.list("data/");
      for (const name of kept.slice(0, -KEEP)) await store.drop(name);
      const rows = Object.values(snapshot.tables).reduce((sum, list) => sum + list.length, 0);
      await ctx.runMutation(internal.backup.record, { day, ok: true, rows });
    } catch {
      console.error("backup: failed");
      await ctx.runMutation(internal.backup.record, { day, ok: false, rows: 0 });
    }
    return null;
  },
});

/* ———— الرجوع ———— */

const read = async (day: string) =>
  JSON.parse(new TextDecoder().decode(await open(dataName(day), await bucket().get(dataName(day))))) as Snapshot;

const counts = (snapshot: Snapshot) => TABLES.map((table) => `${table} ${snapshot.tables[table]?.length ?? 0}`).join(", ");

/** أسماء النسخ الموجودة. */
export const list = internalAction({ args: {}, handler: async () => await bucket().list("data/") });

/** بيفتح النسخة ويعد اللي فيها من غير ما يكتب حاجة. */
export const check = internalAction({
  args: { day: v.string() },
  handler: async (_, { day }): Promise<string> => counts(await read(day)),
});

export const restore = internalAction({
  args: { day: v.string() },
  handler: async (ctx, { day }): Promise<string> => {
    const snapshot = await read(day);
    const { tables } = snapshot;
    for (const { _id, _creationTime, storageId, ...image } of tables.contentImages) {
      void [_id, _creationTime, storageId];
      if (await ctx.runQuery(internal.content.findImage, { name: image.name })) continue;
      const bytes = await open(imageName(image.name), await bucket().get(imageName(image.name)));
      const stored = await ctx.storage.store(new Blob([bytes], { type: "image/webp" }));
      await ctx.runMutation(internal.backup.putImage, { image: JSON.stringify({ ...image, storageId: stored }) });
    }
    /* نسخة من قبل عداد المقالات مالهاش الجدول ده. */
    tables.articleReads ??= [];
    for (const table of ["requests", "contentPieces", "contentVersions", "articleReads"] as const)
      for (let i = 0; i < tables[table].length; i += 50)
        await ctx.runMutation(internal.backup.putRows, { table, rows: JSON.stringify(tables[table].slice(i, i + 50)) });
    const requestNumbers = new Map(tables.requests.map((row) => [row._id, row.number]));
    for (const chat of tables.waChats)
      await ctx.runMutation(internal.backup.putChat, {
        chat: JSON.stringify(chat),
        number: chat.requestId && requestNumbers.get(chat.requestId),
        messages: JSON.stringify(tables.waMessages.filter((message) => message.chatId === chat._id).slice(-1000)),
      });
    return counts(snapshot);
  },
});

/* السطور جاية من ملف متشفر بمفتاحنا، والشكل بيتراجع على تعريف الجدول وقت الحفظ. */
const clean = <T extends { _id: unknown; _creationTime: number }>(row: T) => {
  const { _id, _creationTime, ...rest } = row;
  void [_id, _creationTime];
  return rest;
};

export const putImage = internalMutation({
  args: { image: v.string() },
  handler: async (ctx, { image }) => {
    await ctx.db.insert("contentImages", JSON.parse(image));
    return null;
  },
});

export const putRows = internalMutation({
  args: { table: v.union(v.literal("requests"), v.literal("contentPieces"), v.literal("contentVersions"), v.literal("articleReads")), rows: v.string() },
  handler: async (ctx, { table, rows }) => {
    if (table === "requests")
      for (const row of JSON.parse(rows) as Doc<"requests">[]) {
        const found = await ctx.db
          .query("requests")
          .withIndex("by_number", (q) => q.eq("number", row.number))
          .first();
        if (!found) await ctx.db.insert("requests", { ...clean(row), createdAt: row.createdAt ?? row._creationTime });
      }
    if (table === "contentPieces")
      for (const row of JSON.parse(rows) as Doc<"contentPieces">[]) {
        const found = await ctx.db
          .query("contentPieces")
          .withIndex("by_key", (q) => q.eq("key", row.key))
          .first();
        if (!found) await ctx.db.insert("contentPieces", clean(row));
      }
    if (table === "contentVersions")
      for (const row of JSON.parse(rows) as Doc<"contentVersions">[]) {
        const found = await ctx.db
          .query("contentVersions")
          .withIndex("by_key_and_version", (q) => q.eq("key", row.key).eq("version", row.version))
          .first();
        if (!found) await ctx.db.insert("contentVersions", clean(row));
      }
    if (table === "articleReads")
      for (const row of JSON.parse(rows) as Doc<"articleReads">[]) {
        const found = await ctx.db
          .query("articleReads")
          .withIndex("by_slug_and_day", (q) => q.eq("slug", row.slug).eq("day", row.day))
          .first();
        if (!found) await ctx.db.insert("articleReads", clean(row));
      }
    return null;
  },
});

export const putChat = internalMutation({
  args: { chat: v.string(), number: v.optional(v.string()), messages: v.string() },
  handler: async (ctx, { chat, number, messages }) => {
    const { requestId: old, ...row } = clean(JSON.parse(chat) as Doc<"waChats">);
    void old;
    const found = await ctx.db
      .query("waChats")
      .withIndex("by_phone", (q) => q.eq("phone", row.phone))
      .first();
    if (found) return null;
    const request = number
      ? await ctx.db
          .query("requests")
          .withIndex("by_number", (q) => q.eq("number", number))
          .first()
      : null;
    const chatId = await ctx.db.insert("waChats", { ...row, requestId: request?._id });
    for (const message of JSON.parse(messages) as Doc<"waMessages">[])
      await ctx.db.insert("waMessages", { ...clean(message), chatId });
    return null;
  },
});
