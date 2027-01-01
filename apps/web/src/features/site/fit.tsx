/**
 * عنوان الصفحة بياخد حجمه قبل أول رسمة، من غير ما يستنى باقي الكود، فالصفحة ما بتتحركش بعد
 * ما تظهر. الدالة بتتكتب جوه الصفحة زي ما هي، فممنوع تستخدم أي حاجة من برة جسمها.
 */
export function fitTitles(selector: string) {
  for (const title of document.querySelectorAll<HTMLElement>(selector)) {
    title.style.removeProperty("--fz");
    title.classList.remove("two");
    if (!title.offsetParent) continue;
    const range = document.createRange();
    range.selectNodeContents(title);
    const width = () => range.getBoundingClientRect().width;
    const max = parseFloat(getComputedStyle(title).fontSize);
    const room = title.closest(".xh,.xw")
      ? title.parentElement!.clientWidth
      : 1240;
    const available =
      Math.min(room, document.documentElement.clientWidth - 32, 1240) - 2;
    let size = Math.min(max, (max * available) / width());
    if (size < (title.tagName === "H1" ? 30 : 18)) {
      title.classList.add("two");
      size = Math.min(max, (max * available) / width());
    }
    title.style.setProperty("--fz", `${Math.floor(size * 10) / 10}px`);
  }
}

const early = `(()=>{const f=${fitTitles.toString()};f("h1[data-fit]");document.fonts.ready.then(()=>f("h1[data-fit]"))})()`;

export const FitScript = () => (
  <script dangerouslySetInnerHTML={{ __html: early }} />
);
