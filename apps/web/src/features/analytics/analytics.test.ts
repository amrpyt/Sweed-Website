import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { analyticsEvents, sanitizePayload } from "@/lib/analytics";

/** T14-5 القسم 11: القياس. */

function read(relativePath: string) {
  return readFileSync(new URL(relativePath, import.meta.url), "utf8");
}

describe("analytics, section 11", () => {
  test("the eight events the brief lists, and nothing else", () => {
    expect([...analyticsEvents]).toEqual([
      "generate_lead",
      "whatsapp_click",
      "view_package",
      "quote_request",
      "catalog_download",
      "newsletter_signup",
      "qr_visit",
      "cookie_consent",
    ]);
  });

  test("a visitor's name, phone, email or message never leaves the device", () => {
    const clean = sanitizePayload({
      page: "/offers",
      name: "محمد",
      phone: "01000000000",
      email: "a@b.com",
      message: "عايز عرض",
      notes: "حاجة",
      city: "السادات",
      item: "PK1",
    });

    expect(clean).toEqual({ page: "/offers", item: "PK1" });
  });

  test("nothing is sent without an analytics id and the visitor's yes", () => {
    const source = read("../../lib/analytics.ts");
    expect(source).toContain("NEXT_PUBLIC_ANALYTICS_ID");
    expect(source).toContain("export function isAnalyticsOn()");
    expect(source).toContain("if (!isAnalyticsOn()) return false;");
  });

  test("the lead event fires only after the save succeeded", () => {
    const form = read("../lead-form/lead-form.tsx");
    const success = form.slice(form.indexOf("if (response.ok && body?.ok && body.requestId)"));
    expect(success).toContain('track("generate_lead", { page, source })');

    /* سطر الحدث نفسه: الصفحة والمصدر وبس، مفيش ولا قيمة من اللي
       الزائر كتبه. اسم الزائر بيفضل في الجهاز عشان رسالة الشكر. */
    const line = form.split("\n").find((row) => row.includes('track("generate_lead"')) ?? "";
    for (const banned of ["values.", "name", "phone", "email", "message"]) {
      expect(line.replace("generate_lead", "")).not.toContain(banned);
    }
  });

  test("the consent bar has two buttons of the same size", () => {
    const css = read("./consent-bar.module.css");
    expect(css).toContain("flex: 1 1 0;");
    const bar = read("./consent-bar.tsx");
    expect(bar).toContain("consentBar.accept");
    expect(bar).toContain("consentBar.decline");
  });
});
