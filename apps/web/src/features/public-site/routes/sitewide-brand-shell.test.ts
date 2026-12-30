import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";

const marketingRoot = new URL("../../../app/(marketing)/", import.meta.url);

describe("sitewide SWEED brand shell", () => {
  test("no longer ships the retired demo routes", () => {
    for (const route of ["crm-ai-demo", "midu-clone"]) {
      expect(existsSync(new URL(`${route}/page.tsx`, marketingRoot))).toBe(false);
    }

    expect(existsSync(new URL("../../crm-ai-demo", import.meta.url))).toBe(false);
  });

  test("wraps the 404 state with the shared SWEED header and footer", () => {
    const source = readFileSync(new URL("../../../app/not-found.tsx", import.meta.url), "utf8");

    expect(source).toContain("LegacyHeader");
    expect(source).toContain("LegacyFooter");
    expect(source).toContain("الصفحة دي مش موجودة");
    expect(source).toContain("<ButtonLink href=\"/\">العودة للرئيسية</ButtonLink>");
  });
});
