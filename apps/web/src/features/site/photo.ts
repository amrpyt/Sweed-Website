import { uploaded } from "@content/fields";
import { images } from "@content/images";
import { getImageProps } from "next/image";

/** صورة من content/images.ts، أو صورة اترفعت من لوحة الإدارة. */
export function photo(name: string): {
  src: string;
  width: number;
  height: number;
} {
  if (Object.hasOwn(images, name)) return images[name as keyof typeof images];
  const upload = uploaded.exec(name);
  if (!upload) throw new Error(`صورة مش موجودة في content/images.ts: ${name}`);
  return {
    src: `/media/${upload[1]}.webp`,
    width: Number(upload[2]),
    height: Number(upload[3]),
  };
}

/** لينك الصورة وهي جوه رسم SVG: نفس الصورة avif أو webp بعرض 1024، أو أصغر لو الأصل أصغر. */
export const drawnPhoto = (name: string) => {
  const { src, width, height } = photo(name);
  return getImageProps({
    src,
    width: Math.min(width, 1024),
    height,
    alt: "",
    quality: 85,
  }).props.srcSet!.split(" ")[0]!;
};
