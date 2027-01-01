import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { CmsAdmin } from "./cms-admin";
import { cmsProjectSchema, cmsReviewSchema, kindsNeedingPermission } from "./contracts";

/** T14-5 N10: إدارة المحتوى. */

function read(relativePath: string) {
  return readFileSync(new URL(relativePath, import.meta.url), "utf8");
}

describe("content admin, N10", () => {
  test("the page does not open without an account, and says so", () => {
    const markup = renderToStaticMarkup(<CmsAdmin connected editor={null} />);
    expect(markup).toContain("ما بتفتحش من غير حساب");
    expect(markup).not.toContain("انشر");
  });

  test("a signed-in editor gets the four content types", () => {
    const markup = renderToStaticMarkup(<CmsAdmin connected editor="sweed@example.com" />);
    for (const label of ["مقال", "مشروع", "رأي عميل", "عضو فريق"]) {
      expect(markup).toContain(label);
    }
    expect(markup).toContain("عاين الأول");
  });

  test("a project or a review cannot be published without a recorded permission", () => {
    expect([...kindsNeedingPermission]).toEqual(["project", "review"]);

    const project = {
      slug: "a",
      name: "a",
      sector: "a",
      story: "a",
      problem: "a",
      result: "a",
      permissionGranted: false,
      published: true,
    };
    expect(cmsProjectSchema.safeParse(project).success).toBe(false);
    expect(cmsProjectSchema.safeParse({ ...project, permissionGranted: true }).success).toBe(true);
    /* مسودة من غير إذن مسموحة، النشر بس هو اللي ممنوع */
    expect(cmsProjectSchema.safeParse({ ...project, published: false }).success).toBe(true);

    const review = {
      text: "a",
      name: "a",
      activity: "a",
      permissionGranted: false,
      approvedOn: "2026-12-30",
      published: true,
    };
    expect(cmsReviewSchema.safeParse(review).success).toBe(false);
    expect(cmsReviewSchema.safeParse({ ...review, permissionGranted: true }).success).toBe(true);
  });

  test("the server refuses the same two things, so the browser is never the only guard", () => {
    const server = read("../../../convex/cms.ts");
    expect(server).toContain("ctx.auth.getUserIdentity()");
    expect(server).toContain('throw new Error("لازم تكون داخل بحسابك")');
    expect(server).toContain('throw new Error("مينفعش ينشر من غير إذن مسجل")');
    /* ما بياخدش هوية المستخدم من الـ arguments أبدا */
    expect(server).not.toContain("userId: v.string()");
  });

  test("there is no shared password anywhere, and the panel is closed to google", () => {
    const session = read("./server/editor-session.ts");
    expect(session).not.toMatch(/password|كلمة السر ?=|secret ?=/i);
    const route = read("../../app/(legacy)/admin/content/page.tsx");
    expect(route).toContain("robots: { index: false, follow: false }");
  });
});
