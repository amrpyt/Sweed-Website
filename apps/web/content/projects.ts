import { editable } from "./editable";
import type { Approval } from "./approval";

/* المشروعات اللي في الرئيسية. الستة دول أمثلة مؤقتة لحد ما القصص الحقيقية توصل بموافقة أصحابها. */
export type Project = {
  /** اسم المشروع في اللينك، بالإنجليزي. */
  slug: string;
  title: string;
  field: string;
  story: string;
  image: { file: string; alt: string };
  approval: Approval;
};

const waiting = {
  story: "قصة المشروع بتتكتب هنا بعد موافقة صاحبه.",
  approval: null,
};

export const homeProjects: Project[] = editable(
  "projects",
  [
    {
      slug: "factory-management",
      title: "تنظيم إدارة لمصنع",
      field: "الاستشارات",
      image: "home-12",
    },
    {
      slug: "restaurant-growth",
      title: "تطوير أعمال لمطعم",
      field: "الاستشارات",
      image: "home-13",
    },
    {
      slug: "online-store-marketing",
      title: "تسويق شهري لمتجر أونلاين",
      field: "التسويق",
      image: "home-14",
    },
    {
      slug: "services-platform",
      title: "منصة لشركة خدمات",
      field: "البرمجة",
      image: "home-15",
    },
    {
      slug: "company-campaign",
      title: "حملة إعلانات لشركة",
      field: "التسويق",
      image: "home-16",
    },
    {
      slug: "new-brand-identity",
      title: "هوية كاملة لبراند جديد",
      field: "الهوية البصرية",
      image: "home-17",
    },
  ].map(({ image, ...project }) => ({
    ...waiting,
    ...project,
    image: { file: image, alt: `صورة مشروع ${project.title}` },
  })),
);

/** صفحة تفاصيل المشروع. الأجزاء التلاتة بتتكتب لكل مشروع بعد موافقة صاحبه. */
export const projectPage = editable("projects.page", {
  all: "أعمالنا",
  pending: { label: "مثال مؤقت", text: "المشروع الحقيقي هيتحط مكانه." },
  sections: [
    { id: "problem", title: "المشكلة", summary: "مشكلة العميل هتتكتب هنا." },
    { id: "work", title: "عملنا إيه؟", summary: "اللي اتعمل هيتكتب هنا." },
    {
      id: "result",
      title: "النتيجة",
      summary: "النتيجة هتتكتب هنا بعد موافقة العميل.",
    },
  ],
  conclusion: "قصة المشروع بتتكتب هنا بعد موافقة صاحبه.",
  help: {
    label: "عايز حاجة زي دي؟",
    title: "احكيلنا عن مشروعك",
    text: "جلسة التشخيص ساعة، وبعدها تعرف تبدأ بإيه.",
  },
});
