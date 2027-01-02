/*
 * ملفات الرابط لصفحة اتحولت: القالب، والصفحة، وتجميعة السكاشن.
 *   node scripts/t14-6/route.mjs about /about about "من نحن" Hero:hero Story:story
 */
import { mkdirSync, writeFileSync } from "node:fs";

const [page, route, nav, name, ...parts] = process.argv.slice(2);
const web = "apps/web/src";
const pascal = page
  .split("-")
  .map((w) => w[0].toUpperCase() + w.slice(1))
  .join("");
const camel = pascal[0].toLowerCase() + pascal.slice(1);
const sections = parts.map((p) => {
  const [component, key = component[0].toLowerCase() + component.slice(1)] =
    p.split(":");
  return { component, key };
});
const file = (key) => key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

writeFileSync(
  `${web}/features/site/pages/${page}/index.tsx`,
  `import { ${camel} } from "@content/pages/${page}";
import { ${pascal}Behaviors } from "./behaviors";
${sections.map((s) => `import { ${s.component}Section } from "./${file(s.key)}";`).join("\n")}

export function ${pascal}Page() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
${sections.map((s) => `      <${s.component}Section c={${camel}.${s.key}} />`).join("\n")}
      <${pascal}Behaviors />
    </main>
  );
}
`,
);
const dir = `${web}/app/(${page})${route}`;
mkdirSync(dir, { recursive: true });
writeFileSync(
  `${dir}/layout.tsx`,
  `import type { Metadata } from "next";
import { SiteDocument } from "@/features/site/shell/site-document";
import { siteMetadata } from "@/features/site/seo";
import "@/styles/approved/${page}.css";

export const metadata: Metadata = siteMetadata;

export default function ${pascal}Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument page="${page}" active="${nav}" name="${name}">
      {children}
    </SiteDocument>
  );
}
`,
);
writeFileSync(
  `${dir}/page.tsx`,
  `import { ${pascal}Page } from "@/features/site/pages/${page}";
import { pageMetadata } from "@/features/site/seo";

export const metadata = pageMetadata("${route}");

export default ${pascal}Page;
`,
);
