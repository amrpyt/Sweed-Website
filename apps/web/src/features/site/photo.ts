import { uploaded } from "@content/fields";
import { images } from "@content/images";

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
