import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { services, serviceGroups } from "@/content/catalog";
import { servicesForm, servicesHero, servicesPartners } from "@/content/services-page";
import { ServicesPublicPage } from "./services-public-page";

/** T14-5 القسم 8.2: الستة أقسام بشكلهم وكلامهم زي ما البرومت كاتبه. */

const markup = renderToStaticMarkup(<ServicesPublicPage />);

describe("services page, section 8.2", () => {
  test("writes the header copy exactly as the brief does", () => {
    expect(servicesHero.title).toBe("قولنا إيه اللي تاعبك، ونقولك تبدأ بإيه");
    expect(servicesHero.lead).toBe(
      "16 خدمة، ومش محتاج تعرف أساميهم. اكتب المشكلة بكلامك وإحنا نطلعلك اللي يناسبها.",
    );
    expect(servicesHero.searchPlaceholder).toBe("مثلا الطلبات بتضيع");
    expect(servicesHero.quickFilters).toEqual([
      "محدش يعرفني",
      "الإعلانات بتخسر",
      "الشغل واقف عليا",
      "شكلي مش حلو",
      "الطلبات بتضيع",
    ]);
  });

  test("the lead number matches what the page actually lists", () => {
    expect(services).toHaveLength(16);
    expect(servicesHero.lead.startsWith(`${services.length} خدمة`)).toBe(true);
  });

  test("shows the seven catalog groups in order, each card with its four parts", () => {
    const names = serviceGroups.map((group) => group.name);
    expect(names).toHaveLength(7);
    let cursor = -1;
    for (const name of names) {
      const at = markup.indexOf(`>${name}</h2>`);
      expect(at).toBeGreaterThan(cursor);
      cursor = at;
    }
    for (const service of services) {
      expect(markup).toContain(service.name);
      expect(markup).toContain(service.problem);
      expect(markup).toContain(service.description);
    }
    /* زرارين لكل خدمة: التفاصيل واطلب الخدمة */
    expect([...markup.matchAll(/التفاصيل</g)]).toHaveLength(services.length);
    expect([...markup.matchAll(/اطلب الخدمة</g)]).toHaveLength(services.length);
  });

  test("gives the quick services their own anchor", () => {
    expect(markup).toContain('id="quick"');
  });

  test("keeps the six partner placeholders and the closing form", () => {
    expect(servicesPartners.title).toBe("ناس بنكمل بيهم الشغل");
    expect([...markup.matchAll(/data-placeholder="client-logo"/g)]).toHaveLength(servicesPartners.count * 2);
    expect(servicesForm.title).toBe("لسه محتار؟");
    expect(servicesForm.lead).toBe("ابعتلنا، وهنقولك بصراحة محتاج إيه ومش محتاج إيه");
    expect(markup).toContain('name="phone"');
  });

  test("drops what 8.2 says to remove", () => {
    expect(markup).not.toContain("images.unsplash\u002Ecom");
    expect(markup).not.toContain("\u0646\u0641\u062E\u0631 \u0628\u0634\u0631\u0627\u0643\u062A\u0646\u0627");
    expect(markup).not.toContain("trustedPartners");
  });
});
