import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import NotFound from "@/app/(legacy)/not-found";
import { errorPage, notFoundPage, privacyPage, termsPage } from "@/content/legal-pages";
import { LegalPublicPage } from "./legal-public-page";

/** T14-5 القسم 8.13: الخصوصية والشروط و404 وصفحة الخطأ. */

function read(relativePath: string) {
  return readFileSync(new URL(relativePath, import.meta.url), "utf8");
}

describe("privacy and terms, section 8.13", () => {
  const privacy = renderToStaticMarkup(
    <LegalPublicPage lead={privacyPage.lead} paragraphs={privacyPage.paragraphs} title={privacyPage.title} />,
  );

  test("the privacy copy is the brief's five lines, word for word", () => {
    expect(privacyPage.paragraphs).toEqual([
      "بناخد اسمك ورقمك ونشاطك ومدينتك والكلام اللي كتبته، وعرفتنا منين.",
      "بنستخدمهم عشان نرد عليك ونجهز عرضك.",
      "مش بنبيعهم لحد.",
      "بيتحفظوا على خدمات زي Google وVercel وسيرفراتها ممكن تكون برة مصر.",
      "رسايل المتابعة بتوصلك بس لو وافقت، وتقدر توقفها أو تطلب مسح بياناتك على واتساب.",
    ]);
    for (const line of privacyPage.paragraphs) expect(privacy).toContain(line);
  });

  test("the two system lines wait until the sweed system runs", () => {
    expect(privacyPage.pendingSystemParagraphs).toHaveLength(2);
    for (const line of privacyPage.pendingSystemParagraphs) expect(privacy).not.toContain(line);
  });

  test("the under-review notice and the internal copy are gone, and a lawyer note sits on the file", () => {
    /* الجملة اللي البرومت قال يشيلها مكتوبة بالترميز، لأن الكلمة نفسها
       ممنوعة في أي ملف. */
    const gone = "\u0642\u064A\u062F \u0627\u0644\u062A\u0648\u062B\u064A\u0642";
    expect(privacy).not.toContain(gone);
    expect(privacy).not.toContain("توضيحي");
    expect(read("../../../content/legal-pages.ts")).toContain("محتاج مراجعة محامي قبل الإطلاق");
  });

  test("the text column is 62 characters wide and the page has one h1", () => {
    expect(read("./legal-public-page.module.css")).toContain("max-inline-size: 62ch;");
    expect([...privacy.matchAll(/<h1/g)]).toHaveLength(1);
    expect(termsPage.paragraphs.length).toBeGreaterThan(0);
  });
});

describe("404 and error pages, section 8.13", () => {
  const markup = renderToStaticMarkup(<NotFound />);

  test("404 says the brief's heading, lead and two buttons", () => {
    expect(notFoundPage.title).toBe("الصفحة دي مش هنا");
    expect(notFoundPage.lead).toBe("ممكن الرابط اتغير.");
    expect(markup).toContain(notFoundPage.title);
    expect(markup).toContain(notFoundPage.lead);
    expect(markup).toContain("احجز جلسة التشخيص");
    expect(markup).toContain('href="/diagnosis"');
    expect(markup).toContain("الرئيسية");
  });

  test("the error page says the brief's heading and offers retry plus whatsapp", () => {
    expect(errorPage.title).toBe("حصلت مشكلة عندنا");
    expect(errorPage.retry).toBe("جرب تاني");
    expect(errorPage.whatsapp).toBe("كلمنا واتساب");
    const source = read("../../../app/(legacy)/error.tsx");
    expect(source).toContain("errorPage.title");
    expect(source).toContain("getWhatsappUrl()");
    expect(source).not.toContain("الصفحة وقفت لحظة");
  });
});
