import { editable } from "./editable";

/*
 * فيديوهات الموقع. حط رقم الفيديو من لينك يوتيوب، زي abc123 من
 * youtube.com/watch?v=abc123. طول ما الخانة فاضية، الزرار بيقول إن الفيديو
 * لسه بيتجهز.
 */
export const videos = editable("videos", {
  intro: "",
  services: "",
  portfolio: "",
});
