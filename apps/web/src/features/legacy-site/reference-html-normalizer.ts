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

  return output;
}

export function stripReferenceChrome(html: string) {
  return html
    .replace(
      /<nav\b[^>]*class=["'][^"']*\bnav\b[^"']*["'][^>]*>[^]*?<\/nav>\s*/i,
      "",
    )
    .replace(/\s*<footer\b[^>]*>[^]*?<\/footer>\s*(?=(?:<script\b|$))/i, "");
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
 * sweed-demo.coderaai.com. بيتشال مع الزرار اللي شايله.
 * B9: ومعاه أي زرار بـ href="#" مش بيفتح حاجة.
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
    /<a\b[^>]*href=["']https?:\/\/[^"']*coderaai\.com[^"']*["'][^>]*>[\s\S]*?<\/a>/gi,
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
