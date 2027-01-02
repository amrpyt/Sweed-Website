import { editable } from "./editable";
import type { Approval } from "./approval";

/* آراء العملاء. الكلام والاسم مؤقتين لحد ما رأي حقيقي يوصل بموافقة صاحبه. */
type Review = { text: string; name: string; role: string; approval: Approval };

const waiting = {
  text: "نص رأي العميل هنا بعد موافقته على النشر.",
  name: "اسم العميل",
  approval: null,
};

export const reviews: Review[] = editable("reviews", [
  { ...waiting, role: "صاحب مشروع" },
  { ...waiting, role: "مديرة تسويق" },
  { ...waiting, role: "صاحب متجر" },
  { ...waiting, role: "مدير مصنع" },
  { ...waiting, role: "صاحبة براند" },
  { ...waiting, role: "صاحب عيادة" },
]);
