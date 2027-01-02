import "@content/articles";
import "@content/company";
import "@content/faq";
import "@content/legal";
import "@content/logos";
import "@content/offers";
import "@content/pages/about";
import "@content/pages/article";
import "@content/pages/articles";
import "@content/pages/contact";
import "@content/pages/enterprise";
import "@content/pages/gallery";
import "@content/pages/home";
import "@content/pages/landing";
import "@content/pages/new-service";
import "@content/pages/offer-page";
import "@content/pages/offers";
import "@content/pages/portfolio";
import "@content/pages/service-advertising";
import "@content/pages/service-branding";
import "@content/pages/service-consulting";
import "@content/pages/service-diagnosis";
import "@content/pages/service-digital-marketing";
import "@content/pages/service-identity";
import "@content/pages/service-media";
import "@content/pages/service-software-development";
import "@content/pages/services";
import "@content/pages/states";
import "@content/projects";
import "@content/reviews";
import "@content/seo";
import "@content/session";
import "@content/cues";
import "@content/shell";
import "@content/stats";
import "@content/team";
import "@content/videos";
import { sourceOf, type AllEdits } from "@content/editable";
import { fieldsOf, parsed, wrongValue, type Field } from "@content/fields";
import { newArticleFields, newArticleSlug } from "@content/new-articles";
import {
  fieldsOfOffer,
  isWrittenOffer,
  offerPageSlug,
} from "@content/new-offer-pages";
import { newServiceFields, slugOf } from "@content/new-services";

type Piece = { title: string; page: string };
type Group = { title: string; pieces: Record<string, Piece> };

const article = (slug: string, title: string) => ({
  [`articles/${slug}`]: { title, page: `/articles/${slug}` },
});
const service = (name: string, title: string, slug = name) => ({
  [`pages/service-${name}`]: { title, page: `/services/${slug}` },
});

/** كل ملف بيتعدل من اللوحة، بالاسم اللي المحرر بيشوفه والصفحة اللي بتتفتح في المعاينة. */
export const groups: Group[] = [
  {
    title: "الصفحات",
    pieces: {
      "pages/home": { title: "الرئيسية", page: "/" },
      "pages/about": { title: "من نحن", page: "/about" },
      "pages/services": { title: "خدماتنا", page: "/services" },
      "pages/portfolio": { title: "أعمالنا", page: "/portfolio" },
      "pages/offers": { title: "صفحة العروض", page: "/offers" },
      "pages/articles": { title: "صفحة المقالات", page: "/articles" },
      "pages/contact": { title: "اتصل بنا", page: "/contact" },
    },
  },
  {
    title: "صفحات الخدمات",
    pieces: {
      ...service("diagnosis", "جلسة التشخيص"),
      ...service("consulting", "الاستشارات"),
      ...service("branding", "تأسيس البراندات"),
      ...service("identity", "الهوية البصرية"),
      ...service("digital-marketing", "التسويق"),
      ...service("media", "المحتوى والفيديو"),
      ...service("advertising", "الدعاية"),
      ...service("software-development", "البرمجة"),
      "pages/new-service": {
        title: "الكلام الثابت في الخدمات الجديدة",
        page: "/services",
      },
    },
  },
  {
    title: "بيظهر في أكتر من صفحة",
    pieces: {
      session: {
        title: "زرار الحجز وكلمة مجانية",
        page: "/",
      },
      "offers.big": { title: "العرض الكبير وآخر يوم فيه", page: "/offers" },
      "offers.small": {
        title: "العروض الصغيرة وآخر يوم فيها",
        page: "/offers",
      },
      team: { title: "الفريق", page: "/about" },
      reviews: { title: "آراء العملاء", page: "/" },
      projects: { title: "مشروعات الرئيسية", page: "/" },
      logos: { title: "شعارات العملاء", page: "/" },
      stats: { title: "الأرقام", page: "/" },
      videos: { title: "الفيديوهات", page: "/" },
      company: { title: "بيانات الشركة وحسابات السوشيال", page: "/" },
      shell: { title: "الهيدر والفوتر وزراير المحادثة", page: "/" },
      cues: { title: "كلام اضغط هنا واسحب", page: "/" },
      someOf: { title: "السطر اللي تحت القوايم المختصرة", page: "/services" },
    },
  },
  {
    title: "المقالات",
    pieces: {
      ...article("project-needs-direction", "مشروعك محتاج اتجاه"),
      ...article("ads-without-return", "إعلاناتك مش بتبيع"),
      ...article("five-brand-decisions", "قرارات البراند الخمسة"),
      ...article("marketing-metrics-that-matter", "أرقام التسويق المهمة"),
      ...article("how-to-choose-marketing-package", "إزاي تختار باقة التسويق"),
      ...article("why-ai-demo-helps-sales", "تجربة الذكاء الاصطناعي والمبيعات"),
      "pages/article": {
        title: "الكلام الثابت حوالين أي مقال",
        page: "/articles/ads-without-return",
      },
    },
  },
  {
    title: "صفحات تانية",
    pieces: {
      "faq.page": { title: "أول صفحة الأسئلة", page: "/faq" },
      faq: { title: "الأسئلة الشائعة", page: "/faq" },
      "pages/enterprise": { title: "الشركات الكبيرة", page: "/enterprise" },
      "pages/gallery": { title: "معرض الشغل", page: "/products" },
      "projects.page": {
        title: "تفاصيل المشروع",
        page: "/portfolio/factory-management",
      },
      "pages/offer-page": {
        title: "الكلام الثابت في صفحات الهبوط",
        page: "/offer/asas",
      },
      "pages/landing.campaigns": {
        title: "صفحات الحملات",
        page: "/go/diagnosis",
      },
      "pages/landing.landing": {
        title: "الكلام الثابت في صفحات الحملات",
        page: "/go/diagnosis",
      },
      "legal.privacy": { title: "سياسة الخصوصية", page: "/privacy" },
      "legal.terms": { title: "الشروط", page: "/terms" },
      "legal.measurement": {
        title: "جزء القياس في الخصوصية",
        page: "/privacy",
      },
      "legal.recording": {
        title: "جزء تسجيل التصفح في الخصوصية",
        page: "/privacy",
      },
      "legal.help": { title: "آخر صفحتين الخصوصية والشروط", page: "/privacy" },
      "pages/states": { title: "صفحة الرابط الغلط", page: "/رابط-مش-موجود" },
      seo: { title: "عنوان كل صفحة ووصفها في جوجل", page: "/" },
    },
  },
];

