import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { isAdvisorEnabled } from "./advisor-flag";

function read(relativePath: string) {
  return readFileSync(new URL(relativePath, import.meta.url), "utf8");
}

const visitorPages = [
  "../../components/layout/site-shell.tsx",
  "../../features/public-site/pages/legal-public-page.tsx",
  "../../features/site/pages/home/index.tsx",
  "../../features/site/shell/site-document.tsx",
  "../../features/public-site/pages/contact-public-page.tsx",
  "../../features/public-site/pages/faq-public-page.tsx",
  "../../features/diagnosis/diagnosis-public-page.tsx",
  "../../features/public-site/offers/offers-public-page.tsx",
  "../../features/products/products-public-page.tsx",
  "../../features/public-site/portfolio/portfolio-public-page.tsx",
  "../../features/public-site/articles/articles-public-page.tsx",
];

describe("visitor-facing AI advisor is switched off", () => {
  test("stays closed unless ADVISOR_ENABLED is exactly true", () => {
    for (const value of [undefined, "", "false", "0", "yes"]) {
      expect(isAdvisorEnabled(value)).toBe(false);
    }

    expect(isAdvisorEnabled("true")).toBe(true);
  });

  test("no visitor page mounts the advisor widget or its demo", () => {
    for (const page of visitorPages) {
      const source = read(page);

      expect(source).not.toContain("<AiAdvisorWidget");
      expect(source).not.toContain("<AutomationDemo");
    }
  });

  test("both advisor API routes answer 404 while the flag is closed", () => {
    for (const route of ["../../app/api/ai/advisor/route.ts", "../../app/api/openai-compatible/v1/[...path]/route.ts"]) {
      const source = read(route);

      expect(source).toContain("isAdvisorEnabled");
      expect(source).toContain("status: 404");
    }
  });

  test("no private upstream address is written in the code or the env sample", () => {
    const proxyRoute = read("../../app/api/openai-compatible/v1/[...path]/route.ts");
    const envSample = read("../../../../../.env.example");

    expect(proxyRoute).not.toContain("workers.dev");
    expect(envSample).not.toContain("workers.dev");
  });
});
