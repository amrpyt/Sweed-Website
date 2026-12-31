import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

/** T14-5 القسم 7، الهيدر. */

const css = readFileSync(new URL("./site-header.module.css", import.meta.url), "utf8");

function block(selector: string) {
  const at = css.indexOf(selector);
  expect(at).toBeGreaterThan(-1);
  return css.slice(at, css.indexOf("}", at));
}

describe("site header layout", () => {
  test("the order from the right is logo, menu, booking button", () => {
    /* الصف من اليمين للشمال، فـ order 1 هو أقصى اليمين. */
    expect(block(".logo {")).toContain("order: 1;");
    expect(block(".menuPanel {")).toContain("order: 2;");
    expect(block(".desktopCta,\n.menuButton {")).toContain("order: 3;");
  });

  test("64 tall on a computer and 56 on a phone, white, fixed, with the brief's line under it", () => {
    expect(block(".nav {")).toContain("min-height: 64px;");
    expect(css).toContain("min-height: 56px;");
    const header = block(".header {");
    expect(header).toContain("position: fixed;");
    expect(header).toContain("background: #ffffff;");
    expect(header).toContain("border-bottom: 1px solid #e6dff0;");
  });

  test("the open page is a dark pill with white text", () => {
    const active = block(".navList .activeLink {");
    expect(active).toContain("background: #261b3e;");
    expect(active).toContain("color: #ffffff;");
    expect(active).toContain("border-radius: 999px;");
    /* الأبيض على 261b3e بيدي 14، والوردي الباهت اللي كان قبله كان واطي. */
    expect(active).not.toContain("rgba(237, 32, 98");
  });

  test("the spacer matches the header, so nothing hides under it", () => {
    expect(block(".headerSpacer {")).toContain("height: 65px;");
    expect(css).toContain("height: 57px;");
  });
});
