import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { applyEdits } from "@content/editable";
import { wrongValue, type Field } from "@content/fields";
import { addedPiece, checked, pieceFields, pieceKeys } from "./pieces";

const content = join(import.meta.dir, "../../../content");

describe("تعديل المحتوى من اللوحة", () => {
  test("كل ملف بيتعدل له اسم في اللوحة", () => {
    const written = readdirSync(content, { recursive: true, encoding: "utf8" })
      .filter((file) => file.endsWith(".ts"))
      .flatMap((file) => [
        ...readFileSync(join(content, file), "utf8").matchAll(
          /= editable\(\s*"([^"]+)"/g,
        ),
      ])
      .map((match) => match[1]!);
    expect(written.toSorted()).toEqual(pieceKeys.toSorted());
  });

  test("الكلام والصور بس اللي بيتعدلوا", () => {
    const paths = pieceKeys.flatMap((key) =>
      pieceFields(key).map(({ path }) => `${key}:${path}`),
    );
    expect(paths.length).toBeGreaterThan(4000);
    expect(
      paths.filter((path) =>
        /(?<!errors)\.(icon|slug|id|pick|dataPick|phone\w*|agree)$/.test(path),
      ),
    ).toEqual([]);
    expect(
      paths.filter((path) =>
        /^pages\/contact:booking\.questions\.\d+\.options/.test(path),
      ),
    ).toEqual([]);
  });

  test("التعديل الغلط أو اللي على خانة مقفولة بيتساب", () => {
    const edits = checked([
      {
        key: "pages/home",
        values: [
          { path: "hero.title", value: "عنوان جديد" },
          { path: "hero.titleEnd", value: "  " },
          { path: "hero.image.file", value: "https://example.com/x.svg" },
          { path: "__proto__.x", value: "لأ" },
          { path: "hero.toString", value: "لأ" },
        ],
      },
      { key: "__proto__", values: [{ path: "x", value: "لأ" }] },
    ]);
    expect(edits).toEqual({ "pages/home": { "hero.title": "عنوان جديد" } });
  });

  test("صفحة الهبوط بتتعدل من اللوحة، والمكتوبة منها ليها كلام أصلي", () => {
    expect(addedPiece("offer/asas")).toMatchObject({
      kind: "offer",
      page: "/offer/asas",
      written: true,
    });
    expect(addedPiece("offer/new-one")).toMatchObject({ written: false });
    expect(addedPiece("offer/Bad One")).toBeUndefined();
    const price = (key: string) =>
      pieceFields(key).find(({ path }) => path === "price.now")!.original;
    expect([price("offer/asas"), price("offer/new-one")]).toEqual([
      "54990",
      "",
    ]);
    const saved = [
      { path: "price.now", value: "49990" },
      { path: "icon", value: "لأ" },
      { path: "hidden", value: "1" },
    ];
    expect(checked([{ key: "offer/asas", values: saved }])).toEqual({
      "offer/asas": { "price.now": 49990, hidden: "1" },
    });
  });

  test("كل نوع خانة بيراجع قيمته", () => {
    const field = (type: Field["type"], original = ""): Field => ({
      path: "x",
      type,
      original,
    });
    const good: [Field["type"], string][] = [
      ["image", `media/${"a1".repeat(16)}-800x600`],
      ["date", "2027-03-31"],
      ["link", "https://facebook.com/sweed"],
      ["video", "dQw4w9WgXcQ"],
      ["number", "344"],
      ["approval", "2027-01-05 الموقع والسوشيال"],
    ];
    const bad: [Field["type"], string][] = [
      ["image", "../../etc/passwd"],
      ["date", "2027-13-31"],
      ["link", "javascript:alert(1)"],
      ["video", "<script>"],
      ["number", "1e9"],
      ["approval", "موافق"],
    ];
    for (const [type, value] of good)
      expect(wrongValue(field(type), value)).toBeUndefined();
    for (const [type, value] of bad)
      expect(wrongValue(field(type), value)).toBeString();
    expect(wrongValue(field("text", "كلمة"), "ا".repeat(81))).toBeString();
  });

  test("من غير طلب شغال المحتوى بيطلع من الملف", async () => {
    applyEdits({ "pages/home": { "hero.title": "عنوان جديد" } });
    const { home } = await import("@content/pages/home");
    expect(home.hero.title).toBe("نصنع العلامات");
    expect({ ...home.hero }.title).toBe("نصنع العلامات");
  });
});
