import { notFoundPage } from "@content/pages/states";
import { StatePage } from "@/features/site/pages/state";
import "@/styles/approved/extra.css";

/** لينك مقال مش موجود أو مخفي. نفس صفحة الرابط الغلط. */
export default function NotFound() {
  return <StatePage {...notFoundPage} />;
}
