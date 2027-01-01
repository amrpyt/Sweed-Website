import { afterEach, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { publicPolicy } from "@/lib/security-headers";
import { analyticsIds } from "./settings";
import { begin, track } from "./track";

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");

describe("القياس", () => {
  const real = { window: globalThis.window, document: globalThis.document, location: globalThis.location };
  afterEach(() => Object.assign(globalThis, real));

  test("مش موصول من غير رقم صحيح", () => {
    expect(analyticsIds({})).toBeNull();
    expect(analyticsIds({ GA_MEASUREMENT_ID: "  " })).toBeNull();
    expect(analyticsIds({ GA_MEASUREMENT_ID: "G-1');alert(1)" })).toBeNull();
    expect(analyticsIds({ GA_MEASUREMENT_ID: " G-ABC1234 " })).toEqual({ google: "G-ABC1234", meta: undefined });
    expect(analyticsIds({ META_PIXEL_ID: "1234567890" })).toEqual({ google: undefined, meta: "1234567890" });
  });

  test("سياسة الأمان ما بتسمحش لحد من برة غير للخدمة الموصولة", () => {
    expect(publicPolicy(null)).not.toMatch(/google|facebook/);
    expect(publicPolicy({ google: "G-ABC1234" })).not.toContain("facebook");
    expect(publicPolicy({ meta: "1234567890" })).not.toContain("google");
  });

  test("مفيش حدث قبل الموافقة، وبعدها بيتبعت اسم الصفحة بس", () => {
    const scripts: string[] = [];
    const page: Record<string, unknown> = {};
    Object.assign(globalThis, {
      window: page,
      location: { pathname: "/contact", search: "?name=secret" },
      document: {
        createElement: () => ({}),
        head: { append: (script: { src: string }) => scripts.push(script.src) },
      },
    });
    track("lead_saved");
    expect(page).toEqual({});
    expect(scripts).toEqual([]);

    begin({ google: "G-ABC1234" });
    track("lead_saved");
    expect(scripts).toEqual(["https://www.googletagmanager.com/gtag/js?id=G-ABC1234"]);
    const sent = (page.dataLayer as ArrayLike<unknown>[]).map((entry) => Array.from(entry));
    expect(sent.at(-1)).toEqual(["event", "generate_lead", { page: "/contact" }]);
  });

  test("حدث الطلب بيطلع من مكان واحد، بعد ما السيرفر يرد برقم محفوظ", () => {
    const source = read("../requests/send.ts");
    expect(source.match(/track\(/g)).toHaveLength(1);
    expect(source.indexOf("response.status === 201")).toBeLessThan(source.indexOf('track("lead_saved")'));
  });

  test("الزرارين بنفس الشكل والحجم", () => {
    expect(read("./consent.module.css")).toContain("grid-template-columns: 1fr 1fr;");
    expect(read("./consent.tsx").match(/<button/g)).toHaveLength(1);
  });
});
