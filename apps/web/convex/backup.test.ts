import { mkdir, mkdtemp, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join as path } from "node:path";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { api, internal } from "./_generated/api";
import { owner, request, SERVER_KEY, setup, totp, type T } from "./testing.setup";

let folder: string;
const KEYS = {
  BACKUP_ENDPOINT: "https://storage.test",
  BACKUP_BUCKET: "sweed",
  BACKUP_ACCESS_KEY_ID: "id",
  BACKUP_SECRET_ACCESS_KEY: "secret",
  BACKUP_KEY: Buffer.alloc(32, 7).toString("base64"),
};

/** مساحة تخزين بتفهم S3، وبتكتب في مجلد محلي بجد. */
async function storage(input: Request | string, init?: RequestInit) {
  const call = new Request(input, init);
  expect(call.headers.get("authorization")).toMatch(/^AWS4-HMAC-SHA256 Credential=id\/\d{8}\/auto\/s3\/aws4_request/);
  const url = new URL(call.url);
  const name = url.pathname.replace("/sweed/", "");
  const file = path(folder, name);
  if (url.searchParams.has("list-type")) {
    const names = await readdir(path(folder, url.searchParams.get("prefix")!)).catch(() => []);
    return new Response(names.map((item) => `<Key>${url.searchParams.get("prefix")}${item}</Key>`).join(""));
  }
  if (call.method === "PUT") {
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, new Uint8Array(await call.arrayBuffer()));
    return new Response(null);
  }
  if (!(await stat(file).catch(() => null))) return new Response(null, { status: 404 });
  if (call.method === "DELETE") await rm(file);
  return call.method === "GET" ? new Response(new Uint8Array(await readFile(file))) : new Response(null);
}

beforeEach(async () => {
  folder = await mkdtemp(path(tmpdir(), "sweed-backup-"));
  vi.stubGlobal("fetch", storage);
});
afterEach(async () => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  await rm(folder, { recursive: true, force: true });
});

const start = () => {
  const t = setup();
  Object.assign(process.env, KEYS);
  return t;
};
const all = (t: T, table: "requests" | "contentPieces" | "contentImages" | "backups" | "alerts") =>
  t.run((ctx) => ctx.db.query(table).collect());

test("نسخة كاملة على مجلد محلي متشفرة، وبترجع على قاعدة فاضية بنفس البيانات والصورة", async () => {
  const first = start();
  const { as } = await owner(first);
  await first.mutation(api.requests.submit, {
    serverKey: SERVER_KEY, visitor: "v", idempotencyKey: "k", isTest: true, exclusive: false, request: request(),
  });
  await as.mutation(api.content.saveDraft, { key: "pages/home", values: [{ path: "hero.title", value: "أول" }], revision: 0 });
  await as.mutation(api.content.publish, { key: "pages/home", revision: 1 });
  const picture = new Uint8Array([1, 2, 3, 4]);
  const name = "a".repeat(32);
  await as.action(api.content.storeImage, { serverKey: SERVER_KEY, name, bytes: picture.buffer, width: 2, height: 2 });
  await first.action(internal.backup.run, {});
  const [saved] = await all(first, "requests");
  expect(await all(first, "backups")).toMatchObject([{ ok: true, rows: 4 }]);

  const day = new Date().toISOString().slice(0, 10);
  expect(await readdir(path(folder, "images"))).toEqual([`${name}.enc`]);
  const raw = await readFile(path(folder, "data", `${day}.enc`));
  expect(raw.includes("عميل تجربة") || raw.includes("201000000000")).toBe(false);

  const second = start();
  const report = await second.action(internal.backup.restore, { day });
  await second.action(internal.backup.restore, { day });
  console.info(`رجوع النسخة: ${report}`);
  const back = (await all(second, "requests")) as { number: string; name: string; phone: string; createdAt?: number }[];
  expect(back).toHaveLength(1);
  expect(back[0]).toMatchObject({ number: (saved as { number: string }).number, name: "عميل تجربة", phone: "+201000000000", createdAt: saved!._creationTime });
  expect(await second.query(api.content.published, { serverKey: SERVER_KEY })).toEqual([
    { key: "pages/home", values: [{ path: "hero.title", value: "أول" }] },
  ]);
  expect(new Uint8Array((await second.action(api.content.image, { serverKey: SERVER_KEY, name }))!)).toEqual(picture);
});

