import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { LegacyFooter } from "./legacy-footer";

describe("shared public footer", () => {
  // T14-5 القسم 7 الفوتر: كلمة SWEED العملاقة المقصوصة اتشالت.
  test("keeps the production shell hook without the oversized SWEED wordmark", () => {
    const html = renderToStaticMarkup(<LegacyFooter />);

    expect(html).toContain("sweed-common-footer");
    expect(html).not.toContain(">S</span><span>WEED</span>");
    expect(html).not.toContain("wordmark");
  });

  test("preserves contact, service, and legal routes", () => {
    const html = renderToStaticMarkup(<LegacyFooter />);

    expect(html).toContain("info@sweed.com");
    expect(html).toContain('/services/consulting');
    expect(html).toContain('/privacy');
    expect(html).toContain('/terms');
  });
});
