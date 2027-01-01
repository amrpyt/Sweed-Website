import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { images, type ImageName } from "@content/images";

type PicProps = {
  image: { file: string; alt: string };
  className?: string;
  style?: CSSProperties;
  loading?: string;
  width?: string;
  height?: string;
  /** عرض الصورة على الشاشة، عشان المتصفح يحمل أقرب مقاس. */
  sizes?: string;
  /** أول صورة في الصفحة بس. */
  priority?: boolean;
};

/**
 * صورة بنفس شكلها في الصفحة المعتمدة، وبتتحمل avif أو webp على مقاس الشاشة.
 * العرض والطول الأصليين مكتوبين كنسبة، فالصفحة ما بتتحركش وهي بتحمل ومقاس
 * الصورة بيفضل من CSS زي ما هو.
 */
export function Pic({
  image,
  className,
  style,
  loading,
  width,
  height,
  sizes,
  priority,
}: PicProps) {
  const source = images[image.file as ImageName];
  if (!source)
    throw new Error(`صورة مش موجودة في content/images.ts: ${image.file}`);
  const vector = source.src.endsWith(".svg");
  const { props } = getImageProps({
    src: source.src,
    alt: image.alt,
    width: source.width,
    height: source.height,
    sizes: sizes ?? (vector ? undefined : "100vw"),
    quality: 85,
    unoptimized: vector,
  });
  const eager = priority || loading === "eager";

  return (
    // eslint-disable-next-line @next/next/no-img-element -- getImageProps هو next/image نفسه، من غير ستايل زيادة
    <img
      src={props.src}
      srcSet={props.srcSet}
      sizes={props.sizes}
      alt={image.alt}
      className={className}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      height={height}
      loading={eager ? "eager" : "lazy"}
      style={{
        aspectRatio: width
          ? undefined
          : `auto ${source.width} / ${source.height}`,
        ...style,
      }}
      width={width}
    />
  );
}
