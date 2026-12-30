export type SitePageKey =
  | "home"
  | "about"
  | "services"
  | "service-detail"
  | "offers"
  | "products"
  | "portfolio"
  | "articles"
  | "article-detail"
  | "faq"
  | "contact"
  | "diagnosis";

/** الصفحات الجديدة (زي /diagnosis) مبنية بـ React، فمالهاش ملف HTML قديم. */
/* T14-5 B5: خريطة ملفات الـ HTML اتشالت مع مجلد apps/web/site. */

export const legacyHrefMap: Record<string, string> = {
  "index.html": "/",
  "../index.html": "/",
  "pages/about.html": "/about",
  "about.html": "/about",
  "pages/services.html": "/services",
  "services.html": "/services",
  "pages/service-detail.html": "/services/legacy",
  "service-detail.html": "/services/legacy",
  "pages/offers.html": "/offers",
  "offers.html": "/offers",
  "pages/products.html": "/products",
  "products.html": "/products",
  "pages/portfolio.html": "/portfolio",
  "portfolio.html": "/portfolio",
  "pages/blog.html": "/articles",
  "blog.html": "/articles",
  "pages/article.html": "/articles/legacy",
  "article.html": "/articles/legacy",
  "pages/faq.html": "/faq",
  "faq.html": "/faq",
  "pages/contact.html": "/contact",
  "contact.html": "/contact",
};
