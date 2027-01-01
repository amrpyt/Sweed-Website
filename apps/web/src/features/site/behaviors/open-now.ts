import { $, type Behavior } from "./core";

/** السبت للخميس، 10 الصبح لـ 7 بالليل بتوقيت القاهرة. */
const isOpen = (at: Date) => {
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Cairo",
      ...options,
    }).format(at);
  const hour = Number(part({ hour: "2-digit", hourCycle: "h23" }));
  return part({ weekday: "short" }) !== "Fri" && hour >= 10 && hour < 19;
};

/** سطر المواعيد بيقول إحنا موجودين دلوقتي ولا لأ. */
export const openNow: Behavior = ({ every }) => {
  const line = $("#kOpen");
  if (!line) return;
  const words = $("span", line)!;
  const closed = words.textContent;
  const update = () => {
    const open = isOpen(new Date());
    line.classList.toggle("yes", open);
    words.textContent = open ? (line.dataset.open ?? closed) : closed;
  };
  update();
  every(60_000, update);
};