test("بيفضل آخر 30 نسخة، والنسخة اللي اتلعب فيها أو مفتاحها غلط ما بتفتحش", async () => {
  const t = start();
  vi.useFakeTimers({ toFake: ["Date"] });
  for (let i = 0; i < 32; i++) {
    vi.setSystemTime(Date.parse("2027-01-01T01:17:00Z") + i * 24 * 60 * 60_000);
    await t.action(internal.backup.run, {});
  }
  const names = (await readdir(path(folder, "data"))).sort();
  expect([names.length, names[0], names.at(-1)]).toEqual([30, "2027-01-03.enc", "2027-02-01.enc"]);
  await writeFile(path(folder, "data/2027-01-04.enc"), await readFile(path(folder, "data/2027-01-05.enc")));
  await expect(t.action(internal.backup.check, { day: "2027-01-04" })).rejects.toThrow();
  process.env.BACKUP_KEY = Buffer.alloc(32, 8).toString("base64");
  await expect(t.action(internal.backup.check, { day: "2027-01-05" })).rejects.toThrow();
});

test("فشل التخزين بيطلع تنبيه، ومن غير إعدادات مفيش حاجة بتحصل", async () => {
  const t = start();
  vi.stubGlobal("fetch", async () => new Response(null, { status: 403 }));
  await t.action(internal.backup.run, {});
  expect(await all(t, "backups")).toMatchObject([{ ok: false }]);
  expect(await all(t, "alerts")).toMatchObject([{ kind: "backup-failed" }]);
  const quiet = setup();
  await quiet.action(internal.backup.run, {});
  expect(await all(quiet, "backups")).toEqual([]);
});

test("مدة الاحتفاظ: من غيرها مفيش مسح، وبعد ما تتحدد القديم بس بيتمسح", async () => {
  const t = setup();
  const boss = await owner(t);
  const save = (key: string, phone: string) =>
    t.mutation(api.requests.submit, {
      serverKey: SERVER_KEY, visitor: key, idempotencyKey: key, isTest: false, exclusive: false, request: request({ phone }),
    });
  await save("old", "+201000000001");
  await save("new", "+201000000002");
  const old = (await all(t, "requests"))[0]!;
  await t.run((ctx) => ctx.db.patch("requests", old._id as never, { updatedAt: Date.now() - 200 * 24 * 60 * 60_000 } as never));
  await t.mutation(internal.settings.removeOld, {});
  expect(await all(t, "requests")).toHaveLength(2);
  await expect(boss.as.mutation(api.settings.setRetention, { months: 6 })).rejects.toThrow("confirm");
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(Date.now() + 60_000);
  await boss.as.action(api.staff.confirm, { code: await totp(boss.uri) });
  await expect(boss.as.mutation(api.settings.setRetention, { months: 0 })).rejects.toThrow("months");
  await boss.as.mutation(api.settings.setRetention, { months: 6 });
  await t.mutation(internal.settings.removeOld, {});
  expect(await all(t, "requests")).toMatchObject([{ phone: "+201000000002" }]);
  const left = await t.run((ctx) => ctx.db.query("outbox").collect());
  expect(left.filter((row) => row.requestId === old._id)).toEqual([]);
});

test("الأعطال الكتير في ساعة بتطلع تنبيه واحد", async () => {
  const t = setup();
  for (let i = 0; i < 25; i++) await t.mutation(api.health.report, { serverKey: SERVER_KEY, kind: "error" });
  expect(await all(t, "alerts")).toMatchObject([{ kind: "many-errors" }]);
  expect(await t.query(api.health.ping, { serverKey: SERVER_KEY })).toBe(true);
  await expect(t.query(api.health.ping, { serverKey: "guess" })).rejects.toThrow("denied");
});
