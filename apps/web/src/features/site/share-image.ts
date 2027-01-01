/** صورة المشاركة لكل صفحة. بتتعمل بـ scripts/t14-6/share-images.mjs. */
export const shareImage = (route: string) =>
  `/share/${route === "/" ? "home" : route.slice(1).replaceAll("/", "-")}.jpg`;
