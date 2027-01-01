import { editable } from "../editable";
import { bookLabel } from "../session";
import { company } from "../company";

/** كلام صفحة المقالات. عنوان أي مقال وصورته ووقته من content/articles. */
export const articlesPage = editable("pages/articles", {
  hero: {
    place: "مكانك في الموقع",
    home: "الرئيسية",
    name: "المقالات",
    title: "5 دقايق قراية",
    highlight: "توفر عليك شهور تجربة",
    text: "نصايح قصيرة من شغلنا اليومي، تقراها وتطبقها في نفس اليوم.",
    placeholder: "اكتب اللي شاغلك، زي إعلانات أو لوجو",
    search: "دور في المقالات",
    button: "دور",
    hint: "ناس كتير بتدور على",
    words: [
      "يظبط شغله",
      "يركز في هدفه",
      "يزود أرباحه",
      "شركته تمشي من غيره",
      "إعلانات",
      "لوجو",
      "ميزانية",
      "باقة",
    ],
  },
  featured: {
    slug: "project-needs-direction",
    image: { file: "articles-01", alt: "" },
    label: "ابدأ من هنا",
    read: "اقرا المقال",
  },
  latest: {
    label: "المواضيع",
    title: "عايز تفهم إيه",
    highlight: "النهارده؟",
    text: "دوس على نجمة وشوف مقالاتها.",
    topics: "المواضيع",
    all: "الكل",
    soon: "قريب",
    sort: "الترتيب",
    newest: "الأحدث",
    fastest: "الأسرع",
    read: "اقرا المقال",
    /* مقال واحد، واتنين، وأكتر. n بتتبدل بالعدد. */
    count: ["مقال واحد", "مقالين", "{n} مقالات"],
    /* لما البحث ما يلاقيش، ولما الموضوع لسه فاضي. */
    empty: ["مفيش مقال عن {q} لسه", "لسه ما كتبناش في الموضوع ده"],
    emptyText: "قولنا عايز تعرف إيه، ونكتبهولك.",
    ask: "ابعت سؤالك",
    askUrl: company.whatsappUrl,
    more: "شوف الباقي",
  },
  problems: {
    label: "حسب مشكلتك",
    title: "اختار اللي تاعبك،",
    highlight: "والمقال يوصلك",
    text: "دوس على مشكلتك، والمقال اللي يحلها يفتحلك.",
    list: "المشاكل",
    open: "افتح المقال",
  },
  ranking: {
    newest: { title: "أحدث", highlight: "المقالات" },
    most: {
      title: "أكثر المقالات",
      highlight: "قراءة",
      temporary: "ترتيب مؤقت",
    },
  },
  lessons: {
    label: "أهم المقالات",
    title: "أول مرة هنا؟",
    highlight: "ابدأ بالتلاتة دول",
    text: "اقراهم بالترتيب، وهتفهم مشروعك محتاج إيه.",
    links: [
      {
        slug: "project-needs-direction",
        image: { file: "articles-03", alt: "" },
      },
      {
        slug: "marketing-metrics-that-matter",
        image: { file: "articles-04", alt: "" },
      },
      {
        slug: "ads-without-return",
        image: { file: "services-07", alt: "" },
      },
    ],
  },
  relation: {
    label: "على قد وقتك",
    title: "معاك",
    highlight: "كام دقيقة؟",
    text: "كل مقال مكتوب عليه وقته، اختار اللي يكفي فنجان قهوتك.",
    previous: "السابق",
    all: "شوف كل المقالات",
    next: "التالي",
  },
  cta: {
    image: { file: "home-05", alt: "" },
    label: "خطوتك الجاية",
    title: "فهمت المشكلة؟",
    highlight: "تعالى نحلها سوا",
    text: "كل مشروع ليه أرقامه وظروفه. احجز جلسة تشخيص ونبدأ من وضعك إنت.",
    links: [
      { href: "/contact", label: bookLabel },
      { href: "/services", label: "شوف خدماتنا" },
    ],
  },
});

export type ArticlesContent = typeof articlesPage;
