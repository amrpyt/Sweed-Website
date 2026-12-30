import Image from "next/image";
import styles from "./media-block.module.css";

/** نسب الصور الثابتة في القسم 7. */
export type MediaRatio = "project" | "article" | "person" | "wide";

export type MediaBlockProps = {
  /** الصورة الحقيقية المعتمدة. من غيرها بيتعرض بلوك لون بأشكال هندسية. */
  src?: string;
  alt?: string;
  ratio?: MediaRatio;
  /** اسم العنصر المؤقت في القسم 10، عشان سكربت العناصر المؤقتة يعده. */
  placeholder?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * T14-5 §7: بديل الصور. لو في صورة معتمدة بيعرضها بـ next/image، ولو مفيش
 * بيعرض بلوك لون فيه أشكال هندسية. مفيش مكان فاضي، ولا كلمة صورة، ولا كلام
 * للمصور.
 */
export function MediaBlock({
  src,
  alt = "",
  ratio = "project",
  placeholder = "project-media",
  className = "",
  priority = false,
  sizes = "(min-width: 60rem) 33vw, (min-width: 40rem) 50vw, 100vw",
}: MediaBlockProps) {
  if (src) {
    return (
      <div className={`${styles.media} ${className}`} data-ratio={ratio}>
        <Image alt={alt} className={styles.image} fill priority={priority} sizes={sizes} src={src} />
      </div>
    );
  }

  return (
    <div className={`${styles.media} ${className}`} data-placeholder={placeholder} data-ratio={ratio}>
      <svg
        aria-hidden="true"
        className={styles.shapes}
        preserveAspectRatio="xMinYMid slice"
        viewBox="0 0 360 200"
      >
        <path d="M0 0h100a100 100 0 0 1-100 100z" fill="#f15e58" />
        <path d="M100 0h100v100a100 100 0 0 1-100-100z" fill="#ff8fb0" />
        <circle cx="50" cy="150" fill="#fff" opacity=".95" r="50" />
        <circle cx="50" cy="150" fill="#ed2062" r="22" />
        <path d="M100 200a100 100 0 0 1 100-100v100z" fill="#5b45a0" />
        <path d="M200 0a100 100 0 0 0 100 100V0z" fill="#fff" opacity=".18" />
        <path d="M200 100h100a100 100 0 0 1-100 100z" fill="#ffc7bd" />
      </svg>
    </div>
  );
}
