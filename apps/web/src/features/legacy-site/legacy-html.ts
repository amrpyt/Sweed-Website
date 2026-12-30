import "server-only";
import {
  applySweedReferenceTheme,
  referenceRevealOverrideCss,
  decorateReferenceActionButtons,
  guardReferenceScript,
  scopeReferenceHeadHtml,
  stripReferenceChrome,
  replaceReferenceStockImages,
  stripDeadReferenceLinks,
  stripReferenceForms,
} from "./reference-html-normalizer";
import { getReferenceHtml, hasReferenceHtml } from "./reference-html-sources";
import { legacyHrefMap, type LegacyPageKey } from "./legacy-routes";

type LegacyScript = {
  id: string;
  src?: string;
  type?: string;
  content?: string;
};

export type LegacyPageDocument = {
  title: string;
  headHtml: string;
  bodyHtml: string;
  scripts: LegacyScript[];
};

export type LegacyPresentation = "legacy" | "reference" | "exact" | "branded";

type LegacyPageOptions = {
  presentation?: LegacyPresentation;
};


/* T14-5 B5: ملفات apps/web/site اتشالت خالص. الصفحات اللي لسه على الـ HTML
   المرجعي بتقرا من reference-html-*.ts، والباقي React. */
function readPageSource(page: LegacyPageKey) {
  if (!hasReferenceHtml(page)) {
    throw new Error(`No approved reference HTML exists for legacy page: ${page}`);
  }

  return getReferenceHtml(page);
}

function extractFirst(pattern: RegExp, html: string) {
  return pattern.exec(html)?.[1] ?? "";
}

function rewriteAssetUrl(value: string) {
  return value
    .replaceAll("assets/mobile-polish.css", "/legacy-assets/mobile-polish.css")
    .replaceAll("../assets/mobile-polish.css", "/legacy-assets/mobile-polish.css")
    .replaceAll("assets/mobile-polish.js", "/legacy-assets/mobile-polish.js")
    .replaceAll("../assets/mobile-polish.js", "/legacy-assets/mobile-polish.js");
}

function rewriteLegacyLinks(html: string) {
  let output = html;

  for (const [legacyHref, nextHref] of Object.entries(legacyHrefMap)) {
    output = output.replaceAll(`href="${legacyHref}"`, `href="${nextHref}"`);
    output = output.replaceAll(`href='${legacyHref}'`, `href='${nextHref}'`);
  }

  return output;
}

function normalizeLegacyContactDetails(html: string) {
  return html
    .replaceAll("info@sweid.com", "info@sweed.com")
    .replaceAll("support@sweid.com", "info@sweed.com")
    .replaceAll("mohamedsweed2050@gmail.com", "info@sweed.com")
    .replaceAll("mailto:info@sweid.com", "mailto:info@sweed.com")
    .replaceAll("mailto:mohamedsweed2050@gmail.com", "mailto:info@sweed.com");
}

