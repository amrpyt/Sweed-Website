import type { Metadata } from "next";
import { DesignSystemGallery } from "@/features/design-system/design-system-gallery";

/**
 * T14-5 القسم 3، المرحلة 2: "خلصت لما: صفحة تجربة داخلية فيها كل المكونات
 * بكل حالاتها".
 *
 * الصفحة دي للمراجعة بس، مش للزائر. فيها الأشكال العشرين من القسم 7 والحركات
 * الخمستاشر والزراير والكروت بكل حالاتها. noindex دايما.
 */
export const metadata: Metadata = {
  title: "معرض المكونات الداخلي | سويد",
  robots: { index: false, follow: false },
};

export default function DesignSystemPage() {
  return <DesignSystemGallery />;
}
