import { articles } from "../../content/articles";
import { homeProjects } from "../../content/projects";
import { seo } from "../../content/seo";

/** كل صفحات الموقع المفتوحة، من نفس الملف اللي خريطة الموقع بتقرا منه. */
export const publicPages = Object.keys(seo);

/** صفحات محتاجة عين صاحب المشروع، مفتوحة في المراجعة بس. */
export const draftPages = [
  "/faq",
  "/enterprise",
  "/products",
  `/portfolio/${homeProjects[0]!.slug}`,
  "/go/diagnosis",
];

/** اللينكات القديمة وكل واحد بيروح فين. */
export const moved = {
  "/services/development": "/services/software-development",
  "/diagnosis": "/services/diagnosis",
  "/work": "/portfolio",
  "/work/damer-boubyan": "/portfolio",
};

export const articleCount = articles.length;
