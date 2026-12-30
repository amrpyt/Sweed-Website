import type { LucideIcon, LucideProps } from "lucide-react";

/**
 * T14-5 §7 و B6: الأيقونات من lucide-react بس، سمك 1.7 ومقاس 20.
 * Font Awesome كان بيتحمل من cdnjs، واتشال خالص.
 */
export function Icon({
  icon: Glyph,
  size = 20,
  ...props
}: Omit<LucideProps, "ref"> & { icon: LucideIcon }) {
  return <Glyph aria-hidden="true" focusable="false" size={size} strokeWidth={1.7} {...props} />;
}
