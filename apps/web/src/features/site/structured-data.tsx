import type { Article } from "@content/articles";
import { articleHref, articleSeo, fullTitle } from "@content/articles";
import { company } from "@content/company";
import { seo, type SeoRoute } from "@content/seo";
import { siteConfig } from "@/content/site";
import { photo } from "./photo";
import { shareImage } from "./share-image";

/**
 * بيانات منظمة لجوجل من نفس محتوى الصفحة. من غير تقييمات ومن غير أسعار. أي حاجة لسه
 * ما اتأكدتش، زي الإيميل وحسابات التواصل الفاضية، ما بتتكتبش.
 */
const at = (path: string) => new URL(path, siteConfig.url).href;
const sweed = { "@id": at("/#company") };

export const companyData = () => ({
  "@type": "ProfessionalService",
  ...sweed,
  name: company.name,
  slogan: company.slogan,
  url: at("/"),
  logo: at("/sweed-logo.png"),
  image: at(shareImage("/")),
  foundingDate: String(company.since),
  telephone: company.phoneUrl.replace("tel:", ""),
  email: company.emailConfirmed ? company.email : undefined,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address,
    addressCountry: "EG",
  },
  openingHours: "Sa-Th 10:00-19:00",
  sameAs: company.social
    .map(({ href }) => href)
    .filter((href) => href && !href.startsWith("https://wa.me/")),
});

type Question = { summary?: string; label?: string; text: string };
export const questionsData = (entries: readonly Question[]) => ({
  "@type": "FAQPage",
  mainEntity: entries.map(({ summary, label, text }) => ({
    "@type": "Question",
    name: summary ?? label,
    acceptedAnswer: { "@type": "Answer", text },
  })),
});

const pathData = (steps: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["الرئيسية", "/"], ...steps].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: at(path!),
  })),
});

export const serviceData = (route: SeoRoute, entries: readonly Question[]) => {
  const { title, description } = seo[route];
  return describeService(
    route,
    title.replace(/، سويد$/, ""),
    description,
    entries,
  );
};

export const describeService = (
  route: string,
  name: string,
  description: string,
  entries: readonly Question[],
) => [
  {
    "@type": "Service",
    name,
    description,
    url: at(route),
    provider: {
      "@type": "ProfessionalService",
      ...sweed,
      name: company.name,
    },
  },
  pathData([
    ["خدماتنا", "/services"],
    [name, route],
  ]),
  ...(entries.length ? [questionsData(entries)] : []),
];

export const articleData = (article: Article) => {
  const route = articleHref(article);
  const publisher = {
    "@type": "Organization",
    ...sweed,
    name: company.name,
    logo: at("/sweed-logo.png"),
  };
  return [
    {
      "@type": "Article",
      headline: fullTitle(article),
      description: articleSeo(article).description,
      datePublished: article.date,
      /* المقال الجديد مالوش صورة مشاركة معمولة، فصورته هي اللي بتتكتب. */
      image: at(
        route in seo ? shareImage(route) : photo(article.images.cover).src,
      ),
      mainEntityOfPage: at(route),
      inLanguage: "ar-EG",
      author: publisher,
      publisher,
    },
    pathData([
      ["المقالات", "/articles"],
      [fullTitle(article), route],
    ]),
  ];
};
