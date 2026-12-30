import { getSweedReferenceButtonThemeCss } from "./reference-button-theme";

const referenceScope = ".sweed-reference-page";
const sweedReferenceFontStack =
  '"SWEED Helvetica Arabic","SF Arabic",Arial,sans-serif';
const sweedReferenceInlineFontStack =
  "SWEED Helvetica Arabic,SF Arabic,Arial,sans-serif";

const sweedReferenceColorMap = new Map<string, string>([
  ["#241238", "#261b3e"],
  ["#3b2160", "#261b3e"],
  ["#4e2b7e", "#261b3e"],
  ["#180b28", "#261b3e"],
  ["#14091f", "#261b3e"],
  ["#2a1745", "#261b3e"],
  ["#3a1e5e", "#261b3e"],
  ["#2b2437", "#261b3e"],
  ["#d6246e", "#ed2062"],
  ["#ff7bac", "#ed2062"],
  ["#8b87a0", "#6d6e70"],
  ["#faf9fc", "#f8f9fa"],
  ["#efeaf7", "#f7f8fb"],
  ["#eee9f5", "#d9dee8"],
  ["#e4def0", "#d9dee8"],
  ["#d9d2e8", "#d9dee8"],
  ["#c9c4d8", "#6d6e70"],
  ["#f1edf8", "#f7f8fb"],
  ["#160a24", "#261b3e"],
  ["#31184f", "#261b3e"],
  ["#33195a", "#261b3e"],
  ["#1d0e2e", "#261b3e"],
  ["#120818", "#261b3e"],
  ["#0e0614", "#261b3e"],
  ["#2a1240", "#261b3e"],
  ["#160b24", "#261b3e"],
  ["#150922", "#261b3e"],
  ["#2e1648", "#261b3e"],
  ["#1a0c2c", "#261b3e"],
  ["#5a2f8f", "#261b3e"],
  ["#6c43a8", "#261b3e"],
  ["#6b21a8", "#261b3e"],
  ["#8b2e5e", "#ed2062"],
  ["#4ade80", "#ed2062"],
  ["#1e7a46", "#ed2062"],
  ["#fca5a5", "#ed2062"],
  ["#b0472b", "#ed2062"],
  ["#2b6cb0", "#261b3e"],
  ["#0f766e", "#261b3e"],
  ["#f2f9f4", "#f8f9fa"],
  ["#cbe7d4", "#d9dee8"],
  ["#fcf3f6", "#f8f9fa"],
  ["#f3d3e0", "#f7f8fb"],
  ["#e0d6ee", "#d9dee8"],
  ["#f1eef7", "#f7f8fb"],
  ["#e4dbf2", "#d9dee8"],
  ["#f3effa", "#f7f8fb"],
]);

const sweedReferenceThemeCss = `
<style data-sweed-reference-theme="true">
${referenceScope} {
  --purple-900: #261b3e;
  --purple-700: #261b3e;
  --purple-100: #f7f8fb;
  --fuchsia: #ed2062;
  --silver: #6d6e70;
  --ink: #261b3e;
  --white: #ffffff;
  --bg: #f8f9fa;
  --font-display: ${sweedReferenceFontStack};
  --font-body: ${sweedReferenceFontStack};
  font-family: ${sweedReferenceFontStack};
}
${referenceScope} h1,
${referenceScope} h2,
${referenceScope} h3,
${referenceScope} h4,
${referenceScope} h5,
${referenceScope} h6 {
  color: inherit;
}
${referenceScope} button,
${referenceScope} input,
${referenceScope} select,
${referenceScope} textarea {
  font-family: inherit;
}
${getSweedReferenceButtonThemeCss(referenceScope)}
</style>`;

