import { loadContent } from "@/features/content/load";
import { PreviewBar } from "@/features/content/preview-bar";
import { SiteFrame, type SiteFrameProps } from "./site-frame";

/** قالب الصفحة ومعاه آخر محتوى منشور. صفحة العطل بتستخدم SiteFrame لوحده، من غير قاعدة. */
export async function SiteDocument(props: SiteFrameProps) {
  await loadContent();
  return <SiteFrame {...props} end={<PreviewBar />} />;
}
