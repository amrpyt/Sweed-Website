import { uploaded } from "../fields";
import type { Block, Photo } from "./types";

/*
 * نص المقال الجديد حتة حتة، بنفس الأنواع اللي في المقالات المكتوبة في الملفات. كل حتة
 * متخزنة بنوعها وكلامها زي ما المحرر كتبه، وبتتحول لشكلها هنا.
 */
export type Written = {
  kind: Kind;
  title?: string;
  text?: string;
  image?: string;
  video?: string;
};
export type Kind =
  | "p"
  | "h3"
  | "points"
  | "steps"
  | "quote"
  | "note"
  | "image"
  | "table"
  | "cases"
  | "links"
  | "video";
export type Part = {
  key: "title" | "text" | "image" | "video";
  label: string;
  note?: string;
  most: number;
  rows?: number;
  optional?: true;
};

const text = (
  label: string,
  most: number,
  rows: number,
  note?: string,
): Part => ({
  key: "text",
  label,
  most,
  rows,
  note,
});
const image: Part = { key: "image", label: "الصورة", most: 80 };
const PAIRS = "كل واحد في سطر، وبين الاتنين علامة |";

/** كل نوع باسمه وخاناته، بالترتيب اللي بيظهر بيه في اللوحة. */
export const kinds: Record<Kind, { name: string; parts: Part[] }> = {
  p: { name: "فقرة", parts: [text("الفقرة", 1500, 4)] },
  h3: {
    name: "عنوان صغير",
    parts: [{ key: "text", label: "العنوان", most: 120 }],
  },
  points: {
    name: "نقط",
    parts: [text("النقط", 1500, 4, "كل نقطة في سطر")],
  },
  steps: {
    name: "خطوات مترقمة",
    parts: [text("الخطوات", 1500, 4, "كل خطوة في سطر، والترقيم بيتحط لوحده")],
  },
  quote: { name: "جملة مميزة", parts: [text("الجملة", 300, 2)] },
  note: {
    name: "ملحوظة في صندوق",
    parts: [
      { key: "title", label: "عنوان الملحوظة", most: 80 },
      text("الملحوظة", 500, 3),
    ],
  },
  image: { name: "صورة", parts: [image] },
  table: {
    name: "جدول",
    parts: [
      text(
        "الجدول",
        3000,
        5,
        "كل صف في سطر، وبين الخانات علامة |. أول سطر هو رأس الجدول. وممكن تنسخه من Excel وتلزقه هنا",
      ),
    ],
  },
  cases: {
    name: "كروت أمثلة",
    parts: [text("الأمثلة", 1500, 3, `العنوان وبعده الشرح. ${PAIRS}`)],
  },
  links: {
    name: "لينكات ومصادر",
    parts: [
      { key: "title", label: "عنوان الجزء", most: 80 },
      text("اللينكات", 2000, 3, `الاسم وبعده لينك بيبدأ بـ https. ${PAIRS}`),
    ],
  },
  video: {
    name: "فيديو",
    parts: [
      { key: "title", label: "اسم الفيديو", most: 100 },
      { ...image, label: "الصورة اللي قبل التشغيل" },
      {
        key: "video",
        label: "رقم الفيديو في يوتيوب",
        note: "11 حرف ورقم، وبيبقى بعد v= في لينك الفيديو",
        most: 11,
      },
      { key: "text", label: "سطر تحت الفيديو", most: 160, optional: true },
    ],
  },
};

export const MOST_BLOCKS = 30;

/** الحتت المتخزنة، أو undefined لو شكلها مش مفهوم. */
export function readWritten(value: string): Written[] | undefined {
  if (!value) return [];
  let list: unknown;
  try {
    list = JSON.parse(value);
  } catch {
    return undefined;
  }
  const known = (item: unknown): item is Written => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return false;
    const { kind, ...rest } = item as Record<string, unknown>;
    if (typeof kind !== "string" || !Object.hasOwn(kinds, kind)) return false;
    const { parts } = kinds[kind as Kind];
    return Object.entries(rest).every(
      ([key, part]) =>
        typeof part === "string" && parts.some((known) => known.key === key),
    );
  };
  return Array.isArray(list) && list.every(known) ? list : undefined;
}

