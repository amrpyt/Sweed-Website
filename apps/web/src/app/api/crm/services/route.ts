import { offerNames } from "@content/offer-names";
import { topics } from "@content/articles";
import { siteConfig } from "@/content/site";
import { publishedServices } from "@/features/content/published";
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
export async function GET(request: Request) {
  const refused = refuseCrm(request);
  if (refused) return refused;
  const added = (await publishedServices()).filter(({ shown }) => shown).map(({ slug, name }) => [slug, name]);
  return crmReply({
      services: [...Object.entries(pages), ...added].map(([id, name]) => ({ id, name, url: `${siteConfig.url}/services/${id}` })),
      offers: offerNames.map((name) => ({ name })),
  });
}
