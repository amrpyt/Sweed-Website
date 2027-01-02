import type { ImageName } from "../images";

/** صورة من content/images.ts، أو مرفوعة من لوحة الإدارة. */
export type Photo = ImageName | `media/${string}`;

/** المواضيع اللي في أول صفحة المقالات. */
export const topics = {
  consult: "الاستشارات",
  brand: "تأسيس البراندات",
  ident: "الهوية البصرية",
  mkt: "التسويق",
  film: "المحتوى والفيديو",
  ads: "الدعاية",
  code: "البرمجة",
} as const;

export type Topic = keyof typeof topics;

/** حتة واحدة جوه المقال. كل سطر في المحتوى نوع من دول. */
export type Block =
  | { p: string }
  | { h3: string }
  | { steps: string[] }
  | { points: string[] }
  | { quote: string }
  | { note: { title: string; text: string } }
  | { table: { head: string[]; rows: string[][] } }
  | { image: Photo }
  | {
      video: { image: Photo; label: string; caption: string; id?: string };
    }
  | { cases: { icon: string; title: string; text: string }[] }
  | { links: { title: string; items: { href: string; label: string }[] } };

export type ArticleSection = {
  /** اسم الجزء في اللينك، بالإنجليزي. */
  id: string;
  title: string;
  /** المختصر، بيظهر على طول. */
  summary: string;
  /** التفاصيل، بتظهر لما الزائر يطلبها. */
  details: Block[];
  image?: Photo;
};

export type Article = {
  /** اسم المقال في اللينك، ما بيتغيرش بعد النشر. */
  slug: string;
  /** أول العنوان، والجزء الملون منه. */
  title: readonly [string, string];
  text: string;
  /** تاريخ النشر، سنة ثم شهر ثم يوم. */
  date: string;
  /** وقت القراية اللي بيظهر في القوايم. */
  minutes: number;
  /** وقت القراية اللي بيظهر جوه المقال. */
  readTime: string;
  /** أول موضوع هو الأساسي. */
  topics: readonly [Topic, ...Topic[]];
  /** المشكلة اللي المقال بيحلها، في قسم حسب مشكلتك. الفاضية ما بتظهرش هناك. */
  problem: { text: string; icon: string };
  /** كلام زيادة البحث بيلاقي بيه المقال. */
  goals: string[];
  images: { cover: Photo; card: Photo; next: Photo };
  conclusion: string;
  service: { icon: string; title: string; text: string; href: string };
  /** المقالات المقترحة. الفاضية بتتملي لوحدها. */
  similar: string[];
  interest: string[];
  /**
   * وقت المختصر والكامل. null يعني النص الكامل لسه هيتكتب، وshort يعني المقال قصير
   * ومالوش تفاصيل.
   */
  full: { short: string; whole: string } | "short" | null;
  sections: ArticleSection[];
};
