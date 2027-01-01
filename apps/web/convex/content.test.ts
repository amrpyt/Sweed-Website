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
