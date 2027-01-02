import { shell } from "@content/shell";
import { $$, type Behavior } from "./core";
import { toast } from "./toast";

/** مشغل يوتيوب من غير ملفات متابعة، وبيتحمل لما الزائر يدوس بس. */
export function player(id: string, title: string) {
  const frame = document.createElement("iframe");
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&hl=ar`;
  frame.title = title;
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  frame.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;border:0;z-index:3";
  return frame;
}

/** زرار التشغيل اللي جوه صورة: الفيديو بيشتغل مكان الصورة. */
export const inlineVideo: Behavior = ({ on }) => {
  for (const button of $$("[data-video]"))
    on(button, "click", () => {
      const id = button.dataset.video;
      const place = button.closest("figure") ?? button.parentElement;
      if (!id || !place) {
        toast(shell.videoPending);
        return;
      }
      const frame = player(id, button.getAttribute("aria-label") ?? "");
      place.append(frame);
      frame.focus();
    });
};
