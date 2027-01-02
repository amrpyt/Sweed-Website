import { existsSync } from "node:fs";
import { join } from "node:path";
import { launched, type Approval } from "./approval";
import { articleHref, articles } from "./articles";
import { mostReadByHand } from "./articles/most-read";
import { company } from "./company";
import { faq } from "./faq";
import { images } from "./images";
import { retention } from "./legal";
import { logos } from "./logos";
import * as offers from "./offers";
import { campaigns } from "./pages/landing";
import { homeProjects } from "./projects";
import { reviews } from "./reviews";
import { seo } from "./seo";
import { stats } from "./stats";
import { team } from "./team";
import { temporary } from "./temporary";
import { videos } from "./videos";

/**
 * فحص المحتوى قبل البناء، وقايمة كل حاجة لسه مؤقتة. بيشتغل من scripts/content.ts.
 */
type Found = { file: string; what: string };
export type Modules = Record<string, unknown>;

/* خانات مسموح تفضل فاضية، وكل واحدة ليها معنى في الصفحة. خانات الخدمة الجديدة بتتملي من اللوحة. */
const mayBeEmpty =
  /(^|\.)(alt|ends|retention|drawing|kind|letter|note|heads\[0\]|social\[\d\]\.href|logos\[\d+\]\.image|videos\.\w+|(newServiceFields|newArticleFields|offerPageFields)\[\d+\]\.original)$/;
const openPages = [
  ...Object.keys(seo),
  ...campaigns.map(({ slug }) => `/go/${slug}`),
  ...homeProjects.map(({ slug }) => `/portfolio/${slug}`),
  "/faq",
  "/enterprise",
  "/products",
];
const isDate = (value: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));

function walk(
  value: unknown,
  path: string,
  visit: (value: string, path: string, key: string) => void,
) {
  if (typeof value === "string")
    visit(value, path, path.match(/[^.[\]]+(?=\]?$)/)?.[0] ?? "");
  else if (Array.isArray(value))
    value.forEach((item, i) => walk(item, `${path}[${i}]`, visit));
  else if (value && typeof value === "object")
    for (const [key, item] of Object.entries(value))
      walk(item, path ? `${path}.${key}` : key, visit);
}

