/**
 * T14-5 القسم 11، بيانات منظمة: ProfessionalService و FAQPage و Article
 * و BreadcrumbList. من غير تقييمات ومن غير أسعار، زي ما البرومت بيقول.
 */

import { company, whatsappNumber } from "@/content/company";
import { sweedBrand } from "@sweed/brand";
import { siteConfig } from "@/content/site";

function url(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function professionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: company.name,
    slogan: company.slogan,
    url: url("/"),
    foundingDate: String(sweedBrand.since),
    telephone: `+2${company.phone}`,
    email: company.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address,
      addressCountry: "EG",
    },
    openingHours: "Sa-Th 10:00-19:00",
    areaServed: company.serviceAreas,
    sameAs: [`https://wa.me/${whatsappNumber}`],
  } as const;
}

export function faqPageSchema(items: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  } as const;
}

export function articleSchema(article: {
  title: string;
  summary: string;
  slug: string;
  publishedAt: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    url: url(`/articles/${article.slug}`),
    datePublished: article.publishedAt,
    inLanguage: "ar-EG",
    ...(article.image ? { image: url(article.image) } : {}),
    author: { "@type": "Organization", name: company.name },
    publisher: { "@type": "Organization", name: company.name },
  } as const;
}

export function breadcrumbSchema(trail: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: url(item.path),
    })),
  } as const;
}
