/**
 * §5: المشاريع. دي الأسماء الموجودة في الموقع دلوقتي، وتفضل مؤقتة لحد ما
 * محمد سويد يبعت القايمة الرسمية قبل النشر. الأرقام والنتايج اللي كانت
 * معاها اتشالت، والمشروع اللي كانت مكتوبة عليه نتيجة بالأرقام اتشال خالص.
 */

export type ProjectSector = "تطوير عقاري" | "خدمات يومية" | "صناعة" | "استشارات";
export type ProjectGroup = "استشارات" | "براند" | "تسويق" | "فيديو" | "دعاية" | "مواقع";

export type ProjectImage = {
  readonly src: string;
  readonly alt: string;
};

export type ProjectPermission = {
  readonly date: string;
  readonly scope: "name" | "name-images" | "name-images-results";
};

export type Project = {
  readonly slug: string;
  readonly title: string;
  readonly sector: ProjectSector;
  readonly group: ProjectGroup;
  readonly line: string;
  /** فاضية يعني MediaBlock، لحد ما الصور الرسمية توصل. */
  readonly images: readonly ProjectImage[];
  readonly permission?: ProjectPermission;
  /** true لحد ما البيانات الرسمية توصل. */
  readonly placeholder: boolean;
};

export const projects: readonly Project[] = [
  {
    slug: "snap-shop-growth",
    title: "سناب شوب، خطة نمو",
    sector: "خدمات يومية",
    group: "استشارات",
    line: "سألنا العملاء والتجار والكباتن، وطلعنا بخطة تشغيل وتسويق",
    images: [],
    placeholder: true,
  },
  {
    slug: "elmaher-growth",
    title: "الماهر جروب، خطة نمو",
    sector: "تطوير عقاري",
    group: "استشارات",
    line: "خطة مبيعات مقسومة على مراحل، ومراجعة كل 3 شهور",
    images: [],
    placeholder: true,
  },
  {
    slug: "industrial-project",
    title: "مشروع صناعي",
    sector: "صناعة",
    group: "استشارات",
    line: "خطة مبيعات وفريق، ومتابعة كل شهر",
    images: [],
    placeholder: true,
  },
  {
    slug: "sweed-brand",
    title: "سويد، البراند",
    sector: "استشارات",
    group: "براند",
    line: "شخصية البراند والدليل والكتالوج",
    images: [],
    placeholder: true,
  },
  {
    slug: "snap-shop-brand",
    title: "سناب شوب، البراند",
    sector: "خدمات يومية",
    group: "براند",
    line: "كلام مختلف للعميل والتاجر والكابتن، بنفس الروح",
    images: [],
    placeholder: true,
  },
  {
    slug: "damer-real-estate",
    title: "الضامر العقارية",
    sector: "تطوير عقاري",
    group: "تسويق",
    line: "محتوى وسكريبتات بتشرح المشروع بكلام واضح",
    images: [],
    placeholder: true,
  },
  {
    slug: "boubyan-urban",
    title: "بوبيان العمرانية",
    sector: "تطوير عقاري",
    group: "تسويق",
    line: "محتوى بيشرح المشروع ومكانه من غير صور مبالغ فيها",
    images: [],
    placeholder: true,
  },
  {
    slug: "snap-shop-marketing",
    title: "سناب شوب، التسويق",
    sector: "خدمات يومية",
    group: "تسويق",
    line: "محتوى فيسبوك وانستجرام وتيك توك",
    images: [],
    placeholder: true,
  },
  {
    slug: "damer-sphinx-fire",
    title: "الضامر وسفنكس فاير",
    sector: "تطوير عقاري",
    group: "فيديو",
    line: "فيلم عن تعاون الشركتين في أمان السكان",
    images: [],
    placeholder: true,
  },
  {
    slug: "snap-shop-video",
    title: "سناب شوب، الفيديو",
    sector: "خدمات يومية",
    group: "فيديو",
    line: "مواقف قصيرة من يوم الناس في المدينة",
    images: [],
    placeholder: true,
  },
  {
    slug: "boubyan-video",
    title: "بوبيان، الفيديو",
    sector: "تطوير عقاري",
    group: "فيديو",
    line: "فيديوهات بالخرايط والمخططات والمشروع لسه أرض",
    images: [],
    placeholder: true,
  },
  {
    slug: "elmaher-ooh",
    title: "الماهر جروب، لوحات الطرق",
    sector: "تطوير عقاري",
    group: "دعاية",
    line: "كل لوحة بكلام ومقاس يناسب مكانها",
    images: [],
    placeholder: true,
  },
  {
    slug: "sweed-catalog",
    title: "سويد، الكتالوج",
    sector: "استشارات",
    group: "دعاية",
    line: "كتالوج بيبدأ بمشكلة العميل وينتهي بالتواصل",
    images: [],
    placeholder: true,
  },
  {
    slug: "sweed-website",
    title: "موقع سويد",
    sector: "استشارات",
    group: "مواقع",
    line: "صفحات بتبدأ باللي تاعب الزائر",
    images: [],
    placeholder: true,
  },
];

export const projectSectors: readonly ProjectSector[] = [
  "تطوير عقاري",
  "خدمات يومية",
  "صناعة",
  "استشارات",
];

export const projectGroups: readonly ProjectGroup[] = [
  "استشارات",
  "براند",
  "تسويق",
  "فيديو",
  "دعاية",
  "مواقع",
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
