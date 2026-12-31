import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "bun:test";
import { defaultNavItems, homeNavItems } from "./site-header.config";

const headerSource = readFileSync(join(import.meta.dir, "site-header.tsx"), "utf8");
const headerPartsSource = readFileSync(join(import.meta.dir, "site-header-parts.tsx"), "utf8");
const headerCss = readFileSync(join(import.meta.dir, "site-header.module.css"), "utf8");

describe("header diagnosis CTA", () => {
  test("keeps compact desktop and mobile diagnosis actions without leaking the mobile CTA into desktop layout", () => {
    expect(headerSource.match(/handleNavigationClick\(event, diagnosisHref\)/g)).toHaveLength(2);
    expect(headerSource.match(/احجز جلسة التشخيص/g)).toHaveLength(4);
    expect(headerSource).not.toContain("حمل الكتالوج");
    expect(headerSource).not.toContain("بروفايل الشركة");
    expect(headerSource).not.toContain("sweed-company-catalog");
    expect(headerSource).toContain("className={getBrandActionButtonClassName({ className: styles.desktopCta");
    expect(headerSource).toContain("<div className={styles.mobileCta}>");
    expect(headerSource).not.toContain("className={getBrandActionButtonClassName({ className: styles.mobileCta");
    expect(headerCss).toContain(".mobileCta {\n  display: none !important;");
    expect(headerSource).not.toContain("consultationHref");
  });

  test("uses the diagnosis label in the shared legacy header parts too", () => {
    expect(headerPartsSource).toContain("احجز جلسة التشخيص");
    expect(headerPartsSource).not.toContain("بروفايل الشركة");
    expect(headerPartsSource).not.toContain("حمل الكتالوج");
    expect(headerPartsSource).not.toContain("فتح كتالوج سويد");
  });

  // A6: الملف القديم اتشال خالص، والرابط لازم يرجع 404.
  test("no longer ships the 40-page company catalog PDF", () => {
    expect(existsSync(join(import.meta.dir, "../../../public/sweed-company-catalog.pdf"))).toBe(false);
  });

  /* T14-5 §7 الهيدر بند 3: الارتفاع بقى 64 على الكمبيوتر و56 على
     الموبايل، وكان 76. الاختبار اتعدل على الجديد زي ما القسم 13
     بيقول، وما اتمسحش. */
  test("keeps the approved compact navbar geometry instead of the oversized pill variant", () => {
    expect(headerCss).toContain("height: 65px;");
    expect(headerCss).toContain("min-height: 64px;");
    expect(headerCss).toContain("width: min(100% - 3rem, 1360px);");
    expect(headerCss).toContain("width: clamp(98px, 9vw, 118px);");
    expect(headerCss).not.toContain("height: 118px;");
    expect(headerCss).not.toContain("background: #e02269;");
  });

  // T14-5 §7 الهيدر بند 4: البند اسمه "تواصل معنا" مش "تواصل معنا".
  test("keeps the approved contact item in desktop and mobile navigation lists", () => {
    expect(defaultNavItems.some((item) => item.label === "تواصل معنا")).toBe(true);
    expect(homeNavItems.some((item) => item.label === "تواصل معنا")).toBe(true);
  });
});
