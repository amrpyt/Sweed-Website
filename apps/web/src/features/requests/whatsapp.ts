import { whatsappLink } from "@content/company";
import type { RequestInput } from "./schema";

type Answer = { shown: string; text?: string; pack?: string };

const answer = ({ shown, text, pack }: Answer) => [shown, pack, text].filter(Boolean).join("، ");

/** رسالة الواتساب فيها نفس اللي الزائر كتبه، عشان ما يكتبوش تاني لو الطلب ما وصلش. */
export function requestWhatsappLink(request: RequestInput) {
  const rows: [string, string | undefined][] =
    request.form === "landing"
      ? [
          ["الاسم", request.n],
          ["الواتساب", request.t],
          ["اللي حاصل معايا", request.pains?.join("، ")],
          ["مشروعي", request.option],
        ]
      : request.form === "offer"
      ? [
          ["العرض", request.o],
          ["الاسم", request.n],
          ["الواتساب", request.t],
        ]
      : [
          ["محتاج", answer(request.need)],
          ["أكتر حاجة تعباني", answer(request.pain)],
          ["المجال", answer(request.sec)],
          ["المرحلة", answer(request.stg)],
          ["الهدف", answer(request.goal)],
          ["صاحب القرار", answer(request.who)],
          ["الاسم", request.n],
          ["الواتساب", request.m],
          ["النشاط ومكانه", request.a],
          ["ملاحظة", request.msg],
          ["الميعاد", `${request.day}، ${request.hour}، ${request.place}`],
        ];
  return whatsappLink(
    rows
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
      .join("\n"),
  );
}
