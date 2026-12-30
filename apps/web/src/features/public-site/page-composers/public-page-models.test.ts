import { describe, expect, test } from "bun:test";
import {
  getContactPageModel,
  getFaqPageModel,
  getPublicSiteShellData,
} from "./public-page-models";

describe("public-site page composers", () => {
  test("exposes shared shell data for public routes", () => {
    const shell = getPublicSiteShellData();

    expect(shell.navigation[0]?.href).toBe("/");
    expect(shell.contactAction.href).toBe("/contact");
  });

  test("builds the faq page model with a stable faq anchor", () => {
    const page = getFaqPageModel();

    expect(page.seo.title).toBe("الأسئلة الشائعة - سويد");
    expect(page.sections.map((section) => section.id)).toEqual(["faq"]);
    expect(page.sections[0]?.items).toHaveLength(4);
    expect(page.sections[0]?.items.some((item) => item.title === "ما الذي تقدمه سويد؟")).toBe(true);
  });

  test("builds the contact page model with a real contact form anchor and service options", () => {
    const page = getContactPageModel();

    expect(page.seo.title).toBe("تواصل معنا | سويد");
    expect(page.form.id).toBe("contact-form");
    expect(page.form.elementId).toBe("contact-inquiry-form");
    expect(page.form.serviceOptions.map((option) => option.value)).toEqual([
      "consulting",
      "branding",
      "digital-marketing",
      "development",
      "advertising",
      "media",
    ]);
    expect(page.sections.map((section) => section.id)).toEqual(["contact-info"]);
    expect(JSON.stringify(page)).not.toContain("ساعات العمل");
    expect(JSON.stringify(page)).not.toContain("24/7");
  });
});
