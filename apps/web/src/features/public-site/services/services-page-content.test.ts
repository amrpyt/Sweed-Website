import { describe, expect, test } from "bun:test";
import { servicesPageSource } from "@/content/public-site/services-page";

describe("services executive source", () => {
  test("keeps the approved six-service journey and executive copy in order", () => {
    expect(servicesPageSource.hero.title).toBe("مش كل مشكلة محتاجة نفس الخدمة");
    expect(servicesPageSource.services.map((item) => item.id)).toEqual([
      "consulting",
      "branding",
      "digital-marketing",
      "development",
      "advertising",
      "media",
    ]);
    expect(servicesPageSource.services.map((item) => item.title)).toEqual([
      "الاستشارات وتطوير الأعمال",
      "البراند والهوية البصرية",
      "التسويق الشهري",
      "البرمجة والتطوير",
      "الدعاية واللوحات والمطبوعات",
      "المحتوى والفيديو",
    ]);
  });

  test("gives every service one explicit success indicator and one destination", () => {
    for (const service of servicesPageSource.services) {
      expect(service.successIndicator.length).toBeGreaterThan(10);
      expect(service.href).toMatch(/^\/services\//);
      expect(service.scope.length).toBeGreaterThanOrEqual(3);
    }
  });

  test("keeps the integrated path and final CTA as explicit route sections", () => {
    expect(servicesPageSource.integratedPath.id).toBe("integrated-path");
    expect(servicesPageSource.finalCta.id).toBe("services-cta");
  });
});
