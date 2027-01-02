/**
 * عنوان الصفحة بياخد حجمه قبل أول رسمة، من غير ما يستنى باقي الكود، فالصفحة ما بتتحركش بعد
 * ما تظهر. الدالة بتتكتب جوه الصفحة زي ما هي، فممنوع تستخدم أي حاجة من برة جسمها.
 */
export function fitTitles(selector: string) {
  /* على الموبايل والتابلت العنوان بيفضل سطر واحد لحد 20، وباقي العناوين لحد 16. */
  const small = document.documentElement.clientWidth < 1200;
  const least = { h1: small ? 20 : 30, rest: small ? 16 : 18 };
  const all = [...document.querySelectorAll<HTMLElement>(selector)];
  for (const title of all) {
    title.style.removeProperty("--fz");
    title.classList.remove("two");
  }
  /* القياس كله الأول وبعده الكتابة، عشان المتصفح ما يرتبش الصفحة من جديد مع كل عنوان. */
  const sizes = (titles: HTMLElement[]) =>
    titles.map((title) => {
      const range = document.createRange();
      range.selectNodeContents(title);
      const max = parseFloat(getComputedStyle(title).fontSize);
      const room = title.closest(".xh,.xw")
        ? title.parentElement!.clientWidth
        : 1240;
      const available =
        Math.min(room, document.documentElement.clientWidth - 32, 1240) - 2;
      const size = Math.min(
        max,
        (max * available) / range.getBoundingClientRect().width,
      );
      return { title, size };
    });
  const shown = sizes(all.filter((title) => title.offsetParent));
  const long = shown.filter(
    ({ title, size }) =>
      size < (title.tagName === "H1" ? least.h1 : least.rest),
  );
  for (const { title } of long) title.classList.add("two");
  const split = sizes(long.map(({ title }) => title));
  for (const { title, size } of [
    ...shown.filter((one) => !long.includes(one)),
    ...split,
  ])
    title.style.setProperty("--fz", `${Math.floor(size * 10) / 10}px`);
}

/*
 * أول سطر في الصفحة، وده مقصود: أي سكريبت بيستنى ملفات الشكل، فباقي الصفحة ما بيترسمش قبلها.
 * وبعدها العنوان بياخد مقاسه أول ما يوصل من النت، مش بعد الصفحة كلها.
 */
const early = `(()=>{const f=${fitTitles.toString()};const s="h1[data-fit]";let seen=0;
const check=()=>{const n=document.querySelector(s)?.textContent.length??0;if(n!==seen){seen=n;f(s)}};
const watch=new MutationObserver(check);watch.observe(document.documentElement,{childList:true,subtree:true});
addEventListener("DOMContentLoaded",()=>{watch.disconnect();f(s);document.fonts.ready.then(()=>f(s))})})()`;

export const FitScript = () => (
  <script dangerouslySetInnerHTML={{ __html: early }} />
);
