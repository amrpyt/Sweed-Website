/*
 * تحويل صفحات الخدمات من جوه: السكاشن المشتركة بمكون واحد، والباقي لكل صفحة.
 *   node scripts/t14-6/services.mjs            السكاشن المشتركة والمحتوى
 */
import { mkdirSync, writeFileSync } from "node:fs";
import {
  attr,
  find,
  loadPage,
  section,
  setPage,
  sharedSection,
  toTs,
  writeShared,
} from "./convert.mjs";

const WEB = "apps/web";
const SLUGS = {
  diagnosis: "Diagnosis",
  consulting: "Consulting",
  branding: "Branding",
  identity: "Identity",
  "digital-marketing": "DigitalMarketing",
  media: "Media",
  advertising: "Advertising",
  "software-development": "SoftwareDevelopment",
};
const SHARED = {
  band: (id, cls) => cls === "xm",
  work: (id) => id === "x-work",
  team: (id) => id === "x-team",
  faq: (id) => id === "x-faq",
  end: (id) => id === "x-end",
};
const kebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const Cap = (s) => s[0].toUpperCase() + s.slice(1);

const root = `${WEB}/src/features/site/pages`;
const pages = Object.keys(SLUGS).map((slug) => {
  const main = find(loadPage(`service-${slug}`), (n) => n.nodeName === "main");
  return { slug, kids: main.childNodes.filter((n) => n.attrs), content: {} };
});
mkdirSync(`${root}/service`, { recursive: true });

const sharedOf = (node) =>
  Object.keys(SHARED).find((name) =>
    SHARED[name](attr(node, "id") ?? "", attr(node, "class") ?? ""),
  );
for (const name of Object.keys(SHARED)) {
  const own = pages.flatMap((page) => {
    const node = page.kids.find((kid) => sharedOf(kid) === name);
    return node ? [{ page, node }] : [];
  });
  setPage("service");
  const out = sharedSection(
    own.map((x) => x.node),
    `${Cap(name)}Section`,
    name,
    "Service",
    own.map((x) => x.page.slug),
  );
  own.forEach(({ page }, i) => (page.content[name] = out.content[i]));
  writeFileSync(`${root}/service/${kebab(name)}.tsx`, out.code);
}
const only = process.argv.slice(2);
for (const page of pages) {
  const key = SLUGS[page.slug];
  const file = `service-${page.slug}`;
  setPage(file);
  mkdirSync(`${root}/${file}`, { recursive: true });
  const order = [];
  for (const node of page.kids) {
    const shared = sharedOf(node);
    if (shared) {
      order.push(shared);
      continue;
    }
    const name = (attr(node, "id") ?? "")
      .replace("service-hero", "hero")
      .replace(/^x-/, "");
    order.push(name);
    const out = section([node], `${Cap(name)}Section`, name, key);
    page.content[name] = out.content;
    if (!only.length || only.includes(page.slug))
      writeFileSync(`${root}/${file}/${kebab(name)}.tsx`, out.code);
  }
  const ts = toTs(
    Object.fromEntries(order.map((name) => [name, page.content[name]])),
  );
  const lower = key[0].toLowerCase() + key.slice(1);
  if (!only.length || only.includes(page.slug))
    writeFileSync(
      `${WEB}/content/pages/${file}.ts`,
      `${ts.includes("company.") ? 'import { company } from "../company";\n\n' : ""}export const ${lower} = ${ts};\n\nexport type ${key}Content = typeof ${lower};\n`,
    );
  console.log(page.slug, order.join(" "));
}
writeShared();