export function applySweedReferenceTheme(input: string) {
  let output = input.replace(/#[0-9a-f]{6}\b/gi, (color) => sweedReferenceColorMap.get(color.toLowerCase()) ?? color);

  output = output
    .replace(/rgba\(59\s*,\s*33\s*,\s*96\s*,/gi, "rgba(38,27,62,")
    .replace(/'IBM Plex Sans Arabic'\s*,\s*sans-serif/gi, sweedReferenceFontStack)
    .replace(/'Cairo'\s*,\s*sans-serif/gi, sweedReferenceFontStack)
    .replace(/font-family\s*:\s*Cairo(?=\s*[;}])/gi, `font-family:${sweedReferenceInlineFontStack}`)
    .replace(
      /font-family\s*:\s*["']?IBM Plex Sans Arabic["']?(?=\s*[;}])/gi,
      `font-family:${sweedReferenceInlineFontStack}`,
    );

  // B1: التباين وأصغر حجم خط، على كل مسارات الاستايل المرجعي.
  output = enforceReferenceTypeFloor(enforceReferenceContrast(output));

  return output;
}

/**
 * T14-5 B7: الصفحات المرجعية كانت بتخبي محتوى الأقسام (وحتى نص الهيرو في
 * صفحة الميديا) بـ opacity:0 لحد ما السكربت يشغّل السكرول. لو السكربت
 * ما اشتغلش، أو الزائر مفتح الصفحة ومستني، القسم بيفضل فاضي.
 * المحتوى بقى ظاهر من أول لحظة، والحركة لو اشتغلت بتبدأ من حالة ظاهرة.
 */
/*
 * T14-5 B1: الأقسام الغامقة في الصفحات المرجعية. الوردي الغامق عليها
 * تباينه 2.8، فجوه الأقسام دي بس الوردي بيبقى فاتح #ff6fa3 (6.15)
 * والنص الخافت رمادي فاتح #b6b1c4 (7.7). القايمة دي كل قسم خلفيته
 * غامقة فعلا في الصفحات التسعة، متجمعة من الصفحات وهي شغالة.
 */
const darkSectionSelectors = [
  ".cta",
  ".o-cta",
  ".film",
  ".numbers",
  ".partners",
  ".dark-band",
  ".dark",
  ".core-word",
  ".id-layer",
  '[data-sweed-tone="dark"]',
];

const darkAccentChildren = ["b", "strong", "em", "i", "td", "th", "h5", ".eyebrow", ".kicker", ".badge", ".tag", ".gn", ".exp", ".proof", ".promise", ".projects"];

const darkMutedChildren = [".note-line", ".muted", "figcaption"];

export const referenceRevealOverrideCss = `
.sweed-reference-page .reveal,
.sweed-reference-page [class*="reveal"],
.sweed-reference-page .fade-in,
.sweed-reference-page .fade-up,
.sweed-reference-page .kicker,
.sweed-reference-page .eyebrow,
.sweed-reference-page .sec-title,
.sweed-reference-page .sec-lead{opacity:1!important;transform:none!important;animation:none!important;visibility:visible!important}

${darkSectionSelectors
  .flatMap((selector) =>
    darkAccentChildren.map((child) => `.sweed-reference-page ${selector} ${child}`),
  )
  .join(",\n")}{color:#ff6fa3}
${darkSectionSelectors
  .flatMap((selector) => darkMutedChildren.map((child) => `.sweed-reference-page ${selector} ${child}`))
  .join(",\n")}{color:#b6b1c4}

/* T14-5 القسم 15 بند 32: أقل مساحة لمس 44 في 44. أزرار التبويبات
   والفلترة في الصفحات المرجعية كانت 40 و41 بكسل. */
.sweed-reference-page button,
.sweed-reference-page [role="button"],
.sweed-reference-page input[type="button"],
.sweed-reference-page input[type="submit"]{min-block-size:44px!important}
.sweed-reference-page input[type="checkbox"],
.sweed-reference-page input[type="radio"]{box-sizing:content-box;padding:12px;margin:-12px}

/* T14-5 B13 والقسم 9: مكان الصورة البديل، نفس شكل media-block. */
.sweed-reference-page .sweed-media-slot{display:block;aspect-ratio:4/3;inline-size:100%;border-radius:var(--shape-media,20px);background:
  radial-gradient(circle at 14% 75%, #ffffff 0 13%, transparent 13%),
  radial-gradient(circle at 14% 75%, #ed2062 0 6%, transparent 6%),
  linear-gradient(135deg, #f15e58 0 28%, #ff8fb0 28% 56%, #5b45a0 56% 100%),
  #ddd3ef}
`;

/**
 * T14-5 B1 و القسم 15 بند 32: تباين النص 4.5 على الأقل.
 *
 * القسم 7 جدول الألوان بيقول بالحرف: بينك الهوية #ed2062 للمساحات والأشكال
 * بس، والنص الأبيض يتحط على #e2185b أو أغمق. بس الـ HTML المرجعي كان
 * مستخدم #ed2062 نص صغير على خلفيات فاتحة (تباين 4.21) وخلفية زرار تحت
 * نص أبيض (4.21 كمان)، والاتنين تحت 4.5.
 *
 * - نص وردي على فاتح بقى #c9164f (4.67 لحد 5.66 على كل درجات الفاتح)
 * - خلفية وردية تحت نص أبيض بقت #e2185b (4.65)، زي ما القسم 7 بيقول
 * - الشكل والمساحة المزخرفة بتفضل #ed2062 زي ما الجدول بيقول
 */
export function enforceReferenceContrast(css: string) {
  return (
    css
      .replace(/(\bcolor\s*:\s*)#ed2062\b/gi, "$1#c9164f")
      .replace(/(-webkit-text-fill-color\s*:\s*)#ed2062\b/gi, "$1#c9164f")
      .replace(/(\bbackground(?:-color)?\s*:\s*)#ed2062\b/gi, "$1#e2185b")
      .replace(/(\bbackground(?:-color)?\s*:[^;}]*?)#ed2062\b/gi, "$1#e2185b")
      /* الوردي اللي بيوصل للنص عن طريق متغير (--fuchsia و --primary-pink
         و --sweed-button-accent) بقى الوردي الغامق: بيعدي 4.5 نص على فاتح،
         وبيعدي 5.66 نص أبيض عليه لو اتحط خلفية. */
      .replace(/(--[\w-]*(?:pink|fuchsia|accent|primary)[\w-]*\s*:\s*)#ed2062\b/gi, "$1#c9164f")
  );
}

/** B1 و القسم 7 جدول الخطوط: أصغر حجم نص في الموقع 13 بكسل. */
export function enforceReferenceTypeFloor(css: string) {
  const floorPx = 13;

  return css.replace(/font-size\s*:\s*[^;}]+/gi, (declaration) =>
    declaration.replace(/(-?\d*\.?\d+)(px|rem|em)/g, (match, rawNumber: string, unit: string) => {
      const asPx = unit === "px" ? Number(rawNumber) : Number(rawNumber) * 16;
      if (asPx <= 0 || asPx >= floorPx) return match;
      return unit === "px" ? `${floorPx}px` : `${floorPx / 16}rem`;
    }),
  );
}

export function stripReferenceChrome(html: string) {
  return (
    html
      .replace(
        /<nav\b[^>]*class=["'][^"']*\bnav\b[^"']*["'][^>]*>[^]*?<\/nav>\s*/i,
        "",
      )
      .replace(/\s*<footer\b[^>]*>[^]*?<\/footer>\s*(?=(?:<script\b|$))/i, "")
      /* T14-5 القسم 15 بند 32: <main> واحد في الصفحة. الـ HTML المحفوظ
         بتاع الميديا والدعاية والمواقع شايل <main> بتاعه، والصفحة بتحطه
         جوه <main> تاني، فبيبقى اتنين. بنحوّله لـ <div>. */
      .replace(/<main\b([^>]*)>/gi, (_match, attributes: string) => `<div${attributes}>`)
      .replace(/<\/main>/gi, "</div>")
  );
}

/**
 * A1: الفورمات القديمة في الصفحات المرجعية مكانتش بتبعت أي حاجة، وبعضها كان
 * بيقول للزائر "طلبك وصل". بنشيلها كلها هنا، والصفحة بتركب الفورم الموحد بدالها.
 * بنسيب مكانها خانات مخفية بنفس الـ id عشان سكربتات الصفحة ما تقعش.
 */
const referenceFormIds = new Set(["leadForm", "briefForm", "discForm"]);

function isReferenceFormTag(attributes: string) {
  const className = /\bclass=["']([^"']*)["']/i.exec(attributes)?.[1] ?? "";
  const id = /\bid=["']([^"']*)["']/i.exec(attributes)?.[1] ?? "";

  if (referenceFormIds.has(id)) return true;

  return className
    .trim()
    .split(/\s+/)
    .some((token) => /^(?:[a-z]-)?form$/.test(token) || token === "stepper");
}

function findMatchingClose(html: string, tag: string, openEnd: number) {
  const pattern = new RegExp(`<(/?)${tag}\\b[^>]*>`, "gi");
  pattern.lastIndex = openEnd;

  let depth = 1;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(html)) !== null) {
    depth += match[1] === "/" ? -1 : 1;
    if (depth === 0) return pattern.lastIndex;
  }

  return -1;
}

function buildFormStub(removed: string) {
  const ids = [...removed.matchAll(/\bid=["']([^"']+)["']/gi)].map((match) => match[1]);
  const fields = ids.map((id) => `<input id="${id}" type="hidden" value="">`).join("");

  return `<div class="sweed-reference-form-removed" data-sweed-lead-form="true" hidden>${fields}</div>`;
}

/**
 * T14-5 B11: لينك في صفحة أعمالنا كان بيودي على السيرفر القديم الواقف
 * سيرفر العرض القديم. approved-copy-exception: الريجيكس اللي بيشيله. بيتشال مع الزرار اللي شايله.
 * B9: ومعاه أي زرار بلينك فاضي مش بيفتح حاجة.
 */
/** T14-5 §7 و B6 و B13: بديل الصور، نفس أشكال media-block.tsx. */
const mediaBlockSvg =
  '<svg class="sweed-media-block" viewBox="0 0 360 200" preserveAspectRatio="xMinYMid slice" aria-hidden="true" ' +
  'style="display:block;inline-size:100%;block-size:100%;border-radius:var(--shape-media,20px);background:var(--block-lilac,#ddd3ef)">' +
  '<path d="M0 0h100a100 100 0 0 1-100 100z" fill="#f15e58"/>' +
  '<path d="M100 0h100v100a100 100 0 0 1-100-100z" fill="#ff8fb0"/>' +
  '<circle cx="50" cy="150" r="50" fill="#fff" opacity=".95"/>' +
  '<circle cx="50" cy="150" r="22" fill="#ed2062"/>' +
  '<path d="M100 200a100 100 0 0 1 100-100v100z" fill="#5b45a0"/>' +
  '<path d="M200 0a100 100 0 0 0 100 100V0z" fill="#fff" opacity=".18"/>' +
  '<path d="M200 100h100a100 100 0 0 1-100 100z" fill="#ffc7bd"/>' +
  "</svg>";

/**
 * T14-5 B6 و B13: صور الستوك اللي كانت بتتحمل من سيرفر برة الموقع بتتشال،
 * ومكانها بلوك لون بأشكال هندسية، نفس اللي في media-block.tsx.
 */
export function replaceReferenceStockImages(html: string) {
  return html.replace(/<img\b[^>]*>/gi, (match) => {
    const src = /src=["']([^"']*)["']/i.exec(match)?.[1] ?? "";
    if (!/^https?:\/\//i.test(src)) return match;

    const className = /class=["']([^"']*)["']/i.exec(match)?.[1] ?? "";
    return `<span class="${className}" data-placeholder="project-media">${mediaBlockSvg}</span>`;
  });
}

export function stripDeadReferenceLinks(html: string) {
  const withoutOldServer = html.replace(
    /<a\b[^>]*href=["']https?:\/\/[^"']*coderaai\.com[^"']*["'][^>]*>[\s\S]*?<\/a>/gi, // approved-copy-exception: الريجيكس ده بيشيل اللينك
    "",
  );

  return withoutOldServer.replace(
    /<a\b([^>]*)href=["']#["']([^>]*)>([\s\S]*?)<\/a>/gi,
    (_match, before: string, after: string, content: string) => {
      const attributes = `${before} ${after}`;
      const ariaLabel = /aria-label=["']([^"']*)["']/i.exec(attributes)?.[1] ?? "";
      const text = content.replace(/<[^>]+>/g, "").trim();

      // لو مالوش كلام ولا وصف، يتشال خالص. لو له، يفضل نص من غير لينك.
      if (!text && !ariaLabel) return "";

      return `<span${before}${after}>${content}</span>`.replace(/\s*href=["']#["']/i, "");
    },
  );
}

export function stripReferenceForms(html: string) {
  let output = html;
  let guard = 0;

  while (guard < 12) {
    guard += 1;

    const opener = /<(form|div)\b([^>]*)>/gi;
    let target: { tag: string; start: number; openEnd: number } | null = null;
    let match: RegExpExecArray | null;

    while ((match = opener.exec(output)) !== null) {
      if (!isReferenceFormTag(match[2] ?? "")) continue;
      target = { tag: match[1], start: match.index, openEnd: opener.lastIndex };
      break;
    }

    if (!target) break;

    const end = findMatchingClose(output, target.tag, target.openEnd);
    if (end < 0) break;

    const removed = output.slice(target.start, end);
    output = `${output.slice(0, target.start)}${buildFormStub(removed)}${output.slice(end)}`;
  }

  return output;
}

/* T14-5 B4: الدالة دي كانت بتحقن في كل زرار في الـ HTML المرجعي طبقة ملء
   بينك وأيقونة سهم. الزرار الجديد من غير ملء ومن غير أيقونة، فاتشالت
   وبقت بتسيب الزرار زي ما هو والثيم بيلونه. */
export function decorateReferenceActionButtons(input: string) {
  return input;
}

export function scopeReferenceHeadHtml(headHtml: string) {
  /* T14-5 B6: مفيش طلب لأي سيرفر برة الموقع. الخطوط من الموقع نفسه،
     و Swiper و Font Awesome اتشالوا، و gsap من حزمة المشروع. */
  const withoutReferenceFonts = headHtml.replace(
    /<link\b[^>]*href=["']https?:\/\/(?:fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com)[^>]*>\s*/gi,
    "",
  );
  const themedHead = applySweedReferenceTheme(withoutReferenceFonts);
  const scopedHead = themedHead.replace(
    /<style\b([^>]*)>([^]*?)<\/style>/gi,
    (_match, attrs: string, css: string) => `<style${attrs}>${scopeReferenceCss(css)}</style>`,
  );

  return `${scopedHead}\n${sweedReferenceThemeCss}`;
}

export function guardReferenceScript(content: string) {
  /* T14-5 B6 و B13: سكربتات الصفحات كانت شايلة روابط صور ستوك جوه بياناتها
     وبتركبها وقت التشغيل. الروابط بتتفضى، فالعنصر بيفضل فاضي والبلوك
     بيبان مكانه. */
  const withoutStockImages = content.replace(/https:\/\/images\.unsplash\.com\/[^'"`\s)]*/g, "");

  // A1: رسالة "طلبك وصل" الوهمية كانت بتظهر من غير ما يتبعت أي حاجة.
  const withoutFakeSuccess = withoutStockImages.replace(
    /alert\(\s*(['"`])[^'"`]*\u0637\u0644\u0628[^'"`]*\1\s*\)/g,
    "void 0",
  );

  const guarded = withoutFakeSuccess.replace(
    /document\.getElementById\((['"])nav\1\)\.classList/g,
    "document.getElementById($1nav$1)?.classList",
  );

  const domReadyWrapper = /^\s*document\.addEventListener\(\s*(['"])DOMContentLoaded\1\s*,\s*function\s*\(\)\s*\{([\s\S]*)\}\s*\)\s*;?\s*$/i.exec(
    guarded,
  );

  return domReadyWrapper?.[2] ?? guarded;
}

export function wrapReferenceInlineScript(content: string) {
  return `(() => {\n${content}\n})();`;
}

function scopeReferenceCss(css: string): string {
  let output = "";
  let cursor = 0;

  while (cursor < css.length) {
    const openingBrace = findNextBrace(css, cursor);
    if (openingBrace < 0) {
      output += css.slice(cursor);
      break;
    }

    const closingBrace = findMatchingBrace(css, openingBrace);
    if (closingBrace < 0) {
      output += css.slice(cursor);
      break;
    }

    const rawPrelude = css.slice(cursor, openingBrace);
    const { prefix, prelude } = splitPreludePrefix(rawPrelude);
    const block = css.slice(openingBrace + 1, closingBrace);
    const trimmedPrelude = prelude.trim();

    if (isNestedAtRule(trimmedPrelude)) {
      output += `${prefix}${prelude}{${scopeReferenceCss(block)}}`;
    } else if (trimmedPrelude.startsWith("@")) {
      output += `${rawPrelude}{${block}}`;
    } else {
      output += `${prefix}${scopeSelectorList(trimmedPrelude)}{${block}}`;
    }

    cursor = closingBrace + 1;
  }

  return output;
}

function isNestedAtRule(prelude: string) {
  return /^@(media|supports|layer|container)\b/i.test(prelude);
}

function splitPreludePrefix(rawPrelude: string) {
  const match = /^(\s*(?:\/\*[^]*?\*\/\s*)*)([^]*)$/.exec(rawPrelude);
  return {
    prefix: match?.[1] ?? "",
    prelude: match?.[2] ?? rawPrelude,
  };
}

function scopeSelectorList(selectorList: string) {
  return splitSelectors(selectorList).map(scopeSelector).join(",");
}

function scopeSelector(selector: string) {
  const trimmed = selector.trim();

  if (!trimmed || trimmed.startsWith(referenceScope)) return trimmed;
  if (trimmed === ":root" || trimmed === "html" || trimmed === "body") return referenceScope;
  if (trimmed === "*") return `${referenceScope},${referenceScope} *`;
  if (/^body(?=[.#:[\s>+~]|$)/.test(trimmed)) return trimmed.replace(/^body/, referenceScope);
  if (/^html\s+body(?=[.#:[\s>+~]|$)/.test(trimmed)) {
    return trimmed.replace(/^html\s+body/, referenceScope);
  }

  return `${referenceScope} ${trimmed}`;
}

function splitSelectors(selectorList: string) {
  const selectors: string[] = [];
  let start = 0;
  let roundDepth = 0;
  let squareDepth = 0;
  let quote = "";

  for (let index = 0; index < selectorList.length; index += 1) {
    const char = selectorList[index];
    const previous = selectorList[index - 1];

    if (quote) {
      if (char === quote && previous !== "\\") quote = "";
      continue;
    }

    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }

    if (char === "(") roundDepth += 1;
    if (char === ")") roundDepth = Math.max(0, roundDepth - 1);
    if (char === "[") squareDepth += 1;
    if (char === "]") squareDepth = Math.max(0, squareDepth - 1);

    if (char === "," && roundDepth === 0 && squareDepth === 0) {
      selectors.push(selectorList.slice(start, index));
      start = index + 1;
    }
  }

  selectors.push(selectorList.slice(start));
  return selectors;
}

function findNextBrace(css: string, start: number) {
  return scanForBrace(css, start, 1);
}

function findMatchingBrace(css: string, openingBrace: number) {
  return scanForBrace(css, openingBrace + 1, -1);
}

function scanForBrace(css: string, start: number, mode: 1 | -1) {
  let depth = mode === -1 ? 1 : 0;
  let quote = "";
  let inComment = false;

  for (let index = start; index < css.length; index += 1) {
    const char = css[index];
    const next = css[index + 1];
    const previous = css[index - 1];

    if (inComment) {
      if (char === "*" && next === "/") {
        inComment = false;
        index += 1;
      }
      continue;
    }

    if (!quote && char === "/" && next === "*") {
      inComment = true;
      index += 1;
      continue;
    }

    if (quote) {
      if (char === quote && previous !== "\\") quote = "";
      continue;
    }

    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }

    if (mode === 1 && char === "{") return index;
    if (mode === -1 && char === "{") depth += 1;
    if (mode === -1 && char === "}") {
      depth -= 1;
      if (depth === 0) return index;
    }
  }

  return -1;
}
