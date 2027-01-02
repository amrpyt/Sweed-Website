import { afterEach, describe, expect, test } from "bun:test";
import { Glob } from "bun";
import { readFileSync } from "node:fs";
import { publicPolicy } from "@/lib/security-headers";
import { analyticsIds } from "./settings";
import { privateLink } from "./private";
import { countReading, pressOf, readArticles, SECONDS } from "./reads";
import { begin, choice, choose, track } from "./track";

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");

/** صفحة مقال مفتوحة قدام زائر، من غير متصفح. */
const page = ["window", "document", "location", "sessionStorage", "fetch"] as const;
const real = Object.fromEntries(page.map((name) => [name, globalThis[name]]));
function openArticle() {
  const saved = new Map<string, string>();
  const sent: unknown[] = [];
  Object.assign(globalThis, {
    window: {},
    location: { pathname: "/articles/test-article" },
    document: { hidden: false, querySelector: () => ({}), createElement: () => ({}), head: { append: () => {} } },
    sessionStorage: {
      getItem: (name: string) => saved.get(name) ?? null,
      setItem: (name: string, value: string) => saved.set(name, value),
    },
    fetch: async (_: string, { body }: { body: string }) => void sent.push(JSON.parse(body)),
  });
  let second = () => {};
  let end: (entries: { isIntersecting: boolean }[]) => void = () => {};
  let click: (event: object) => void = () => {};
  countReading({
    on: (_target: unknown, _type: string, run: typeof click) => (click = run),
    every: (_ms: number, run: () => void) => (second = run),
    watch: (run: typeof end) => ((end = run), { observe: () => {} }),
  } as never);
  return {
    saved,
    sent,
    finish: () => end([{ isIntersecting: true }]),
    wait: () => Array.from({ length: SECONDS }, second),
    press: (href: string) => click({ target: { closest: () => ({ getAttribute: () => href }) } }),
  };
}

/* القياس لما يشتغل ما بيقفلش غير مع صفحة جديدة، فاختبار قبل الموافقة لازم يبقى أول واحد. */
describe("قراية المقالات قبل الموافقة", () => {
  afterEach(() => void Object.assign(globalThis, real));
  test("مفيش عد ولا حاجة بتتحفظ على الجهاز", () => {
    const { saved, sent, finish, wait, press } = openArticle();
    finish();
    wait();
    press("/contact");
    expect([sent, readArticles(), saved.size]).toEqual([[], [], 0]);
  });
});

describe("القياس", () => {
  const real = { window: globalThis.window, document: globalThis.document, location: globalThis.location, localStorage: globalThis.localStorage };
  afterEach(() => Object.assign(globalThis, real));

  test("مش موصول من غير رقم صحيح", () => {
    expect(analyticsIds({})).toBeNull();
    expect(analyticsIds({ GA_MEASUREMENT_ID: "  " })).toBeNull();
    expect(analyticsIds({ GA_MEASUREMENT_ID: "G-1');alert(1)" })).toBeNull();
    expect(analyticsIds({ GA_MEASUREMENT_ID: " G-ABC1234 " })).toEqual({ google: "G-ABC1234", meta: undefined });
    expect(analyticsIds({ META_PIXEL_ID: "1234567890" })).toEqual({ google: undefined, meta: "1234567890" });
    expect(analyticsIds({ CLARITY_PROJECT_ID: " abcde12345 " })).toEqual({ clarity: "abcde12345" });
    expect(analyticsIds({ CLARITY_PROJECT_ID: "a/../b?x=1" })).toBeNull();
  });

  test("سياسة الأمان ما بتسمحش لحد من برة غير للخدمة الموصولة", () => {
    expect(publicPolicy(null)).not.toMatch(/google|facebook|clarity|bing/);
    expect(publicPolicy({ google: "G-ABC1234" })).not.toContain("facebook");
    expect(publicPolicy({ meta: "1234567890" })).not.toMatch(/google|clarity/);
    expect(publicPolicy({ clarity: "abcde12345" })).toMatch(/script-src [^;]*clarity\.ms/);
    expect(publicPolicy({ clarity: "abcde12345" })).not.toMatch(/google|facebook/);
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

    begin({ google: "G-ABC1234", clarity: "abcde12345" });
    track("lead_saved");
    expect(scripts).toEqual([
      "https://www.googletagmanager.com/gtag/js?id=G-ABC1234",
      "https://www.clarity.ms/tag/abcde12345",
    ]);
    const sent = (page.dataLayer as ArrayLike<unknown>[]).map((entry) => Array.from(entry));
    expect(sent.at(-1)).toEqual(["event", "generate_lead", { page: "/contact" }]);
    expect((page.clarity as { q: unknown[] }).q).toEqual([
      ["consentv2", { ad_Storage: "denied", analytics_Storage: "granted" }],
      ["event", "generate_lead"],
    ]);
  });

  test("اللي وافق قبل تسجيل التصفح بيتسأل تاني لما يتوصل", () => {
    const saved = new Map<string, string>();
    Object.assign(globalThis, {
      localStorage: { getItem: (name: string) => saved.get(name) ?? null, setItem: (name: string, value: string) => saved.set(name, value) },
    });
    choose({ google: "G-ABC1234" }, "yes");
    expect(choice({ google: "G-ABC1234" })).toBe("yes");
    expect(choice({ google: "G-ABC1234", clarity: "abcde12345" })).toBeNull();
  });

  test("كل مكان الزائر بيكتب فيه متغطي من التسجيل", () => {
    const site = new URL("../", import.meta.url);
    const typed = [...new Glob("{site,ask-sweed}/**/*.tsx").scanSync(site.pathname)].filter((file) =>
      [...readFileSync(new URL(file, site), "utf8").matchAll(/<(?:input|textarea)[^>]*>/g)].some(([tag]) => !tag.includes('type="range"')),
    );
    /* الخانات دي جوه booking-desk المتغطي كله. */
    const inside = ["site/pages/contact/booking-questions.tsx"];
    expect(typed.length).toBeGreaterThan(3);
    for (const file of typed.filter((name) => !inside.includes(name)))
      expect(readFileSync(new URL(file, site), "utf8"), file).toContain("{...unrecorded}");
  });

  test("رسالة الواتساب ما بتبانش في عنوان اللينك", () => {
    expect(privateLink("https://wa.me/201000000000?text=secret").href).toBe("https://wa.me/201000000000");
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

describe("قراية المقالات بعد الموافقة", () => {
  afterEach(() => void Object.assign(globalThis, real));

  test("الحجز وواتساب سويد بس اللي بيتحسبوا، مش زرار المشاركة", () => {
    expect(pressOf("/contact")).toBe("booking");
    expect(pressOf("/contact?service=x")).toBe("booking");
    expect(pressOf("https://wa.me/201000000000?text=x")).toBe("whatsapp");
    for (const href of ["https://wa.me/?text=x", "/contacts", "/services", "", "tel:+20"])
      expect(pressOf(href), href).toBeUndefined();
  });

  test("كل حاجة مرة واحدة في الزيارة", () => {
    const { sent, finish, wait, press } = openArticle();
    begin({});
    finish();
    wait();
    press("https://wa.me/?text=x");
    press("/contact");
    press("/contact");
    const slug = "test-article";
    expect(sent).toEqual([
      { slug, event: "reads" },
      { slug, event: "finished" },
      { slug, event: "booking" },
    ]);
    expect(readArticles()).toEqual([slug]);
  });
});