function applyHomepageBriefAdjustments(html: string, page: LegacyPageKey) {
  if (page !== "home") {
    return html;
  }

  return html
    .replace(">شركاء نجاح اشتغلوا معانا<", ">شركاء النجاح<")
    .replace('<section class="help-section">', '<section class="help-section" id="contact">')
    .replace(
      /<select id="quickService" required>[\s\S]*?<\/select>/,
      `<div data-home-services="true" style="display: grid; gap: 0.85rem;">
                        <p style="margin: 0; color: rgba(255,255,255,0.82); font-size: 0.95rem; font-weight: 700;">اختر خدمة أو أكثر حسب احتياجك الحالي</p>
                        <div style="display: flex; gap: 0.85rem; overflow-x: auto; padding-bottom: 0.3rem; scrollbar-width: thin;">
                            <label style="min-width: 220px; display: flex; align-items: center; gap: 0.75rem; padding: 1rem 1.1rem; border-radius: 18px; background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.18); color: white; cursor: pointer;">
                                <input type="checkbox" name="quickServices" value="digital-marketing">
                                <span>التسويق الرقمي والنمو</span>
                            </label>
                            <label style="min-width: 220px; display: flex; align-items: center; gap: 0.75rem; padding: 1rem 1.1rem; border-radius: 18px; background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.18); color: white; cursor: pointer;">
                                <input type="checkbox" name="quickServices" value="websites">
                                <span>المواقع والتجارب الرقمية</span>
                            </label>
                            <label style="min-width: 220px; display: flex; align-items: center; gap: 0.75rem; padding: 1rem 1.1rem; border-radius: 18px; background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.18); color: white; cursor: pointer;">
                                <input type="checkbox" name="quickServices" value="ai-automation">
                                <span>الذكاء الاصطناعي والأتمتة</span>
                            </label>
                        </div>
                    </div>`,
    )
    .replace('<section class="packages-section" id="packages">', '<section class="packages-section" id="offers">')
    .replace(">باقات مصممة خصيصاً لنجاحك<", ">باقات وعروض<")
    .replace(
      /<div class="packages-cta">[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/,
      `<div class="packages-cta">
                <button class="btn btn-secondary" onclick="openPopup()">
                    احصل على استشارة مخصصة
                </button>
            </div>
            <div class="products-more" data-packages-more="true">
                <a href="/offers" class="btn btn-primary">
                    مشاهدة المزيد
                </a>
            </div>
        </div>
    </section>`,
    )
    .replace(">خدماتنا الشاملة<", ">خدماتنا المتكاملة<")
    .replaceAll('href="pages/service-detail.html" class="service-link"', 'href="/services" class="service-link"');
}

function normalizeHtml(html: string, page: LegacyPageKey) {
  const normalized = applyHomepageBriefAdjustments(
    normalizeLegacyContactDetails(rewriteLegacyLinks(rewriteAssetUrl(html))),
    page,
  );

  return addSectionAnchors(normalized);
}

function normalizeReferenceHtml(html: string) {
  return normalizeLegacyContactDetails(rewriteLegacyLinks(rewriteAssetUrl(html)));
}

const sectionAnchorByClass: Record<string, string> = {
  "hero-section": "hero",
  "clients-marquee-section": "expertise",
  "problems-section": "problems",
  "stats-section": "stats",
  "help-section": "help",
  "why-section": "why",
  "expertise-section": "expertise",
  "partners-section": "partners",
  "portfolio-section": "portfolio",
  "process-section": "process",
  "testimonials-section": "testimonials",
  "packages-section": "packages",
  "services-section": "services",
  "products-section": "products",
  "about-section": "about",
  "blog-section": "blog",
  "faq-section": "faq",
  "cta-section": "cta",
  "hero-about": "hero",
  "company-intro": "intro",
  "ceo-message": "ceo",
  "our-story": "story",
  "vision-mission": "vision-mission",
  values: "values",
  commitment: "commitment",
  team: "team",
  partners: "partners",
  "services-hero": "hero",
  "service-hero": "hero",
  "service-intro": "intro",
  "secondary-services": "secondary-services",
  "contact-hero": "hero",
  "main-contact-section": "contact-form",
  "map-social-section": "map-social",
  "quick-faq-section": "quick-faq",
  "blog-hero": "hero",
  "blog-stats": "stats",
  "newsletter-section": "newsletter",
  "portfolio-hero": "hero",
  "filters-section": "filters",
  "success-stories": "success-stories",
  "quick-finder": "quick-finder",
  "related-articles": "related-articles",
};

function toUniqueId(baseId: string, usedIds: Set<string>) {
  if (!usedIds.has(baseId)) {
    usedIds.add(baseId);
    return baseId;
  }

  let index = 2;
  while (usedIds.has(`${baseId}-${index}`)) {
    index += 1;
  }

  const uniqueId = `${baseId}-${index}`;
  usedIds.add(uniqueId);
  return uniqueId;
}

function addSectionAnchors(html: string) {
  const usedIds = new Set(Array.from(html.matchAll(/\sid=["']([^"']+)["']/gi), (match) => match[1]));

  return html.replace(/<section\b([^>]*)>/gi, (match, attrs: string) => {
    if (/\sid=["'][^"']+["']/i.test(attrs)) {
      return match;
    }

    const classValue = /class=["']([^"']+)["']/i.exec(attrs)?.[1];
    if (!classValue) {
      return match;
    }

    const classes = classValue.split(/\s+/).filter(Boolean);
    const baseId = classes.map((className) => sectionAnchorByClass[className]).find(Boolean);
    if (!baseId) {
      return match;
    }

    return `<section id="${toUniqueId(baseId, usedIds)}"${attrs}>`;
  });
}


function extractScripts(html: string, page: LegacyPageKey, presentation: LegacyPresentation = "legacy") {
  const scripts: LegacyScript[] = [];
  let index = 0;
  const withoutScripts = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (_match, attrs: string, content: string) => {
    const src = /src=["']([^"']+)["']/i.exec(attrs)?.[1];
    const type = /type=["']([^"']+)["']/i.exec(attrs)?.[1];
    if (src && /(?:^|\/)mobile-polish\.js$/i.test(src)) {
      return "";
    }

    /* T14-5 B6: أي سكربت من سيرفر برة الموقع ما بيوصلش للصفحة أصلا.
       gsap و ScrollTrigger بيتحملوا من حزمة المشروع في reference-scripts. */
    if (src && /^https?:\/\//i.test(src)) {
      return "";
    }
    scripts.push({
      id: `legacy-${page}-${index++}`,
      src: src ? rewriteAssetUrl(src) : undefined,
      type,
      content:
        src
          ? undefined
          : presentation === "reference"
            ? guardReferenceScript(applySweedReferenceTheme(content))
            : guardReferenceScript(content),
    });
    return "";
  });

  return { scripts, html: withoutScripts };
}

