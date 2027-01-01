import { beforeEach, describe, expect, test } from "vitest";
import { api } from "./_generated/api";
import { owner, request, SERVER_KEY, setup } from "./testing.setup";

const all = {
  paginationOpts: { numItems: 100, cursor: null },
  from: "",
  to: "9999-12-31",
};

describe("عداد المقالات", () => {
  let t: ReturnType<typeof setup>;
  beforeEach(() => {
    t = setup();
  });
  const count = (event: "reads" | "finished", slug = "a", visitor = "v") =>
    t.mutation(api.articles.count, {
      serverKey: SERVER_KEY,
      visitor,
      slug,
      event,
    });
  const submit = (key: string, isTest: boolean, articles?: string[]) =>
    t.mutation(api.requests.submit, {
      serverKey: SERVER_KEY,
      visitor: "v",
      idempotencyKey: key,
      isTest,
      exclusive: false,
      request: request({ phone: `+2010000000${key}` }),
      articles,
    });

  test("كل حدث بيزود رقم المقال في يومه، والسطور للفريق بس", async () => {
    await count("reads");
    await count("reads", "a", "x");
    await count("finished");
    await count("reads", "b");
    const { as } = await owner(t);
    const { page } = await as.query(api.articles.rows, all);
    expect(page.map(({ day: _, ...row }) => row)).toEqual([
      {
        slug: "b",
        reads: 1,
        finished: 0,
        booking: 0,
        whatsapp: 0,
        requests: 0,
      },
      {
        slug: "a",
        reads: 2,
        finished: 1,
        booking: 0,
        whatsapp: 0,
        requests: 0,
      },
    ]);
    await expect(t.query(api.articles.rows, all)).rejects.toThrow("denied");
    expect(
      await t.query(api.articles.popular, {
        serverKey: SERVER_KEY,
        from: "2020-01-01",
      }),
    ).toEqual(expect.arrayContaining([{ slug: "a", count: 2 }]));
    await expect(
      t.mutation(api.articles.count, {
        serverKey: "x",
        visitor: "v",
        slug: "a",
        event: "reads",
      }),
    ).rejects.toThrow("denied");
  });

  test("زائر بيكرر كتير بيقف عند الحد من غير ما يعطل حد", async () => {
    for (let i = 0; i < 85; i++) await count("reads");
    await count("reads", "a", "other");
    const { as } = await owner(t);
    expect((await as.query(api.articles.rows, all)).page[0]!.reads).toBe(81);
  });

  test("الطلب بيتحسب لكل مقال اتقرا في الزيارة، ومش متسجل مع الطلب، والتجربة ما بتتحسبش", async () => {
    await submit("01", false, ["a", "b", "a"]);
    await submit("01", false, ["a"]);
    await submit("02", true, ["a"]);
    await submit("03", false);
    const { as } = await owner(t);
    const { page } = await as.query(api.articles.rows, all);
    expect(page.map(({ slug, requests }) => [slug, requests]).sort()).toEqual([
      ["a", 1],
      ["b", 1],
    ]);
    const saved = await t.run((ctx) => ctx.db.query("requests").collect());
    expect(saved).toHaveLength(3);
    for (const row of saved) expect(row).not.toHaveProperty("articles");
  });
});
