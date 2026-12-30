import { describe, expect, test } from "bun:test";
import { aboutPageContent, type AboutMetric } from "@/content/about-page";
import { homepageContent } from "@/content/homepage";

describe("approved About page content", () => {
  test("keeps the approved narrative order", () => {
    expect(aboutPageContent.sectionIds).toEqual([
      "about-hero",
      "story",
      "promise",
      "methodology",
      "cta",
    ]);
  });

  // §10 بند 4: القسم بيفضل مكانه بتلات أرقام مؤقتة، والرقم 00 لحد ما
  // يبقى في أرقام عليها إثبات. والصفحة الرئيسية ما بتعرضش أي رقم.
  test("keeps the three About metrics as visible zero placeholders", () => {
    const aboutMetrics: readonly AboutMetric[] = aboutPageContent.numbers;

    expect(aboutMetrics).toHaveLength(3);
    expect(aboutMetrics.every((metric) => metric.value === 0)).toBe(true);
    expect(aboutMetrics.every((metric) => !metric.prefix && !metric.suffix)).toBe(true);
    expect(aboutMetrics.map((metric) => metric.label)).toEqual(["مشروع", "عميل", "مدينة"]);
    expect(homepageContent.stats).toHaveLength(0);
  });

  // A7: مفيش رأي مخترع، ولا اسم شخص، ولا شريك باسم مش حقيقي.
  test("publishes no invented opinion, partner or client name", () => {
    expect(aboutPageContent.testimonials.items).toHaveLength(3);
    expect(aboutPageContent.testimonials.items.every((item) => item.quote === "نص رأي العميل هنا")).toBe(true);
    expect(aboutPageContent.testimonials.items.every((item) => item.person === "اسم العميل")).toBe(true);
    expect(aboutPageContent.alliances.items).toHaveLength(4);
    expect(aboutPageContent.alliances.items.every((item) => item.title === "شعار الشريك")).toBe(true);
    expect(aboutPageContent.partners.placeholders).toHaveLength(8);
    expect(aboutPageContent.partners.placeholders.every((logo) => logo === "شعار العميل")).toBe(true);
    expect(aboutPageContent.team.members.map((member) => member.name)).toEqual([
      "محمد سويد",
      "مصطفى سويد",
      "محمود سويد",
      "أحمد شعلان",
    ]);
  });

  test("preserves Arabic-safe motion content boundaries", () => {
    expect(aboutPageContent.hero.lines).toHaveLength(2);
    expect(aboutPageContent.values.items).toHaveLength(4);
    expect(aboutPageContent.methodology.steps).toHaveLength(5);
  });
});
