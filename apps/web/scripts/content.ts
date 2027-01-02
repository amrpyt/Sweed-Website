/**
 * فحص المحتوى. بيشتغل لوحده قبل كل بناء.
 *
 *   bun run content        يفحص ويقف لو في غلطة
 *   bun run temporary      يطبع كل حاجة لسه مؤقتة ومكانها
 */
import { join } from "node:path";
import { Glob } from "bun";
import { problems, temporaryItems, type Modules } from "../content/check";

const root = join(import.meta.dir, "..");

if (process.argv.includes("--temporary")) {
  const items = temporaryItems();
  console.log(
    items.length ? `لسه مؤقت: ${items.length}\n` : "مفيش أي حاجة مؤقتة.",
  );
  for (const { file, what } of items) console.log(`content/${file}: ${what}`);
  process.exit(0);
}

const modules: Modules = {};
for (const file of new Glob("**/*.{ts,json}").scanSync(join(root, "content")))
  if (!/^check|\.test\.|types\.ts$|^ask-sweed|^booking-fields/.test(file))
    modules[file] = { ...(await import(join(root, "content", file))) };

const found = problems(modules, join(root, "public"));
if (found.length) {
  console.error(`المحتوى فيه ${found.length} حاجة لازم تتصلح قبل البناء:\n`);
  for (const { file, what } of found) console.error(`content/${file}: ${what}`);
  process.exit(1);
}
console.log(`المحتوى سليم: ${Object.keys(modules).length} ملف.`);
