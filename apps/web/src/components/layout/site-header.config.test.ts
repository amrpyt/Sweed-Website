import { describe, expect, test } from "bun:test";
import { defaultNavItems, footerQuickLinks, homeNavItems } from "./site-header.config";

/** T14-5 §7 الهيدر بند 4: الترتيب والروابط بالحرف. */
const pageRoutes = ["/", "/services", "/offers", "/portfolio", "/about", "/articles", "/contact"];
const pageLabels = ["الرئيسية", "الخدمات", "الباقات", "أعمالنا", "من نحن", "المقالات", "تواصل معنا"];

describe("public navigation route policy", () => {
  test("uses standalone routes on internal pages", () => {
    expect(defaultNavItems.map((item) => item.href)).toEqual(pageRoutes);
    expect(defaultNavItems.map((item) => item.label)).toEqual(pageLabels);
  });

  test("the homepage navigation is the same navigation", () => {
    // B8: كل اللينكات كانت /#home ومشتقاتها، فكانت بترمي الزائر على الرئيسية.
    expect(homeNavItems.map((item) => item.href)).toEqual(pageRoutes);
    expect(homeNavItems.some((item) => item.href.includes("#"))).toBe(false);
  });

  test("uses standalone page routes in the shared footer, and links the enterprise page", () => {
    /* N9: لينك الشركات الكبيرة في الفوتر، مش في القايمة الرئيسية. */
    expect(footerQuickLinks.map((item) => item.href)).toEqual([...pageRoutes.slice(0, -1), "/enterprise"]);
    expect(footerQuickLinks.some((item) => item.href.includes("#"))).toBe(false);
  });
});