const linesOf = (value = "") =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
/* الملزوق من Excel بين خاناته مسافة جدول بدل العلامة. */
const cellsOf = (line: string) =>
  line.split(/[|\t]/).map((cell) => cell.trim());
const isLink = (value = "") =>
  value.startsWith("https://") && URL.canParse(value);

/** سبب رفض الحفظ. الناقص بيتحفظ عادي، وبيتراجع وقت النشر. */
export function wrongWritten(value: string): string | undefined {
  const list = readWritten(value);
  if (!list) return "في حاجة غلط في الجزء ده. امسحها واكتبها تاني";
  if (list.length > MOST_BLOCKS)
    return `أكبر حاجة ${MOST_BLOCKS} حتة في الجزء الواحد`;
  for (const [i, block] of list.entries())
    for (const { key, label, most, rows } of kinds[block.kind].parts) {
      const part = block[key] ?? "";
      const at = `${label} في الحتة رقم ${i + 1}`;
      if (part.length > most)
        return `${at} أطول من المكان، أكبر حاجة ${most} حرف`;
      if (!rows && part.includes("\n")) return `${at} لازم يبقى سطر واحد`;
      if (key === "image" && part && !uploaded.test(part))
        return "الصورة لازم تترفع من هنا";
      if (key === "video" && part && !/^[\w-]{11}$/.test(part))
        return `${at} لازم 11 حرف ورقم`;
    }
  return undefined;
}

/** أول حاجة ناقصة قبل النشر. */
export function unfinishedWritten(value: string): string | undefined {
  for (const [i, block] of (readWritten(value) ?? []).entries()) {
    const at = `الحتة رقم ${i + 1}، ${kinds[block.kind].name}`;
    for (const { key, label, optional } of kinds[block.kind].parts)
      if (!optional && !block[key]?.trim()) return `${at}: ناقصها ${label}`;
    const rows = linesOf(block.text).map(cellsOf);
    if (block.kind === "table" && (rows.length < 2 || rows[0]!.length < 2))
      return `${at}: لازم رأس وصف واحد على الأقل، وخانتين في الصف`;
    if (
      block.kind === "cases" &&
      rows.some((row) => row.length !== 2 || !row[1])
    )
      return `${at}: كل سطر محتاج عنوان وشرح وبينهم علامة |`;
    if (
      block.kind === "links" &&
      rows.some((row) => !row[0] || !isLink(row[1]))
    )
      return `${at}: كل سطر محتاج اسم ولينك بيبدأ بـ https وبينهم علامة |`;
  }
  return undefined;
}

/** الحتت بشكلها في الصفحة. الناقصة ما بتظهرش، فالمعاينة بتفتح والمقال لسه بيتكتب. */
export const blocksOf = (value: string): Block[] =>
  (readWritten(value) ?? []).flatMap((block): Block[] => {
    if (unfinishedWritten(JSON.stringify([block]))) return [];
    const { kind, title = "", text = "", image = "", video = "" } = block;
    const lines = linesOf(text);
    const rows = lines.map(cellsOf);
    switch (kind) {
      case "p":
        return lines.map((p) => ({ p }));
      case "h3":
        return [{ h3: text }];
      case "points":
        return [{ points: lines }];
      case "steps":
        return [{ steps: lines }];
      case "quote":
        return [{ quote: lines.join(" ") }];
      case "note":
        return [{ note: { title, text: lines.join(" ") } }];
      case "image":
        return [{ image: image as Photo }];
      case "table": {
        const [head = [], ...body] = rows;
        return [
          {
            table: {
              head,
              rows: body.map((row) => head.map((_, i) => row[i] ?? "")),
            },
          },
        ];
      }
      case "cases":
        return [
          {
            cases: rows.map(([title = "", text = ""]) => ({
              icon: "checklist",
              title,
              text,
            })),
          },
        ];
      case "links":
        return [
          {
            links: {
              title,
              items: rows.map(([label = "", href = ""]) => ({ href, label })),
            },
          },
        ];
      case "video":
        return [
          {
            video: {
              image: image as Photo,
              label: title,
              caption: text,
              id: video,
            },
          },
        ];
    }
  });
