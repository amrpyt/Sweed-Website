import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { services, monthlyPackages } from "@/content/catalog";
import { getServicePage, servicePages } from "@/content/service-pages";
import { ServiceDetailPublicPage } from "./service-detail-public-page";

/** T14-5 القسم 8.3: الستة صفحات من ملف واحد، و7 أقسام بنفس الترتيب. */

describe("service detail pages, section 8.3", () => {
  test("covers exactly the six pages the brief lists", () => {
    expect(servicePages.map((page) => page.slug)).toEqual([
      "consulting",
      "branding",
      "digital-marketing",
      "media",
      "advertising",
      "software-development",
    ]);
  });

  test("writes each page's H1, lead and block colour exactly as the table does", () => {
    const expected: Record<string, [string, string]> = {
      consulting: ["لو غبت أسبوع، الشغل يقف؟", "#ddd3ef"],
      branding: ["لو شيلنا اللوجو من تصميماتك، الناس هتعرف إنها بتاعتك؟", "#ffd9d3"],
      "digital-marketing": ["بتنزل بوستات كل يوم، ومحدش بيسأل؟", "#fff0ec"],
      media: ["فيديوهاتك حلوة، بس بتبيع؟", "#ddd3ef"],
      advertising: ["الناس بتعدي من قدام محلك ومش واخدة بالها؟", "#ffd9d3"],
      "software-development": ["لسه بتدور على طلب العميل في الواتساب؟", "#fff0ec"],
    };
    for (const page of servicePages) {
      const [title, surface] = expected[page.slug] ?? [];
      expect(page.title).toBe(title ?? "");
      expect(page.blockSurface).toBe(surface ?? "");
      expect(page.lead.length).toBeGreaterThan(40);
    }
  });

  test("gives every page the seven sections in the brief's order", () => {
    for (const page of servicePages) {
      const markup = renderToStaticMarkup(<ServiceDetailPublicPage page={page} />);
      const order = ["top", "problem", "deliverables", "steps", "example", "faq", "contact"];
      let cursor = -1;
      for (const id of order) {
        const at = markup.indexOf(`id="${id}"`);
        expect(at).toBeGreaterThan(cursor);
        cursor = at;
      }
      /* القسم 2: 3 نقط، و M5 على أول كلمتين */
      expect(page.problem.points).toHaveLength(3);
      expect(markup).toContain(`<mark>${page.problem.highlight}</mark>`);
      /* القسم 4: 4 خطوات */
      expect(page.steps).toHaveLength(4);
      /* القسم 6: 3 أسئلة، وسؤال واحد مفتوح في المرة */
      expect(page.faq).toHaveLength(3);
      for (const item of page.faq) {
        expect(markup).toContain(item.question);
        expect(markup).toContain(item.answer);
      }
      expect(markup).toContain('aria-expanded="false"');
    }
  });

  test("shows the catalog services each page owns, with what you receive", () => {
    for (const page of servicePages) {
      const markup = renderToStaticMarkup(<ServiceDetailPublicPage page={page} />);
      for (const id of page.serviceIds) {
        const service = services.find((entry) => entry.id === id);
        expect(service).toBeDefined();
        expect(markup).toContain(service?.name ?? "");
        expect(markup).toContain(service?.deliverables[0] ?? "");
        expect(markup).toContain(`/contact?service=${id}`);
      }
    }
  });

  test("the marketing page carries the three monthly tiers, the others do not", () => {
    const marketing = renderToStaticMarkup(<ServiceDetailPublicPage page={getServicePage("digital-marketing")!} />);
    for (const tier of monthlyPackages) expect(marketing).toContain(tier.name);
    /* قايمة الخدمة في الفورم فيها كل الكتالوج، فالفحص على قسم "هتستلم إيه"
       لوحده: الاستشارات مالهاش مستويات شهرية. */
    const consulting = renderToStaticMarkup(<ServiceDetailPublicPage page={getServicePage("consulting")!} />);
    const section = consulting.slice(consulting.indexOf('id="deliverables"'), consulting.indexOf('id="steps"'));
    for (const tier of monthlyPackages) expect(section).not.toContain(tier.name);
  });

  test("carries the extra links the table asks for, and no others", () => {
    expect(getServicePage("branding")?.extraLink?.href).toBe("/offers");
    expect(getServicePage("advertising")?.extraLink?.href).toBe("/products");
    expect(getServicePage("consulting")?.extraLink).toBeUndefined();
    expect(getServicePage("media")?.extraLink).toBeUndefined();
  });
});
