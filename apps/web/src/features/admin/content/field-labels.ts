import type { Field } from "@content/fields";

/* اسم كل خانة زي ما المحرر بيفهمها. أي اسم مش هنا بيتكتب "نص". */
const names: Record<string, string> = {
  title: "العنوان",
  titleEnd: "باقي العنوان",
  highlight: "الجزء الملون",
  eyebrow: "السطر اللي فوق العنوان",
  text: "النص",
  text2: "نص تاني",
  lead: "المقدمة",
  summary: "الملخص",
  p: "فقرة",
  h3: "عنوان فرعي",
  quote: "اقتباس",
  conclusion: "الخلاصة",
  buttons: "زرار",
  button: "زرار",
  book: "زرار الحجز",
  more: "زرار التفاصيل",
  label: "كلمة صغيرة",
  name: "الاسم",
  role: "الوظيفة",
  note: "ملحوظة",
  small: "سطر صغير",
  badge: "الشارة",
  points: "نقطة",
  items: "بند",
  steps: "خطوة",
  question: "السؤال",
  answer: "الإجابة",
  description: "الوصف",
  address: "العنوان",
  hours: "المواعيد",
  slogan: "الشعار",
  ends: "آخر يوم في العرض",
  date: "تاريخ النشر",
  value: "الرقم",
  approval: "الموافقة",
  placeholder: "المثال اللي جوه الخانة",
  ariaLabel: "وصف لقارئ الشاشة",
  alt: "وصف الصورة",
  rows: "خلية في الجدول",
  head: "رأس الجدول",
  intro: "فيديو من نحن والرئيسية",
  services: "فيديو الخدمات",
  portfolio: "فيديو الأعمال",
  story: "القصة",
};

export function labelOf({ path, type, ask }: Field) {
  if (ask) return ask.label;
  if (type === "image") return "الصورة";
  if (type === "link") return "لينك الحساب";
  const parts = path.split(".");
  const key = parts.findLast((part) => !/^\d+$/.test(part)) ?? "";
  const last = parts.at(-1)!;
  const name = names[key] ?? (type === "text" ? "نص" : "");
  return /^\d+$/.test(last) ? `${name} ${Number(last) + 1}` : name;
}

type Section = { id: string; title: string; fields: Field[] };

/** كل جزء في الصفحة لوحده، واسمه أول عنوان فيه. */
export function sectionsOf(fields: Field[]): Section[] {
  const sections = new Map<string, Section>();
  for (const field of fields) {
    const id = field.ask?.section ?? field.path.split(".")[0]!;
    const section = sections.get(id) ?? { id, title: "", fields: [] };
    section.fields.push(field);
    sections.set(id, section);
  }
  const list = [...sections.values()];
  for (const section of list) {
    if (section.fields[0]!.ask) {
      section.title = section.id;
      continue;
    }
    const texts = section.fields.filter(({ type }) => type === "text");
    const title =
      texts.find(({ path }) =>
        /(^|\.)(title|heroTitle|name)(\.0)?$/.test(path),
      ) ?? texts[0];
    /* العنوان في الملف جزئين: العادي والملون. */
    const rest =
      title &&
      texts.find(
        ({ path }) =>
          path ===
          title.path.replace(
            /title(\.0)?$/,
            title.path.endsWith(".0") ? "title.1" : "highlight",
          ),
      );
    section.title = title
      ? [title, rest === title ? undefined : rest]
          .flatMap((field) => field?.original ?? [])
          .join(" ")
          .slice(0, 70)
      : labelOf(section.fields[0]!);
  }
  return list;
}
