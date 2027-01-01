import { offerNames } from "@content/offer-names";
import { topics } from "@content/articles";
import { siteConfig } from "@/content/site";
import { crmReply, refuseCrm } from "@/features/crm/access";

const pages = {
  diagnosis: "جلسة التشخيص",
  consulting: topics.consult,
  branding: topics.brand,
  identity: topics.ident,
  "digital-marketing": topics.mkt,
  media: topics.film,
  advertising: topics.ads,
  "software-development": topics.code,
};

/** كتالوج الخدمات والعروض بالأسماء اللي بتوصل في الطلبات. من غير أسعار، لأن الموقع مفيهوش أسعار. */
export function GET(request: Request) {
  return (
    refuseCrm(request) ??
    crmReply({
      services: Object.entries(pages).map(([id, name]) => ({ id, name, url: `${siteConfig.url}/services/${id}` })),
      offers: offerNames.map((name) => ({ name })),
    })
  );
}
