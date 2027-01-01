/**
 * عنوان الصفحة بياخد حجمه قبل أول رسمة، من غير ما يستنى باقي الكود، فالصفحة ما بتتحركش بعد
 * ما تظهر. الدالة بتتكتب جوه الصفحة زي ما هي، فممنوع تستخدم أي حاجة من برة جسمها.
 */
export function fitTitles(selector: string) {
  /* على الموبايل والتابلت العنوان بيفضل سطر واحد لحد 20، وباقي العناوين لحد 16. */
  const small = document.documentElement.clientWidth < 1200;
  const least = { h1: small ? 20 : 30, rest: small ? 16 : 18 };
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
    if (size < (title.tagName === "H1" ? least.h1 : least.rest)) {
      title.classList.add("two");
      size = Math.min(max, (max * available) / width());
    }
    title.style.setProperty("--fz", `${Math.floor(size * 10) / 10}px`);
  }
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
