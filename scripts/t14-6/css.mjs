/* بينقل CSS الصفحة المعتمدة زي ما هو: مسار الخطوط بس اللي بيتغير، واسم رسالة العرض. */
import { readFileSync, writeFileSync } from "node:fs";
for (const page of process.argv.slice(2)) {
  const css = readFileSync(`references/approved-t14-6/css/${page}.css`, "utf8")
    .replaceAll("../fonts/", "/approved/fonts/")
    .replaceAll("../images/", "/approved/images/")
    .replace(
      "/* أدوات العرض بس، مش جزء من الموقع */",
      "/* الرسالة الصغيرة ومكان الفيديو */",
    )
    .replaceAll("#demo-toast", "#site-toast");
  writeFileSync(`apps/web/src/styles/approved/${page}.css`, css);
}
