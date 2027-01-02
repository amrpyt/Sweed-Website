let timer: ReturnType<typeof setTimeout>;

/** رسالة صغيرة تحت الشاشة بتختفي لوحدها. */
export function toast(message: string) {
  let box = document.getElementById("site-toast");
  if (!box) {
    box = document.createElement("div");
    box.id = "site-toast";
    box.setAttribute("role", "status");
    document.body.append(box);
  }
  box.textContent = message;
  box.classList.add("on");
  clearTimeout(timer);
  timer = setTimeout(() => box.classList.remove("on"), 2600);
}
