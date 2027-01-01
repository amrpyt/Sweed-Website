/* نفس المحول على الهيدر والفوتر وزراير المحادثة، للمعاينة على الشاشة قبل التعديل بالإيد. */
import {
  attr,
  find,
  loadPage,
  section,
  setPage,
  toTs,
  writeShared,
} from "./convert.mjs";
setPage("shell");
const doc = loadPage("home");
for (const [key, fn] of [
  ["header", (n) => /legacy-header__header /.test(attr(n, "class") ?? "")],
  ["footer", (n) => /sweed-common-footer/.test(attr(n, "class") ?? "")],
  ["dock", (n) => attr(n, "id") === "sal"],
  ["top", (n) => /back-to-top/.test(attr(n, "class") ?? "")],
]) {
  const r = section([find(doc, fn)], `Site${key}`, key, "Shell");
  console.log(`/* ${key} */\n${r.code}\nconst content = ${toTs(r.content)}\n`);
}
writeShared();
