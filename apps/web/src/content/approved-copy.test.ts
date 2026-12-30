import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

/**
 * T14-5 القسم 10، "اختبار ثابت يمنع رجوع القديم".
 *
 * الاختبار ده بيقرا كل ملفات src و packages ما عدا نفسه، ويفشل لو لقى أي
 * كلمة من اللي القسم 10 منعها. الفكرة إن الكلام القديم ما يرجعش تاني من
 * غير ما حد ياخد باله، سواء من merge أو من نسخ ولصق.
 */

const repoRoot = resolve(import.meta.dir, "../../../..");
const selfPath = resolve(import.meta.dir, "approved-copy.test.ts");

/** القسم 10: الاستثناء الوحيد لأرقام الجنيه. */
const priceException = resolve(import.meta.dir, "ads-without-return-article.ts");

const scanRoots = [
  resolve(repoRoot, "apps/web/src"),
  resolve(repoRoot, "packages"),
];

const scanExtensions = new Set([".ts", ".tsx", ".css", ".mjs", ".js"]);
const skipDirectories = new Set(["node_modules", ".next", "dist", "build", "coverage", ".turbo"]);

function collectFiles(root: string): string[] {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir)) {
      if (skipDirectories.has(entry)) continue;
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else if (scanExtensions.has(entry.slice(entry.lastIndexOf(".")))) out.push(full);
    }
  };
  walk(root);
  return out;
}

const files = scanRoots
  .flatMap(collectFiles)
  .filter((file) => file !== selfPath);

/**
 * كلمة "فين" كاملة وبحروف الجر، من غير ما تمسك كلمة زي "ملفين".
 * الشكل ده مكتوب في القسم 10 بالحرف.
 */
const feenPattern = /(?<![\u0621-\u064A])[\u0648\u0641\u0644\u0628\u0645]?\u0641\u064A\u0646(?![\u0621-\u064A])/u;

/** القسم 10: أي رقم بعده جنيه أو EGP أو ج.م. */
const pricePattern = /\d[\d,.\s]*\s*(?:جنيه|EGP|ج\.?\s?م)/u;

/**
 * سطر فيه الكلمة دي بيتعدى. ده للكود اللي بيشيل الكلمة الممنوعة بنفسه،
 * زي الريجيكس اللي بيمسح لينكات السيرفر القديم: الكلمة هنا جزء من
 * العلاج مش جزء من كلام الموقع.
 */
const exceptionMarker = "approved-copy-exception:";

function linesWith(content: string, needle: (line: string) => boolean) {
  return content
    .split("\n")
    .filter((line) => !line.includes(exceptionMarker))
    .some(needle);
}

const bannedPhrases = [
  // —— الاسم والسلوجن والباقات القديمة، القسم 4
  "للاستشارات الإدارية والتسويقية",
  "معًا ستصل",
  "معاً ستصل",
  "انطلاقة",
  "تحول رقمي",
  "البوصلة",
  "بوصلة",
  "تحديد الاتجاه",
  "الاتجاه الصح",
  "بناء المسار",
  "شراكة الوصول",
  "ونلتزم معك بالوصول",
  // —— كلام الشركات الكبيرة
  "منظومة",
  "خارطة طريق",
  "استراتيجية",
  "منهجية",
  "مخرجات",
  "تموضع",
  // —— أسماء ناس وشركات مخترعة
  "أحمد عبدالله",
  "سارة الشريف",
  "كريم فوزي",
  "نورهان عادل",
  "هشام رمضان",
  "دينا الجندي",
  "محمود سالم",
  "طارق عبد العزيز",
  "ياسمين فؤاد",
  "مطبعة الأهرام الحديثة",
  "استوديو فريم ميديا",
  "شركة تك بريدج",
  "مكتب المسار للمحاماة",
  "مصنع النخبة",
  // —— ادعاءات من غير إثبات
  "نطاق معتمد",
  "سعر معتمد",
  "قيد التوثيق",
  "ضابط النشر",
  "خلال يوم عمل",
  "2009",
  // —— السيرفر القديم وملفات من برة ولينكات ميتة
  "coderaai",
  "images.unsplash.com",
  'href="#"',
] as const;

function findings(predicate: (content: string) => boolean, skip: (file: string) => boolean = () => false) {
  return files
    .filter((file) => !skip(file))
    .filter((file) => predicate(readFileSync(file, "utf8")))
    .map((file) => relative(repoRoot, file));
}

describe("approved copy", () => {
  for (const phrase of bannedPhrases) {
    test(`does not contain the banned phrase: ${phrase}`, () => {
      expect(findings((content) => linesWith(content, (line) => line.includes(phrase)))).toEqual([]);
    });
  }

  test("does not contain the word فين in any form", () => {
    expect(findings((content) => linesWith(content, (line) => feenPattern.test(line)))).toEqual([]);
  });

  test("does not hardcode prices outside the one allowed article", () => {
    expect(
      findings((content) => linesWith(content, (line) => pricePattern.test(line)), (file) => file === priceException),
    ).toEqual([]);
  });
});