const all: Record<string, Piece> = Object.assign(
  {},
  ...groups.map(({ pieces }) => pieces),
);
export const pieceKeys = Object.keys(all);
export function findPiece(key: string): Piece | undefined {
  if (Object.hasOwn(all, key)) return all[key];
  return addedPiece(key);
}

type Added = Piece & {
  kind: "service" | "article" | "offer";
  /** ليه كلام أصلي في الملفات، فبيفتح ويترجع له من غير ما يتضاف الأول. */
  written?: boolean;
};

/** خدمة أو مقال أو صفحة هبوط بتتضاف من اللوحة. */
export function addedPiece(key: string): Added | undefined {
  if (slugOf(key))
    return { kind: "service", title: "خدمة جديدة", page: `/${key}` };
  if (newArticleSlug(key))
    return { kind: "article", title: "مقال جديد", page: `/${key}` };
  if (offerPageSlug(key))
    return {
      kind: "offer",
      title: "صفحة هبوط",
      page: `/${key}`,
      written: isWrittenOffer(key),
    };
  return undefined;
}

const known = new Map<string, Field[]>();
export function pieceFields(key: string): Field[] {
  if (slugOf(key)) return newServiceFields;
  if (newArticleSlug(key)) return newArticleFields;
  const offer = offerPageSlug(key);
  if (offer) return fieldsOfOffer(offer);
  const before = known.get(key);
  if (before) return before;
  const source = sourceOf(key);
  if (!source) throw new Error(`ملف محتوى مش معروف: ${key}`);
  const fields = fieldsOf(key, source);
  known.set(key, fields);
  return fields;
}

/** الجاي من القاعدة بعد مراجعته على ملفات المحتوى. أي خانة مش معروفة أو قيمة غلط بتتساب. */
export function checked(
  saved: { key: string; values: { path: string; value: string }[] }[],
): AllEdits {
  const edits: AllEdits = {};
  for (const { key, values } of saved) {
    if (!findPiece(key)) continue;
    const fields = new Map(
      pieceFields(key).map((field) => [field.path, field]),
    );
    edits[key] = {};
    for (const { path, value } of values) {
      const field = fields.get(path);
      if (field && !wrongValue(field, value))
        edits[key]![path] = parsed(field, value);
      if (path === "hidden" && addedPiece(key)) edits[key]!.hidden = value;
    }
  }
  return edits;
}
