import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

function readSource(path: string) {
  return readFileSync(join(import.meta.dir, path), "utf8");
}

describe("SWEED button optical alignment", () => {
  test("defines one Arabic optical-centering contract for controls", () => {
    const tokens = readSource("../../styles/tokens.css");

    expect(tokens).toContain("--control-text-leading: 1;");
    expect(tokens).toContain("--control-text-optical-shift:");
    expect(tokens).toContain("--control-padding-block-start:");
    expect(tokens).toContain("--control-padding-block-end:");
  });

  // T14-5 B4: الزرار الجديد بيوسط كلامه بـ flex من غير إزاحة محسوبة ولا
  // مربع أيقونة، فالمتغيرات القديمة --brand-action-* اتشالت.
  test("الزرار بيوسط كلامه بـ flex من غير إزاحة", () => {
    const css = readSource("brand-action-button.module.css");

    expect(css).toContain("display: inline-flex;");
    expect(css).toContain("align-items: center;");
    expect(css).toContain("justify-content: center;");
    expect(css).toContain("line-height: var(--type-button-leading);");
    expect(css).not.toContain("--brand-action-label-shift");
    expect(css).not.toContain("--brand-action-icon-size");
  });
});
