import { gunzipSync } from "node:zlib";
import type { LegacyPageKey } from "./legacy-routes";
import { offersReferenceHtmlBase64 } from "./reference-html-offers";

/* T14-5 القسم 8.2 لـ 8.5: الخدمات ومن نحن وأعمالنا اتبنوا من أول بريأكت،
   فالـ HTML المخزن بتاعهم اتشال. فاضلة الباقات لحد القسم 8.6. */
const referenceSources = {
  offers: offersReferenceHtmlBase64,
} satisfies Partial<Record<LegacyPageKey, readonly string[]>>;

export type ReferenceHtmlPage = keyof typeof referenceSources;

export function hasReferenceHtml(page: LegacyPageKey): page is ReferenceHtmlPage {
  return page in referenceSources;
}

export function getReferenceHtmlBuffer(page: ReferenceHtmlPage) {
  const encoded = referenceSources[page].join("");
  return gunzipSync(Buffer.from(encoded, "base64"));
}

export function getReferenceHtml(page: ReferenceHtmlPage) {
  return getReferenceHtmlBuffer(page).toString("utf8");
}
