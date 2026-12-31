import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

/** T14-5 N6: زرار واتساب الثابت. */

const component = readFileSync(new URL("./floating-whatsapp.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("./floating-whatsapp.module.css", import.meta.url), "utf8");

describe("floating whatsapp, N6", () => {
  test("sits at the bottom start of the page, which is the left in an rtl page", () => {
    /* الصفحة من اليمين للشمال، فـ inset-inline-end هي الشمال. */
    expect(css).toContain("inset-inline-end: 1rem;");
    expect(css).not.toContain("inset-inline-start:");
    expect(css).toContain("inset-block-end: calc(1rem + env(safe-area-inset-bottom, 0px));");
    expect(css).toContain("position: fixed;");
  });

  test("is 52 by 52 with the brand green and a white icon", () => {
    expect(css).toContain("inline-size: 3.25rem;");
    expect(css).toContain("block-size: 3.25rem;");
    expect(css).toContain("background: #17694a;");
    expect(css).toContain("color: #ffffff;");
  });

  test("M15 slides it up, and stops for reduced motion", () => {
    expect(css).toContain("transform: translateY(150%);");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });

  test("hides when a form shows, and when it would cover a control", () => {
    expect(component).toContain("IntersectionObserver");
    expect(component).toContain("coversAControl");
    /* المقارنة بالمستطيلات، مش بنقط عينة: زرار ممكن يلمس الدايرة
       من غير ما يعدي على نقطة مختارة. */
    expect(component).toContain("getBoundingClientRect()");
    expect(component).toContain("setShown(scrolled && !formVisible && !coversAControl())");
  });

  test("is not on the campaign pages, and is named for a screen reader", () => {
    expect(component).toContain('pathname.startsWith("/go/")');
    expect(component).toContain('const label = "كلمنا واتساب"');
    expect(component).toContain('aria-label={label}');
  });
});
