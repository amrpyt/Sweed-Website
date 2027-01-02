import { afterEach, describe, expect, test } from "bun:test";
import { join } from "node:path";
import { problems, temporaryItems } from "./check";
import * as newServices from "./new-services";
import { home } from "./pages/home";
import { temporary } from "./temporary";

const publicDir = join(import.meta.dir, "../public");
const check = (modules: Record<string, unknown>) =>
  problems(modules, publicDir).map(({ file, what }) => `${file}: ${what}`);

const launched = process.env.SITE_LAUNCHED;
afterEach(() => {
  if (launched === undefined) delete process.env.SITE_LAUNCHED;
  else process.env.SITE_LAUNCHED = launched;
});

describe("فحص المحتوى", () => {
  test("المحتوى الحالي سليم", () => {
    expect(
      check({
        "pages/home.ts": { home },
        "new-services.ts": { ...newServices },
      }),
    ).toEqual([]);
  });

  test("خانة فاضية أو صورة ناقصة أو لينك غلط بيوقفوا البناء برسالة واضحة", () => {
    expect(
      check({
        "pages/x.ts": {
          page: {
            title: " ",
            image: { file: "no-such-image", alt: "" },
            links: [{ href: "/no-such-page", label: "لينك" }],
          },
        },
      }),
    ).toEqual([
      "pages/x.ts: الخانة page.title فاضية",
      "pages/x.ts: الصورة no-such-image في page.image.file مش موجودة في content/images.ts",
      "pages/x.ts: اللينك /no-such-page في page.links[0].href مالوش صفحة",
    ]);
  });

  test("الموقع ما يتفتحش للجمهور وفيه جزء مؤقت من غير قرار", () => {
    process.env.SITE_LAUNCHED = "true";
    const waiting = Object.values(temporary).filter(({ launch }) => !launch);
    expect(
      check({}).filter((line) => line.includes("محتاج قرار")),
    ).toHaveLength(waiting.length);
  });

  test("الإيميل المش متأكد ما يتعرضش في الموقع المفتوح", () => {
    const shown = { "pages/x.ts": { page: { mail: "mailto:x@example.com" } } };
    const mail = (lines: string[]) =>
      lines.filter((line) => line.includes("الإيميل معروض"));
    expect(mail(check(shown))).toEqual([]);
    process.env.SITE_LAUNCHED = "true";
    expect(mail(check(shown))).toEqual([
      "pages/x.ts: الإيميل معروض في page.mail وهو لسه مش متأكد",
    ]);
  });

  test("قايمة المؤقت بتقول الملف والمكان", () => {
    for (const { file, what } of temporaryItems()) {
      expect(file).toBeTruthy();
      expect(what).toBeTruthy();
    }
  });
});
