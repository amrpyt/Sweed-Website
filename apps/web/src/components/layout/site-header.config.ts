import type { SitePageKey } from "./site-routes";

export type NavItem = {
  href: string;
  label: string;
  active?: SitePageKey;
};

export const primaryNavigationId = "sweed-primary-navigation";

/**
 * T14-5 B8 و §7 الهيدر بند 4: كل بند بيفتح صفحته.
 * قبل كده كل اللينكات كانت /#home ومشتقاتها، فكانت بترمي الزائر على
 * الرئيسية مهما دوس على إيه.
 */
export const defaultNavItems: NavItem[] = [
  { href: "/", label: "الرئيسية", active: "home" },
  { href: "/services", label: "الخدمات", active: "services" },
  { href: "/offers", label: "الباقات", active: "offers" },
  { href: "/portfolio", label: "أعمالنا", active: "portfolio" },
  { href: "/about", label: "من نحن", active: "about" },
  { href: "/articles", label: "المقالات", active: "articles" },
  { href: "/contact", label: "تواصل معنا", active: "contact" },
];

export const homeNavItems: NavItem[] = defaultNavItems;

/**
 * N9: لينك الشركات الكبيرة في الفوتر. مش في القايمة الرئيسية عشان
 * القسم 8.6 بيوديه من صفحة الباقات، والفوتر مكانه التاني.
 */
export const footerQuickLinks: NavItem[] = [
  ...defaultNavItems.filter((item) => item.active !== "contact"),
  { href: "/enterprise", label: "للمطورين والمصانع والسلاسل" },
];

export function isActivePage(page: SitePageKey, active: SitePageKey) {
  if (page === "service-detail") return active === "services";
  if (page === "article-detail") return active === "articles";
  return page === active;
}
