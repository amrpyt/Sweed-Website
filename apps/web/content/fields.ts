import { wrongWritten } from "./articles/blocks";
import { images, type ImageName } from "./images";

/*
 * أنهي خانة تتعدل من لوحة الإدارة، ونوعها، وإيه المقبول فيها. التعديل في الكلام والصور بس:
 * اللينكات والأيقونات والألوان والترتيب والاختيارات المربوطة بالسي ار ام بتفضل في الملفات.
 */
export type FieldType =
  | "text"
  | "image"
  | "date"
  | "link"
  | "video"
  | "number"
  | "approval"
  | "choice"
  | "blocks";
/** خانة في خدمة أو مقال جديد: مالهاش كلام أصلي، فاسمها ومقاسها مكتوبين معاها. */
export type Ask = {
  section: string;
  label: string;
  note?: string;
  most?: number;
  long?: boolean;
  /** كل سطر بند لوحده، وده أكبر عدد سطور. */
  lines?: number;
  /** لازم تتملي قبل النشر. */
  needed?: boolean;
  /** الصورة بتتقص على مقاس الصورة دي. */
  slot?: ImageName;
  choices?: Readonly<Record<string, string>>;
  /** الخانة بتظهر في اللوحة لما الخانة دي تتكتب. */
  after?: string;
};
export type Field = {
  path: string;
  type: FieldType;
  original: string;
  ask?: Ask;
};

/** خانة في خدمة أو مقال جديد. القايمة بتبدأ بأول اختيار فيها. */
export const asked = (
  path: string,
  section: string,
  label: string,
  ask: Omit<Ask, "section" | "label"> = {},
  type: FieldType = ask.slot ? "image" : ask.choices ? "choice" : "text",
): Field => ({
  path,
  type,
  original: ask.choices ? Object.keys(ask.choices)[0]! : "",
  ask: { section, label, ...ask },
});

const arabic = /[\u0600-\u06ff]/;
/* خانات كلامها بيستخدمه الكود كعلامة، أو ليه نسخة قانونية متسجلة مع كل طلب. */
const fixed = new Set([
  "pick",
  "dataPick",
  "value",
  "key",
  "goals",
  "agree",
  "videoPending",
  "retention",
]);
/* خانات ممكن يبقى كلامها أرقام أو إنجليزي وهي برضه كلام ظاهر. */
const shown = new Set([
  "strong",
  "strong2",
  "text3",
  "title",
  "label2",
  "rows",
  "under",
]);
/* اختيارات الحجز متراجعة على السيرفر بالحرف ومتربوطة بقيم السي ار ام. */
const fixedPaths: Record<string, RegExp> = {
  "pages/contact":
    /^desk\.questions\.\d+\.(options|packages)\b|\.(options|packs)\.\d+\./,
  shell: /^social\.pending$/,
};
/* خطوات الشغل والأدوات محفوظة في صفحات الخدمات ومش بتظهر للزائر، فمالهاش خانة في اللوحة. */
const unshown = (piece: string, path: string) =>
  piece.startsWith("pages/service-") &&
  /^team\.(steps|tools|label)\b/.test(path);

const nameIn = (path: string) =>
  path.split(".").findLast((part) => !/^\d+$/.test(part)) ?? "";

function typeOf(
  piece: string,
  path: string,
  value: unknown,
): FieldType | undefined {
  const key = nameIn(path);
  if (key === "approval") return value === null ? "approval" : undefined;
  if (piece === "stats" && key === "value") return "number";
  if (typeof value !== "string") return undefined;
  if (Object.hasOwn(images, value) || (piece === "logos" && key === "image"))
    return "image";
  if (key === "ends" || (key === "date" && /^\d{4}-\d{2}-\d{2}$/.test(value)))
    return "date";
  if (piece === "videos") return "video";
  if (piece === "company" && /^social\.\d+\.href$/.test(path) && !value)
    return "link";
  if (fixed.has(key) || fixedPaths[piece]?.test(path) || unshown(piece, path))
    return undefined;
  return arabic.test(value) || (shown.has(key) && value) ? "text" : undefined;
}

/** كل الخانات اللي ينفع تتعدل في ملف، بالترتيب اللي مكتوبة بيه. */
export function fieldsOf(piece: string, source: object): Field[] {
  const found: Field[] = [];
  const seen = new WeakSet<object>();
  const walk = (value: unknown, path: string) => {
    const type = path ? typeOf(piece, path, value) : undefined;
    if (type)
      found.push({ path, type, original: value === null ? "" : String(value) });
    else if (value && typeof value === "object" && !seen.has(value)) {
      seen.add(value);
      for (const [key, item] of Object.entries(value))
        walk(item, path ? `${path}.${key}` : key);
    }
  };
  walk(source, "");
  return found;
}

const isDay = (value: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
const hidden =
  /[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/;
export const mostLetters = ({ original, ask }: Field) =>
  ask?.most ?? Math.max(80, original.length * 2);
/** الصورة المرفوعة: اسم عشوائي ومقاسها. */
export const uploaded = /^media\/([a-z0-9]{32})-(\d{1,4})x(\d{1,4})$/;
const approval = /^(\d{4}-\d{2}-\d{2}) (.{2,120})$/;

/** سبب الرفض بالعربي، أو undefined لو القيمة سليمة. */
export function wrongValue(field: Field, value: string): string | undefined {
  const { type, original, path, ask } = field;
  if (hidden.test(value)) return "فيها حروف مخفية، اكتبها من جديد";
  const mayBeEmpty =
    Boolean(ask) ||
    path === "free" ||
    (type !== "text" && type !== "number" && !original);
  if (!value.trim()) return mayBeEmpty ? undefined : "ما ينفعش تفضل فاضية";
  switch (type) {
    case "text":
      if (ask?.lines && value.split("\n").length > ask.lines)
        return `أكبر حاجة ${ask.lines} سطور`;
      if (ask && !ask.lines && value.includes("\n"))
        return "اكتبها في سطر واحد";
      return value.length > mostLetters(field)
        ? `أطول من المكان، أكبر حاجة ${mostLetters(field)} حرف`
        : undefined;
    case "choice":
      return ask?.choices && Object.hasOwn(ask.choices, value)
        ? undefined
        : "اختار من القايمة";
    case "blocks":
      return wrongWritten(value);
    case "image":
      return uploaded.test(value) ? undefined : "الصورة لازم تترفع من هنا";
    case "date":
      return isDay(value) ? undefined : "اكتب التاريخ صح";
    case "video":
      return /^[\w-]{11}$/.test(value)
        ? undefined
        : "رقم فيديو يوتيوب 11 حرف ورقم";
    case "number":
      return /^\d{1,6}$/.test(value) ? undefined : "رقم بس";
    case "link":
      return URL.canParse(value) &&
        new URL(value).protocol === "https:" &&
        value.length <= 300
        ? undefined
        : "اللينك لازم يبدأ بـ https";
    case "approval": {
      const parts = approval.exec(value);
      return parts && isDay(parts[1]!)
        ? undefined
        : `اكتب تاريخ الموافقة وعلى إيه، في ${path}`;
    }
  }
}

/** القيمة زي ما الصفحات بتقراها. */
export function parsed({ type }: Field, value: string): unknown {
  if (type === "number") return Number(value);
  if (type !== "approval") return value;
  const parts = approval.exec(value);
  return parts ? { date: parts[1], scope: parts[2] } : null;
}
