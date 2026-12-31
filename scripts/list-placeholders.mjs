/**
 * §10: بيطبع قايمة بكل عنصر مؤقت ومكانه.
 * التشغيل: bun run placeholders
 * ولو SITE_LAUNCHED=true ولسه في عنصر مؤقت، بيفشل، فالبناء بيقف.
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const ROOTS = ["apps/web/src", "packages"];
const SKIP_DIRS = new Set(["node_modules", ".next", "dist", "build", "coverage"]);
const EXTENSIONS = new Set([".ts", ".tsx", ".css", ".html"]);
const SKIP_FILES = new Set([
  path.join("apps", "web", "src", "content", "placeholders.ts"),
  /* معرض المكونات الداخلي بيعرض الكلام المؤقت نفسه كعينة، فمش محسوب.
     الصفحة noindex وما بتظهرش للزائر ولا في sitemap. */
  path.join("apps", "web", "src", "features", "design-system", "design-system-gallery.tsx"),
  /* N10: لوحة إدارة المحتوى. "اسم المشروع" هنا اسم خانة في فورم
     بيتملا، مش كلام مؤقت معروض على زائر. واللوحة مقفولة عن جوجل
     وما بتفتحش من غير حساب. */
  path.join("apps", "web", "src", "features", "cms", "cms-admin.tsx"),
]);

const PLACEHOLDER_ATTRIBUTE = /data-placeholder=(?:"([^"]+)"|\{?["'`]([^"'`]+)["'`]\}?)/g;
const PLACEHOLDER_TEXTS = [
  "شعار العميل",
  "شعار الشريك",
  "تخصص الشريك",
  "نص رأي العميل هنا",
  "اسم العميل",
  "مشكلة العميل هتتكتب هنا",
  "النتيجة هتتكتب هنا بعد موافقة العميل",
  "اسم المشروع",
];

async function collect(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      files.push(...(await collect(fullPath)));
    } else if (entry.isFile() && EXTENSIONS.has(path.extname(entry.name))) {
      files.push(fullPath);
    }
  }

  return files;
}

const findings = [];

for (const root of ROOTS) {
  for (const filePath of await collect(root)) {
    if ([...SKIP_FILES].some((skip) => filePath.endsWith(skip))) continue;
    if (filePath.includes(".test.")) continue;

    const lines = (await readFile(filePath, "utf8")).split("\n");

    lines.forEach((line, index) => {
      PLACEHOLDER_ATTRIBUTE.lastIndex = 0;
      for (const match of line.matchAll(PLACEHOLDER_ATTRIBUTE)) {
        findings.push({ filePath, line: index + 1, id: match[1] ?? match[2] ?? "", kind: "attribute" });
      }

      for (const text of PLACEHOLDER_TEXTS) {
        if (line.includes(text)) findings.push({ filePath, line: index + 1, id: text, kind: "text" });
      }
    });
  }
}

const launched = process.env.SITE_LAUNCHED?.trim().toLowerCase() === "true";

if (findings.length === 0) {
  console.log("مفيش أي عنصر مؤقت في الكود.");
  process.exit(0);
}

console.log(`العناصر المؤقتة: ${findings.length}\n`);
for (const finding of findings) {
  console.log(`${finding.filePath}:${finding.line} — ${finding.id} (${finding.kind})`);
}

if (launched) {
  console.error(
    `\nالموقع متعلّم إنه اتنشر (SITE_LAUNCHED=true) ولسه في ${findings.length} عنصر مؤقت. حط البيانات الرسمية الأول.`,
  );
  process.exit(1);
}

console.log("\nالموقع لسه مقفول عن جوجل، فالعناصر دي مسموحة لحد الإطلاق.");
