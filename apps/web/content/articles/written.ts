import { projectNeedsDirection } from "./project-needs-direction";
import { adsWithoutReturn } from "./ads-without-return";
import { fiveBrandDecisions } from "./five-brand-decisions";
import { marketingMetricsThatMatter } from "./marketing-metrics-that-matter";
import { howToChooseMarketingPackage } from "./how-to-choose-marketing-package";
import { whyAiDemoHelpsSales } from "./why-ai-demo-helps-sales";
import type { Article } from "./types";

/** المقالات المكتوبة في الملفات، الأحدث الأول. الجديد بيتضاف من لوحة الإدارة. */
export const articles: readonly Article[] = [
  projectNeedsDirection,
  adsWithoutReturn,
  fiveBrandDecisions,
  marketingMetricsThatMatter,
  howToChooseMarketingPackage,
  whyAiDemoHelpsSales,
];
