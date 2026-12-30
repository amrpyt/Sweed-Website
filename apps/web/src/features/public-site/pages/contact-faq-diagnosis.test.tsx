import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { company } from "@/content/company";
import { contactCard, contactHero } from "@/content/contact-page";
import { diagnosisForm, diagnosisHero, diagnosisOutcome, diagnosisProcess } from "@/content/diagnosis-page";
import { faqGroupLabels, faqItems } from "@/content/faq";
import { faqHero } from "@/content/faq-page";
import { DiagnosisPublicPage } from "@/features/diagnosis/diagnosis-public-page";
import { ContactPublicPage } from "./contact-public-page";
import { FaqPublicPage } from "./faq-public-page";

/** T14-5 الأقسام 8.9 و8.10 و8.11. */

describe("contact page, section 8.9", () => {
  const full = renderToStaticMarkup(<ContactPublicPage />);
  /* الهيدر والفوتر مشتركين، فالاختبار بيبص على جسم الصفحة بس. */
  const markup = full.slice(full.indexOf('<main id="main">'), full.indexOf("</main>"));

  test("is one L9 with the brief's heading as the page H1", () => {
    expect(contactHero.title).toBe("كلمنا، وهنرد في دقايق");
    expect(contactHero.lead).toBe("خلال 5 دقايق، وأقصى حاجة 15 في مواعيد الشغل.");
    expect(markup).toContain("<h1");
    expect(markup).toContain(contactHero.title);
    expect(markup).toContain(contactHero.lead);
    expect([...markup.matchAll(/<h1/g)]).toHaveLength(1);
  });

  test("the card carries all five ways to reach sweed", () => {
    for (const label of [
      contactCard.whatsapp,
      contactCard.phone,
      contactCard.email,
      contactCard.address,
      contactCard.hours,
    ]) {
      expect(markup).toContain(label);
    }
    expect(markup).toContain(company.phone);
    expect(markup).toContain(company.email);
    expect(markup).toContain(company.address);
    expect(markup).toContain(company.hours);
    /* الأرقام والإيميل جوه bdi عشان ما يتقلبوش في سطر عربي */
    expect(markup).toContain(`<bdi dir="ltr">${company.phone}</bdi>`);
  });

  test("the map button searches google maps and embeds no map", () => {
    expect(markup).toContain(contactCard.mapAction);
    expect(markup).toContain("google.com/maps/search/");
    expect(markup).not.toContain("<iframe");
  });

  test("drops the fusha copy the brief lists", () => {
    /* الكلمات نفسها ممنوعة في الملف، فمكتوبة هنا بالترميز. */
    for (const gone of [
      "\u0627\u0644\u0645\u0648\u062B\u0642\u0629",
      "\u062E\u0644\u0627\u0644 \u064A\u0648\u0645 \u0639\u0645\u0644",
      "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A",
      "\u0627\u0628\u062F\u0623 \u0645\u062D\u0627\u062F\u062B\u0629 \u0645\u0628\u0627\u0634\u0631\u0629",
    ]) {
      expect(markup).not.toContain(gone);
    }
  });
});

describe("diagnosis page, section 8.10", () => {
  const markup = renderToStaticMarkup(<DiagnosisPublicPage />);

  test("ships the four sections in the brief's order", () => {
    const order = ["top", "outcome", "process", "faq"];
    let cursor = -1;
    for (const id of order) {
      const at = markup.indexOf(`id="${id}"`);
      expect(at).toBeGreaterThan(cursor);
      cursor = at;
    }
  });

  test("writes the hero and the four outcomes exactly as the brief does", () => {
    expect(diagnosisHero.title).toBe("ساعة واحدة، وتعرف إيه اللي واقف في شغلك");
    expect(diagnosisHero.lead).toBe("مع محمد سويد أو استشاري من الفريق، أونلاين أو في المقر.");
    expect(diagnosisOutcome.points).toEqual([
      "وضعك النهارده",
      "أهم 3 حاجات معطلاك",
      "تبدأ بإيه الأول",
      "ملخص مكتوب في نفس اليوم",
    ]);
    for (const point of diagnosisOutcome.points) expect(markup).toContain(point);
    expect(diagnosisProcess.steps).toHaveLength(3);
    for (const step of diagnosisProcess.steps) expect(markup).toContain(step);
  });

  test("the form takes the two optional extras and warns the slot is a request", () => {
    expect(markup).toContain(diagnosisForm.placeLabel);
    expect(markup).toContain(diagnosisForm.timeLabel);
    expect(markup).toContain(diagnosisForm.timeHint);
    expect(markup).toContain(diagnosisForm.note);
    expect(markup).toContain('name="place"');
    expect(markup).toContain('name="slot"');
    for (const option of diagnosisForm.placeOptions) expect(markup).toContain(option);
  });
});

describe("faq page, section 8.11", () => {
  const markup = renderToStaticMarkup(<FaqPublicPage />);

  test("asks براحتك and groups the questions into four tabs", () => {
    expect(faqHero.title).toBe("اسأل براحتك");
    expect(markup).toContain(faqHero.title);
    expect(Object.values(faqGroupLabels)).toEqual(["الجلسة", "الشغل", "الباقات", "المكان"]);
    for (const label of Object.values(faqGroupLabels)) expect(markup).toContain(label);
    expect([...markup.matchAll(/role="tab"/g)]).toHaveLength(4);
    expect([...markup.matchAll(/aria-selected="true"/g)]).toHaveLength(1);
  });

  test("opens on the session group and keeps all eighteen questions in one file", () => {
    expect(faqItems).toHaveLength(18);
    for (const item of faqItems.filter((entry) => entry.group === "session")) {
      expect(markup).toContain(item.question);
    }
    /* الكلام اللي كان للمبرمجين اتشال خالص */
    for (const gone of ["Sanity", "Mastra", "faqGroups"]) {
      expect(markup).not.toContain(gone);
    }
    expect(existsSync(join(import.meta.dir, "public-page-shell.tsx"))).toBe(false);
  });
});
