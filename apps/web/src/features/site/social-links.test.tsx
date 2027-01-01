import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test } from "bun:test";
import { company } from "@content/company";
import { SocialLinks } from "./social-links";

const originalValue = process.env.SITE_LAUNCHED;
afterEach(() => {
  if (originalValue === undefined) delete process.env.SITE_LAUNCHED;
  else process.env.SITE_LAUNCHED = originalValue;
});

const shown = () =>
  renderToStaticMarkup(<SocialLinks className="" />).split("<a ").length - 1;

test("الحساب اللي من غير لينك بيظهر في المراجعة وبيختفي عن الجمهور", () => {
  delete process.env.SITE_LAUNCHED;
  expect(shown()).toBe(company.social.length);
  process.env.SITE_LAUNCHED = "true";
  expect(shown()).toBe(company.social.filter((item) => item.href).length);
});
