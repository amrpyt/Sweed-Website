import type { Behavior } from "@/features/site/behaviors/core";
import { $ } from "@/features/site/behaviors/core";
import { isMeasuring, VISIT_KEY } from "./track";

/*
 * قراية المقالات: عداد عندنا من غير اسم ولا رقم. بيشتغل للي وافق على القياس بس، زي باقي
 * القياس. اللي اتقرا في الزيارة بيفضل على جهاز الزائر لحد ما يقفل الصفحة.
 */
/** اللي فتح وقفل على طول مش قراية. */
export const SECONDS = 10;

type Event = "reads" | "finished" | "booking" | "whatsapp";

function visit(): Record<string, Event[]> {
  try {
    return JSON.parse(sessionStorage.getItem(VISIT_KEY) ?? "{}");
  } catch {
    return {};
  }
}

/** المقالات اللي اتقرت في نفس الزيارة. بتتبعت مع الطلب، وبتتعد من غير ما تتسجل معاه. */
export const readArticles = () =>
  isMeasuring() ? Object.keys(visit()).slice(0, 20) : [];

/** كل حدث مرة واحدة في الزيارة. */
function count(slug: string, event: Event) {
  const before = visit();
  const done = before[slug] ?? [];
  if (done.includes(event)) return;
  try {
    sessionStorage.setItem(
      VISIT_KEY,
      JSON.stringify({ ...before, [slug]: [...done, event] }),
    );
  } catch {
    /* من غير تخزين مش هنعرف اتعد قبل كده ولا لأ، فمش بنعد. */
    return;
  }
  void fetch("/api/articles", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slug, event }),
    /* الضغطة بتفتح صفحة تانية، والعدة لازم توصل. */
    keepalive: true,
  }).catch(() => undefined);
}

/** اللينك ده حجز ولا واتساب سويد. زرار ابعته لحد محتاجه مش كلام مع سويد. */
export function pressOf(href: string): Event | undefined {
  if (/^\/contact(?:[?#]|$)/.test(href)) return "booking";
  return /^https:\/\/wa\.me\/\d/.test(href) ? "whatsapp" : undefined;
}

export const countReading: Behavior = ({ on, every, watch }) => {
  const slug = location.pathname.split("/").at(-1)!;
  const end = $(".rz");
  let seconds = 0;
  let seen = false;
  const read = () => {
    if (isMeasuring()) count(slug, "reads");
  };
  if (end)
    watch((entries) => {
      seen ||= entries.some(({ isIntersecting }) => isIntersecting);
    }).observe(end);
  /* الموافقة ممكن تيجي والمقال مفتوح، فكل ثانية بتراجع. */
  every(1000, () => {
    if (!document.hidden) seconds += 1;
    if (seconds < SECONDS || !isMeasuring()) return;
    read();
    if (seen) count(slug, "finished");
  });
  on(
    document,
    "click",
    (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a");
      const press = pressOf(link?.getAttribute("href") ?? "");
      if (!press || !isMeasuring()) return;
      read();
      count(slug, press);
    },
    { capture: true },
  );
};