export function getLegacyPage(page: LegacyPageKey, options: LegacyPageOptions = {}): LegacyPageDocument {
  const presentation = options.presentation ?? "reference";
  const raw = readPageSource(page);
  const title = extractFirst(/<title>([\s\S]*?)<\/title>/i, raw).trim() || "SWEED";
  const head = extractFirst(/<head[^>]*>([\s\S]*?)<\/head>/i, raw);
  const body = extractFirst(/<body[^>]*>([\s\S]*?)<\/body>/i, raw);
  const bodyWithoutChrome = presentation === "exact" ? body : stripReferenceChrome(body);
  // A1: مفيش فورم في الموقع غير الفورم الموحد، فبنشيل فورمات الـ HTML القديمة.
  // B9 و B11: اللينكات الميتة ولينكات # اللي مش بتفتح حاجة بتتشال.
  const bodyWithoutForms = replaceReferenceStockImages(stripDeadReferenceLinks(stripReferenceForms(bodyWithoutChrome)));
  const { html: bodyWithoutScripts, scripts } = extractScripts(bodyWithoutForms, page, presentation);
  const headAssets = head
    .replace(/<title>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta[^>]+>/gi, "")
    .trim();

  if (presentation === "exact") {
    return {
      title,
      headHtml: headAssets,
      bodyHtml: bodyWithoutScripts,
      scripts,
    };
  }

  if (presentation === "reference" || presentation === "branded") {
    return {
      title,
      // B7: المحتوى ظاهر من أول لحظة، مش مستني سكرول.
      headHtml: `${scopeReferenceHeadHtml(normalizeReferenceHtml(headAssets))}<style>${referenceRevealOverrideCss}</style>`,
      bodyHtml: decorateReferenceActionButtons(applySweedReferenceTheme(normalizeReferenceHtml(bodyWithoutScripts))),
      scripts,
    };
  }

  return {
    title,
    headHtml: normalizeHtml(headAssets, page),
    bodyHtml: normalizeHtml(bodyWithoutScripts, page),
    scripts,
  };
}

/* T14-5 B5: getLegacyMetadata كان بيقرا <title> من ملف HTML على الديسك.
   الملفات اتشالت، وكل صفحة بقى عندها metadata مكتوبة في ملف الراوت بتاعها. */