/** كل غلطة لازم تتصلح قبل البناء. */
export function problems(modules: Modules, publicDir: string): Found[] {
  const found: Found[] = [];
  const add = (file: string, what: string) => found.push({ file, what });

  for (const [file, module] of Object.entries(modules)) {
    walk(module, "", (value, path, key) => {
      if (!value.trim()) {
        if (!mayBeEmpty.test(path)) add(file, `الخانة ${path} فاضية`);
        return;
      }
      if (key === "file" && !(value in images))
        add(file, `الصورة ${value} في ${path} مش موجودة في content/images.ts`);
      const page = value.split(/[?#]/)[0]!;
      if (key === "href" && value.startsWith("/") && !openPages.includes(page))
        add(file, `اللينك ${value} في ${path} مالوش صفحة`);
    });
  }

  for (const [name, image] of Object.entries(images)) {
    if (!existsSync(join(publicDir, image.src)))
      add("images.ts", `ملف الصورة ${name} مش موجود: ${image.src}`);
    if (!(image.width > 0 && image.height > 0))
      add("images.ts", `مقاس الصورة ${name} ناقص`);
  }

  const approvals: [string, { approval: Approval }[]][] = [
    ["projects.ts", homeProjects],
    ["reviews.ts", reviews],
    ["logos.ts", logos],
  ];
  for (const [file, items] of approvals)
    items.forEach(({ approval }, i) => {
      if (approval && !(isDate(approval.date) && approval.scope.trim()))
        add(file, `الموافقة رقم ${i + 1} ناقصها تاريخ زي 2027-01-31 أو نطاق`);
    });

  const titles = Object.values(seo).map(({ title }) => title);
  for (const title of new Set(titles))
    if (titles.indexOf(title) !== titles.lastIndexOf(title))
      add("seo.ts", `العنوان متكرر في أكتر من صفحة: ${title}`);

  const slugs = articles.map(({ slug }) => slug);
  for (const article of articles) {
    const file = `articles/${article.slug}.ts`;
    if (!isDate(article.date))
      add(file, "تاريخ النشر لازم يتكتب زي 2027-01-31");
    if (!(articleHref(article) in seo))
      add("seo.ts", `المقال ${article.slug} ناقصه عنوان ووصف`);
    for (const slug of [...article.similar, ...article.interest])
      if (!slugs.includes(slug)) add(file, `المقال المقترح ${slug} مش موجود`);
  }
  for (const slug of mostReadByHand)
    if (!slugs.includes(slug))
      add("articles/most-read.ts", `مقال الأكثر قراءة ${slug} مش موجود`);

  for (const offer of offers.allOffers)
    if (offer.ends && !isDate(offer.ends))
      add(
        "offers.ts",
        `آخر يوم في عرض ${offer.title} لازم يتكتب زي 2027-01-31`,
      );
  for (const { value, label } of stats)
    if (!Number.isFinite(value)) add("stats.ts", `الرقم ${label} مش مكتوب صح`);
  for (const group of Object.values(faq))
    if (!group.entries.length) add("faq.ts", `مجموعة ${group.label} فاضية`);
  if (!/^01\d{9}$/.test(company.phone))
    add("company.ts", "رقم التليفون لازم 11 رقم ويبدأ بـ 01");

  if (launched())
    for (const [name, part] of Object.entries(temporary)) {
      if (!part.launch)
        add(
          "temporary.ts",
          `محتاج قرار قبل فتح الموقع: ${part.what}، في ${part.page}`,
        );
      else if (part.launch === "hide" && part.required)
        add("temporary.ts", `${name} ما ينفعش يتخفى، لازم يخلص: ${part.what}`);
    }
  if (launched() && !company.emailConfirmed)
    for (const [file, module] of Object.entries(modules))
      walk(module, "", (value, path) => {
        if (value.startsWith("mailto:") && path !== "company.emailUrl")
          add(file, `الإيميل معروض في ${path} وهو لسه مش متأكد`);
      });
  if (launched() && !retention)
    add("legal.ts", "مدة الاحتفاظ بالطلبات لسه ما اتحددتش");
  return found;
}

/** كل كلام أو صورة لسه مؤقتة ومكانها. */
export function temporaryItems(): Found[] {
  const waiting = (items: { approval: Approval }[]) =>
    items.filter(({ approval }) => !approval).length;
  const list: [string, string, number][] = [
    [
      "projects.ts",
      "مشروع في الرئيسية مستني قصة حقيقية وموافقة",
      waiting(homeProjects),
    ],
    ["reviews.ts", "رأي عميل مستني كلام حقيقي وموافقة", waiting(reviews)],
    ["logos.ts", "مكان شعار عميل مستني شعار وموافقة", waiting(logos)],
    [
      "team.ts",
      "شخص في الفريق مستني صورة أو اسم",
      team().filter(({ pending }) => pending).length,
    ],
    [
      "offers.ts",
      "عرض مستني آخر يوم فيه",
      offers.allOffers.filter(({ ends }) => !ends).length,
    ],
    [
      "videos.ts",
      "فيديو مستني رقمه من يوتيوب",
      Object.values(videos).filter((id) => !id).length,
    ],
    [
      "company.ts",
      "حساب سوشيال مستني اللينك",
      company.social.filter(({ href }) => !href).length,
    ],
    [
      "articles",
      "مقال مختصر مستني نصه الكامل",
      articles.filter(({ full }) => !full).length,
    ],
    [
      "company.ts",
      "الإيميل الرسمي محتاج تأكيد",
      company.emailConfirmed ? 0 : 1,
    ],
    ["legal.ts", "مدة الاحتفاظ بالطلبات محتاجة قرار", retention ? 0 : 1],
  ];
  return [
    ...list
      .filter(([, , count]) => count)
      .map(([file, what, count]) => ({
        file,
        what: count > 1 ? `${count} × ${what}` : what,
      })),
    ...Object.values(temporary)
      .filter(({ launch }) => launch !== "show")
      .map(({ page, what }) => ({
        file: "temporary.ts",
        what: `${what}، في ${page}`,
      })),
  ];
}
