import { afterEach, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseFragment, type DefaultTreeAdapterTypes as Tree } from "parse5";
import { renderToStaticMarkup } from "react-dom/server";
import { publicOnly } from "@content/approval";
import { home } from "@content/pages/home";
import { shell } from "@content/shell";
import { SiteFooter } from "../../shell/site-footer";
import { SiteHeader } from "../../shell/site-header";
import { HomePage } from ".";

const references = resolve(
  import.meta.dir,
  "../../../../../../../references/approved-t14-6/texts",
);
const approved = (name: string) =>
  readFileSync(resolve(references, `${name}.txt`), "utf8")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

/** النص الظاهر سطر سطر، بنفس طريقة ملفات texts. */
function visibleText(markup: string): string[] {
  const lines: string[] = [];
  const walk = (node: Tree.ChildNode) => {
    if (node.nodeName === "svg" || node.nodeName === "script") return;
    /* علامات اضغط واسحب إضافة بعد الاعتماد، والباقي لازم يفضل سطر سطر. */
    if ("attrs" in node && node.attrs.some(({ name }) => name === "data-cue"))
      return;
    if ("value" in node && node.nodeName === "#text") {
      const line = node.value.replace(/\s+/g, " ").trim();
      if (line) lines.push(line);
    }
    if ("childNodes" in node) node.childNodes.forEach(walk);
  };
  parseFragment(markup).childNodes.forEach(walk);
  return lines;
}

const launched = process.env.SITE_LAUNCHED;
afterEach(() => {
  if (launched === undefined) delete process.env.SITE_LAUNCHED;
  else process.env.SITE_LAUNCHED = launched;
});

describe("الرئيسية المعتمدة", () => {
  const markup = renderToStaticMarkup(<HomePage />);

  /* الفرق الوحيد: رسالة الفيديو بقت بتقول الحقيقة، إنه لسه بيتجهز. */
  test("كلامها هو المعتمد سطر سطر وبنفس الترتيب", () => {
    expect(visibleText(markup)).toEqual(
      approved("home").map((line) =>
        line === "الفيديو التعريفي بيشتغل هنا في الموقع نفسه"
          ? shell.videoPending
          : line,
      ),
    );
  });

  test("الهيدر والفوتر كلامهم هو المعتمد", () => {
    const year = (lines: string[]) =>
      lines.map((line) => line.replace(/© \d{4}/, "©"));
    expect(
      visibleText(renderToStaticMarkup(<SiteHeader active="home" />)),
    ).toEqual(approved("_header"));
    expect(year(visibleText(renderToStaticMarkup(<SiteFooter />)))).toEqual(
      year(approved("_footer")),
    );
  });

  test("مفيش صورة من غير وصف أو مقاس، ومفيش لينك فاضي", () => {
    for (const [image] of markup.matchAll(/<img[^>]*>/g)) {
      expect(image).toContain("alt=");
      expect(image).toMatch(/width=|aspect-ratio/);
    }
    expect(markup).not.toMatch(/href="(#|)"/);
    expect(renderToStaticMarkup(<SiteHeader />)).not.toMatch(/href="(#|)"/);
  });
});

describe("اللي مستني موافقة", () => {
  const items = [
    { name: "مستني", approval: null },
    { name: "موافق", approval: { date: "2027-01-01", scope: "الاسم والصورة" } },
  ];

  test("بيظهر في المراجعة بس", () => {
    delete process.env.SITE_LAUNCHED;
    expect(publicOnly(items)).toHaveLength(2);
  });

  test("وبيختفي لوحده بعد فتح الموقع", () => {
    process.env.SITE_LAUNCHED = "true";
    expect(publicOnly(items).map((item) => item.name)).toEqual(["موافق"]);
  });
});

test("القايمة الرئيسية بتودي على صفحات حقيقية", () => {
  for (const item of shell.header.nav) expect(item.href).toMatch(/^\/[a-z]*$/);
  expect(Object.keys(home)).toContain("contact");
});
