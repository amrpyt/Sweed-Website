/* المحتوى المشترك بين صفحات الخدمات. كل صفحة بتكتب كلامها في content/pages. */
type Image = { file: string; alt: string };
type Link = { href: string; label: string };

export type Title = {
  label: string;
  title: string;
  highlight: string;
  text?: string;
};
export type Top = {
  ariaLabel: string;
  link: string;
  link2: string;
  strong: string;
  title: string;
  highlight: string;
  text: string;
  links: Link[];
};
export type Parts = Title & {
  cards: { icon: string; image: Image; title: string; items: string[] }[];
};
export type Band = { ariaLabel: string; image: Image; strong: string };
export type Work = Title & {
  figures: { image: Image; caption: string }[];
  /** الصور دي توضيحية لحد ما صور الشغل الحقيقي تتحط، والقرار في content/temporary.ts. */
  temporary?: boolean;
  more: string;
};
export type Team = {
  image: Image;
  caption: string;
  title: string;
  highlight: string;
  text: string;
  items: { strong: string; label: string }[];
  steps: { strong: string; text: string }[];
  label: string;
  tools: string[];
};
export type Faq = Title & { entries: { summary: string; text: string }[] };
export type End = {
  image: Image;
  title: string;
  highlight: string;
  text: string;
  links: Link[];
  next: { href: string; icon: string; small: string; strong: string };
};
