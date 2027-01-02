import { editable } from "./editable";

/* أرقام سويد. أي رقم يتغير هنا بيتغير في كل مكان بيظهر فيه. */
export const stats = editable("stats", [
  { value: 17, sign: "+", label: "سنة خبرة في السوق" },
  { value: 343, sign: "+", label: "مشروع في مجالات مختلفة" },
  { value: 150, sign: "+", label: "عميل اشتغلنا معاهم" },
  { value: 98, sign: "%", label: "التزام بمواعيد التسليم" },
]);
