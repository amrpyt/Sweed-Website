import { notFoundPage } from "@content/pages/states";
import { StatePage } from "@/features/site/pages/state";
import "@/styles/approved/article.css";
import "@/styles/approved/extra.css";

/** لينك خدمة مش موجودة أو مخفية. نفس صفحة الرابط الغلط. */
export default function NotFound() {
  return <StatePage {...notFoundPage} />;
}
