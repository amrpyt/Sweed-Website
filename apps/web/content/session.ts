import { editable } from "./editable";

/** كلام زرار الحجز في كل الصفحات، مكتوب مرة واحدة. */
export const bookLabel = "احجز جلسة التشخيص";

/*
 * جلسة التشخيص ليها اسم واحد في الموقع كله. free علامة صغيرة بتظهر جنب الزرار وجنب اسم
 * الجلسة، ولو العرض خلص فضي الخانة من اللوحة أو من هنا والعلامة هتختفي من كل مكان.
 */
export const session = editable("session", {
  book: bookLabel,
  free: "مجانية",
});
