import { expect, test } from "vitest";
import { api } from "./_generated/api";
import { owner, request, SERVER_KEY, setup } from "./testing.setup";

const first = { paginationOpts: { numItems: 100, cursor: null }, from: 0 };

test("سطور الإحصائيات من غير اسم ولا رقم، والتنزيل بيتسجل", async () => {
  const t = setup();
  const boss = await owner(t);
  await t.mutation(api.requests.submit, {
    serverKey: SERVER_KEY, visitor: "v", idempotencyKey: "k", isTest: false, exclusive: false,
    request: request({ message: "كلام خاص", utm: { source: "facebook", campaign: "يناير" }, qr: "office" }),
  });
  const { page } = await boss.as.query(api.stats.rows, first);
  expect(page).toMatchObject([{ isTest: false, status: "new", offer: "باقة الأساس", page: "/offers", utmSource: "facebook", utmCampaign: "يناير", qr: "office" }]);
  expect(JSON.stringify(page)).not.toMatch(/عميل تجربة|201000000000|كلام خاص|SW-/);
  expect((await boss.as.query(api.stats.rows, { ...first, from: Date.now() + 60_000 })).page).toEqual([]);

  await boss.as.mutation(api.stats.recordExport, {});
  const log = await t.run((ctx) => ctx.db.query("auditLog").collect());
  expect(log.map(({ action }) => action)).toContain("stats:export");
});

test("من غير دخول مفيش أرقام", async () => {
  const t = setup();
  await expect(t.query(api.stats.rows, first)).rejects.toThrow();
  await expect(t.mutation(api.stats.recordExport, {})).rejects.toThrow();
});
