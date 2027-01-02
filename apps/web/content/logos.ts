import { editable } from "./editable";
import type { Approval } from "./approval";

/* شعارات العملاء. image فاضية يعني المكان لسه محجوز برقم. */
type Logo = { name: string; image: string; approval: Approval };

export const logos: Logo[] = editable(
  "logos",
  Array.from({ length: 16 }, (_, i) => ({
    name: `شعار ${String(i + 1).padStart(2, "0")}`,
    image: "",
    approval: null,
  })),
);
