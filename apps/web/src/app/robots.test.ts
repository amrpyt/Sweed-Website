import { afterEach, describe, expect, test } from "bun:test";
import robots from "./robots";
import { isSiteLaunched } from "@/lib/site-launch";

const originalValue = process.env.SITE_LAUNCHED;

afterEach(() => {
  if (originalValue === undefined) delete process.env.SITE_LAUNCHED;
  else process.env.SITE_LAUNCHED = originalValue;
});

describe("search engine gate", () => {
  test("stays closed when SITE_LAUNCHED is missing", () => {
    delete process.env.SITE_LAUNCHED;

    expect(isSiteLaunched()).toBe(false);
    expect(robots().rules).toEqual({ userAgent: "*", disallow: "/" });
    expect(robots().sitemap).toBeUndefined();
  });

  test("stays closed for any value other than true", () => {
    for (const value of ["", "false", "0", "yes", "TRUE_LATER"]) {
      expect(isSiteLaunched(value)).toBe(false);
    }
  });

  test("opens only when SITE_LAUNCHED is true", () => {
    process.env.SITE_LAUNCHED = "true";

    expect(isSiteLaunched()).toBe(true);
    expect(robots().rules).toEqual({ userAgent: "*", allow: "/" });
    expect(robots().sitemap).toContain("/sitemap.xml");
  });
});
