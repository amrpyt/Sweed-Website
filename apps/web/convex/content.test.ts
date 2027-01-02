import { beforeEach, describe, expect, test } from "vitest";
import { api } from "./_generated/api";
import { join, owner, SERVER_KEY, setup, totp, type T } from "./testing.setup";

let t: T;
beforeEach(() => {
  t = setup();
});

const key = "pages/home";
const title = (value: string) => [{ path: "hero.title", value }];
const live = () => t.query(api.content.published, { serverKey: SERVER_KEY });

describe("تعديل المحتوى", () => {
  test("المسودة ما بتظهرش للزوار غير بعد النشر، والنسخة القديمة بترجع", async () => {
    const { as } = await owner(t);
    await as.mutation(api.content.saveDraft, {
      key,
      values: title("أول"),
      revision: 0,
    });
    expect(await live()).toEqual([]);
    expect(await as.query(api.content.drafts, {})).toEqual([
      { key, values: title("أول") },
    ]);
    await as.mutation(api.content.publish, { key, revision: 1 });
    expect(await live()).toEqual([{ key, values: title("أول") }]);

    await as.mutation(api.content.saveDraft, {
      key,
      values: title("تاني"),
      revision: 2,
    });
    await as.mutation(api.content.publish, { key, revision: 3 });
    await as.mutation(api.content.restore, { key, version: 1, revision: 4 });
    expect(await live()).toEqual([{ key, values: title("أول") }]);
    const { piece, versions } = await as.query(api.content.piece, { key });
    expect(piece?.version).toBe(3);
    expect(versions.map(({ version, from }) => [version, from])).toEqual([
      [3, 1],
      [2, undefined],
      [1, undefined],
    ]);

    await as.mutation(api.content.restore, { key, version: 0, revision: 5 });
    expect(await live()).toEqual([]);
    const log = await as.query(api.staff.log, {});
    expect(
      log.filter(({ action }) => action.startsWith("content:")).length,
    ).toBe(6);
  });

  test("شخصين على نفس الصفحة ما بيمسحوش شغل بعض", async () => {
    const { as } = await owner(t);
    await as.mutation(api.content.saveDraft, {
      key,
      values: title("أول"),
      revision: 0,
    });
    await expect(
      as.mutation(api.content.saveDraft, {
        key,
        values: title("تاني"),
        revision: 0,
      }),
    ).rejects.toThrow("stale");
    await expect(
      as.mutation(api.content.publish, { key, revision: 0 }),
    ).rejects.toThrow("stale");
    await as.mutation(api.content.discardDraft, { key, revision: 1 });
    await expect(
      as.mutation(api.content.publish, { key, revision: 2 }),
    ).rejects.toThrow("nothing");
  });

  test("المحرر يعدل، ومسؤول الطلبات والزائر لأ", async () => {
    const boss = await owner(t);
    await boss.as.action(api.staff.confirm, {
      code: await totp(boss.uri, Date.now() + 30_000),
    });
    const code = async (role: "editor" | "requests", email: string) => {
      const { link } = await boss.as.action(api.staff.invite, {
        email,
        name: "موظف",
        role,
      });
      return (await join(t, link!, email)).as;
    };
    const editor = await code("editor", "editor@sweed.test");
    await editor.mutation(api.content.saveDraft, {
      key,
      values: title("أول"),
      revision: 0,
    });
    const clerk = await code("requests", "clerk@sweed.test");
    for (const person of [clerk, t]) {
      await expect(person.query(api.content.drafts, {})).rejects.toThrow(
        "denied",
      );
      await expect(
        person.mutation(api.content.publish, { key, revision: 1 }),
      ).rejects.toThrow("denied");
    }
    await expect(
      t.query(api.content.published, { serverKey: "x".repeat(40) }),
    ).rejects.toThrow("denied");
  });

  test("خدمة جديدة: مسودة، نشر، إخفاء، ورجوع، والمسودة بتفضل", async () => {
    const { as } = await owner(t);
    const key = "services/test-service";
    const name = [{ path: "name", value: "خدمة تجربة" }];
    const create = (slug: string) =>
      as.mutation(api.content.createService, { slug, name: "خدمة تجربة" });
    await create("test-service");
    await expect(create("test-service")).rejects.toThrow("slug-taken");
    await expect(create("Test Service")).rejects.toThrow("slug");
    await expect(
      t.mutation(api.content.createService, { slug: "x", name: "x" }),
    ).rejects.toThrow("denied");
    expect(await live()).toEqual([]);
    await expect(
      as.mutation(api.content.setHidden, { key, hidden: true, revision: 1 }),
    ).rejects.toThrow("nothing");

    await as.mutation(api.content.publish, { key, revision: 1 });
    await as.mutation(api.content.saveDraft, {
      key,
      values: [{ path: "name", value: "اسم جديد" }],
      revision: 2,
    });
    await as.mutation(api.content.setHidden, {
      key,
      hidden: true,
      revision: 3,
    });
    expect(await live()).toEqual([
      { key, values: [...name, { path: "hidden", value: "1" }] },
    ]);
    expect(await as.query(api.content.list, {})).toMatchObject([
      { key, name: "اسم جديد", hidden: true, waiting: true },
    ]);
    await as.mutation(api.content.setHidden, {
      key,
      hidden: false,
      revision: 4,
    });
    expect(await live()).toEqual([{ key, values: name }]);
    const actions = (await as.query(api.staff.log, {})).map(
      ({ action }) => action,
    );
    for (const action of ["content:service", "content:hide", "content:show"])
      expect(actions).toContain(action);
  });

  test("خدمة اتلغت قبل النشر بيتفتح لينكها، وفي حد لعدد الخدمات", async () => {
    const { as } = await owner(t);
    for (let i = 0; i < 30; i++)
      await as.mutation(api.content.createService, {
        slug: `s${i}`,
        name: "x",
      });
    await expect(
      as.mutation(api.content.createService, { slug: "more", name: "x" }),
    ).rejects.toThrow("many-services");
    await as.mutation(api.content.discardDraft, {
      key: "services/s3",
      revision: 1,
    });
    await as.mutation(api.content.createService, { slug: "s3", name: "y" });
  });

  test("مقال جديد: بيبدأ مسودة، وبياخد تاريخ أول نشر ويفضل عليه، وبيتخفي", async () => {
    const { as } = await owner(t);
    const key = "articles/test-article";
    const title = { path: "title", value: "مقال تجربة" };
    const article = { slug: "test-article", title: title.value };
    await as.mutation(api.content.createArticle, article);
    await expect(
      as.mutation(api.content.createArticle, article),
    ).rejects.toThrow("slug-taken");
    await expect(
      t.mutation(api.content.createArticle, article),
    ).rejects.toThrow("denied");
    const publish = (revision: number, day: string) =>
      as.mutation(api.content.publish, { key, revision, day });
    await publish(1, "2027-01-05");
    const dated = [title, { path: "date", value: "2027-01-05" }];
    expect(await live()).toEqual([{ key, values: dated }]);
    await as.mutation(api.content.saveDraft, {
      key,
      values: [title],
      revision: 2,
    });
    await publish(3, "2027-02-01");
    expect(await live()).toEqual([{ key, values: dated }]);
    await as.mutation(api.content.setHidden, {
      key,
      hidden: true,
      revision: 4,
    });
    expect(await as.query(api.content.list, {})).toMatchObject([
      { key, name: "مقال تجربة", hidden: true },
    ]);
  });

  test("صفحة هبوط: نسخة من عرض بتبدأ مسودة، والمكتوبة في الملفات بتتخفي وترجع", async () => {
    const { as } = await owner(t);
    const values = [
      { path: "name", value: "عرض تجربة" },
      { path: "code", value: "LP-03" },
    ];
    const create = { slug: "test-offer", values };
    await as.mutation(api.content.createOffer, create);
    await expect(as.mutation(api.content.createOffer, create)).rejects.toThrow(
      "slug-taken",
    );
    await expect(
      as.mutation(api.content.createOffer, { slug: "x", values: [] }),
    ).rejects.toThrow("too-long");
    await expect(t.mutation(api.content.createOffer, create)).rejects.toThrow(
      "denied",
    );
    expect(await live()).toEqual([]);
    const key = "offer/test-offer";
    await as.mutation(api.content.publish, { key, revision: 1 });
    expect(await live()).toEqual([{ key, values }]);

    const written = "offer/asas";
    const hide = (hidden: boolean, revision: number) =>
      as.mutation(api.content.setHidden, { key: written, hidden, revision });
    await hide(true, 0);
    expect((await live()).find((row) => row.key === written)?.values).toEqual([
      { path: "hidden", value: "1" },
    ]);
    await expect(hide(false, 0)).rejects.toThrow("stale");
    await hide(false, 1);
    expect((await live()).map((row) => row.key)).toEqual([key]);
  });

  test("مقال من ملفات الموقع ما بيتخفيش من هنا", async () => {
    const { as } = await owner(t);
    const key = "articles/ads-without-return";
    await as.mutation(api.content.saveDraft, {
      key,
      values: [{ path: "title.0", value: "عنوان" }],
      revision: 0,
    });
    await as.mutation(api.content.publish, {
      key,
      revision: 1,
      day: "2027-01-05",
    });
    expect(await live()).toEqual([
      { key, values: [{ path: "title.0", value: "عنوان" }] },
    ]);
    await expect(
      as.mutation(api.content.setHidden, { key, hidden: true, revision: 2 }),
    ).rejects.toThrow("nothing");
  });

  test("الصورة بتتحفظ باسمها وبترجع زي ما هي، والزائر ما يقدرش يرفع", async () => {
    const { as } = await owner(t);
    const name = "a1".repeat(16);
    const bytes = new Uint8Array([1, 2, 3]).buffer;
    const file = { serverKey: SERVER_KEY, name, bytes, width: 10, height: 5 };
    await expect(t.action(api.content.storeImage, file)).rejects.toThrow(
      "denied",
    );
    await as.action(api.content.storeImage, file);
    expect(
      new Uint8Array(
        (await t.action(api.content.image, { serverKey: SERVER_KEY, name }))!,
      ),
    ).toEqual(new Uint8Array(bytes));
    expect(
      await t.action(api.content.image, {
        serverKey: SERVER_KEY,
        name: "b2".repeat(16),
      }),
    ).toBeNull();
  });
});
