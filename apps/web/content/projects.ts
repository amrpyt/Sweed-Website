import type { Approval } from "./approval";

/* المشروعات اللي في الرئيسية. الستة دول أمثلة مؤقتة لحد ما القصص الحقيقية توصل بموافقة أصحابها. */
type HomeProject = {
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

export const homeProjects: HomeProject[] = [
  { title: "تنظيم إدارة لمصنع", field: "الاستشارات", image: "home-12" },
  { title: "تطوير أعمال لمطعم", field: "الاستشارات", image: "home-13" },
  { title: "تسويق شهري لمتجر أونلاين", field: "التسويق", image: "home-14" },
  { title: "منصة لشركة خدمات", field: "البرمجة", image: "home-15" },
  { title: "حملة إعلانات لشركة", field: "التسويق", image: "home-16" },
  {
    title: "هوية كاملة لبراند جديد",
    field: "الهوية البصرية",
    image: "home-17",
  },
].map(({ image, ...project }) => ({
  ...waiting,
  ...project,
  image: { file: image, alt: `صورة مشروع ${project.title}` },
}));
