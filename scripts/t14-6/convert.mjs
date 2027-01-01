/*
 * محول الصفحات المعتمدة لمكونات React. اتشغل مرة واحدة لكل صفحة، وبعدها
 * الملفات اللي طلعت هي الأصل وبتتعدل بالإيد.
 *
 *   bun scripts/t14-6/convert.mjs home /approved/home.html ...
 *
 * بيطلع لكل صفحة: مكون لكل سكشن، وملف محتوى واحد في apps/web/content/pages.
 * الكلام والصور واللينكات بتروح للمحتوى، واختلافات الشكل بين الكروت بتفضل
 * جنب المكون في مصفوفة look.
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { parse } from "parse5";

const REF = "references/approved-t14-6";
const WEB = "apps/web";
const ICONS =
  "binoculars chat target shield rings beam key cheetah board team report calendar clock book gear growth megaphone rocket eye pie briefcase consultant billboard plan factory flower coffee summit checklist idea hourglass compassRose pin camera star vision mic coins map van road pigeon compass watch knight".split(
    " ",
  );
const VOID = new Set(
  "area base br col embed hr img input link meta source track wbr".split(" "),
);
const AR = /[\u0600-\u06ff]/;
const WORD = /[\p{L}\p{N}]/u;
const ROUTES = {
  "/#home": "/",
  "/#about": "/about",
  "/#services": "/services",
  "/#portfolio": "/portfolio",
  "/#offers": "/offers",
  "/#blog": "/articles",
  "/#contact": "/contact",
  "#blog": "/articles",
};
const TAGNAME = {
  h1: "title",
  h2: "title",
  h3: "title",
  h4: "title",
  p: "text",
  b: "strong",
  strong: "strong",
  small: "small",
  em: "em",
  i: "mark",
  a: "link",
  button: "button",
  li: "item",
  span: "label",
  td: "cell",
  th: "head",
  label: "label",
  dt: "term",
  dd: "detail",
  option: "option",
  figcaption: "caption",
  text: "text",
  summary: "summary",
  legend: "legend",
  q: "quote",
  u: "under",
  s: "strike",
  bdi: "value",
  time: "time",
  div: "text",
  tspan: "text",
};
const LISTNAME = {
  p: "paragraphs",
  li: "items",
  a: "links",
  button: "buttons",
  span: "parts",
  option: "options",
  tr: "rows",
  td: "cells",
  th: "heads",
  article: "cards",
  section: "blocks",
  div: "blocks",
  i: "marks",
  b: "strongs",
  label: "fields",
  dt: "terms",
  dd: "details",
  h3: "titles",
  figure: "figures",
  g: "groups",
  text: "texts",
  details: "entries",
};

/* ---------- قراية الصفحة ---------- */
const iconKeys = new Map();
const serial = (n) =>
  n.nodeName === "#text"
    ? n.value
    : `<${n.nodeName}${n.attrs.map((a) => ` ${a.name}=${a.value}`).join("")}>${n.childNodes.map(serial).join("")}`;
export const loadPage = (name) => {
  const doc = parse(readFileSync(`${REF}/pages/${name}.html`, "utf8"));
  /* الصور المصغرة اللي السكريبت كان بيملاها من صور الفيديوهات */
  const bar = find(doc, (n) => attr(n, "class")?.startsWith("reelbar"));
  if (bar) {
    const cine = find(doc, (n) =>
      /(^| )cine( |$)/.test(attr(n, "class") ?? ""),
    );
    const big = all(cine, (n) => n.nodeName === "figure").map((f) =>
      attr(
        find(f, (n) => n.nodeName === "img"),
        "src",
      ),
    );
    all(bar, (n) => n.nodeName === "img").forEach(
      (n, i) => attr(n, "src") || n.attrs.push({ name: "src", value: big[i] }),
    );
  }
  return doc;
};
export const find = (n, fn) => {
  if (n.attrs && fn(n)) return n;
  for (const k of n.childNodes ?? []) {
    const r = find(k, fn);
    if (r) return r;
  }
  return null;
};
export const attr = (n, k) => n.attrs?.find((a) => a.name === k)?.value;
const all = (n, fn, out = []) => {
  if (n.attrs && fn(n)) out.push(n);
  for (const k of n.childNodes ?? []) all(k, fn, out);
  return out;
};
const isSvg = (n) => n.nodeName === "svg";
const hasArabic = (n) =>
  n.nodeName === "#text"
    ? AR.test(n.value)
    : (n.childNodes ?? []).some(hasArabic);

/* نفس ترتيب ورقة الأيقونات: الملفات أبجدي، وأول ظهور بياخد الرقم */
const pages = JSON.parse(readFileSync(`${REF}/data/pages.json`, "utf8"));
const files = pages
  .map((p) => p.html.replace("pages/", "").replace(".html", ""))
  .sort((a, b) => (`${a}.html` < `${b}.html` ? -1 : 1));
const icons = [];
for (const f of files)
  for (const s of all(
    loadPage(f),
    (n) => isSvg(n) && /(^| )bic( |$)/.test(attr(n, "class") ?? ""),
  )) {
    const inner = s.childNodes.map(serial).join("");
    const key = `${attr(s, "viewBox")}|${inner}`;
    if (!iconKeys.has(key)) {
      iconKeys.set(key, ICONS[icons.length] ?? `icon${icons.length}`);
      icons.push({
        name: iconKeys.get(key),
        viewBox: attr(s, "viewBox"),
        kids: s.childNodes,
      });
    }
  }

/* ---------- سمات React ---------- */
const SPECIAL = {
  class: "className",
  for: "htmlFor",
  tabindex: "tabIndex",
  readonly: "readOnly",
  maxlength: "maxLength",
  minlength: "minLength",
  autocomplete: "autoComplete",
  enterkeyhint: "enterKeyHint",
  inputmode: "inputMode",
  colspan: "colSpan",
  rowspan: "rowSpan",
  novalidate: "noValidate",
  srcset: "srcSet",
  crossorigin: "crossOrigin",
  datetime: "dateTime",
  "xlink:href": "href",
  contenteditable: "contentEditable",
  spellcheck: "spellCheck",
  allowfullscreen: "allowFullScreen",
  referrerpolicy: "referrerPolicy",
};
const BOOL = new Set(
  "hidden disabled required checked selected open multiple autofocus novalidate readonly inert allowfullscreen".split(
    " ",
  ),
);
const camel = (s) => s.replace(/[-:](\w)/g, (_, c) => c.toUpperCase());
const propName = (k) => SPECIAL[k] ?? (/^(data|aria)-/.test(k) ? k : camel(k));
const styleObj = (s) =>
  Object.fromEntries(
    s
      .split(";")
      .map((d) => d.trim())
      .filter(Boolean)
      .map((d) => {
        const i = d.indexOf(":");
        const k = d.slice(0, i).trim();
        return [k.startsWith("--") ? k : camel(k), d.slice(i + 1).trim()];
      }),
  );
const js = (v) => JSON.stringify(v);
const NUM = new Set(
  "tabIndex maxLength minLength rows cols colSpan rowSpan size".split(" "),
);
const propStr = (k, v) => {
  const p = propName(k);
  if (NUM.has(p)) return ` ${p}={${Number(v)}}`;
  if (k === "style")
    return ` style={${js(styleObj(v))}${v.includes("--") ? " as CSSProperties" : ""}}`;
  if (BOOL.has(k)) return ` ${p === "checked" ? "defaultChecked" : p}`;
  return /["\\\n{]/.test(v) ? ` ${p}={${js(v)}}` : ` ${p}="${v}"`;
};

/* ---------- الرسومات المشتركة ---------- */
const ART_FILE = "scripts/t14-6/art-registry.json";
const art = existsSync(ART_FILE)
  ? JSON.parse(readFileSync(ART_FILE, "utf8"))
  : {};
const rawJsx = (n, ids) => {
  if (n.nodeName === "#text") return n.value.trim() ? `{${js(n.value)}}` : "";
  const sub = (v) => {
    let hit = false;
    const r = v.replace(/url\(#([^)]+)\)/g, (m, i) =>
      ids.has(i) ? ((hit = true), `url(#\${uid}${ids.get(i)})`) : m,
    );
    return hit ? `{\`${r}\`}` : null;
  };
  const at = n.attrs
    .map((a) => {
      const k = a.prefix ? `${a.prefix}:${a.name}` : a.name;
      if (k === "id" && ids.has(a.value))
        return ` id={\`\${uid}${ids.get(a.value)}\`}`;
      if (/href$/.test(k) && a.value[0] === "#" && ids.has(a.value.slice(1)))
        return ` href={\`#\${uid}${ids.get(a.value.slice(1))}\`}`;
      const s = sub(a.value);
      return s ? ` ${propName(k)}=${s}` : propStr(k, a.value);
    })
    .join("");
  const kids = n.childNodes.map((k) => rawJsx(k, ids)).join("");
  return kids
    ? `<${n.nodeName}${at}>${kids}</${n.nodeName}>`
    : `<${n.nodeName}${at} />`;
};
const artFor = (n, unit = "site") => {
  const ids = new Map(
    all(n, (x) => x !== n && attr(x, "id") !== undefined).map((x, i) => [
      attr(x, "id"),
      String.fromCharCode(97 + i),
    ]),
  );
  const body = n.childNodes.map((k) => rawJsx(k, ids)).join("");
  const keep = Object.fromEntries(
    n.attrs
      .filter(
        (a) => !["class", "style", "width", "height", "id"].includes(a.name),
      )
      .map((a) => [a.name, a.value]),
  );
  const key = js(keep) + body;
  let name = Object.keys(art).find((k) => art[k].key === key);
  if (!name) {
    const base =
      (attr(n, "class") ?? "")
        .split(" ")
        .filter(Boolean)[0]
        ?.split("__")
        .pop() ??
      (body.includes("M17 17L7 7") || body.includes("7 7h10v10")
        ? "action-arrow"
        : "glyph");
    const known = {
      '<path /><path className="go"': "ServicesRoute",
      '<path d="M6 6l12 12M18 6L6 18"': "CloseIcon",
      '<path d="M19 12H5M11 6l-6 6 6 6"': "SendIcon",
      '<path d="m18 15-6-6-6 6"': "UpIcon",
      '<path d="M15 6l-6 6 6 6"': "ChevronIcon",
      '<path d="M8 5.2v13.6': "PlayIcon",
      '<path d="M5 12h14M13 6l6 6-6 6"': "BackArrow",
      '<path d="M6 9l6 6 6-6"': "DownIcon",
      '<path d="M8 5v14l11-7z"': "PlaySolid",
      '<circle cx="11" cy="11" r="6.500"': "SearchIcon",
      '<path d="M5 12.500l4.500 4.500L19 7.500"': "CheckIcon",
      '<path d="M12 20S4 15 4 9.200': "HeartIcon",
      '<path d="M20 11.500a7.500': "BubbleIcon",
      '<path d="M20 4 10.500 13.500': "PlaneIcon",
      '<path d="M12 19V5M6 11l6-6 6 6"': "ArrowUp",
      '<path d="M12 5v14M6 13l6 6 6-6"': "ArrowDown",
      '<path d="M9 6l-6 6 6 6M15 6l6 6-6 6"': "SwipeIcon",
      '<path fill="currentColor" d="M0-50c6 32 18 44': "AskStar",
      '<path d="M0-50c6 32 18 44': "RouteStar",
    };
    const given = Object.keys(known).find((k) => body.startsWith(k));
    const b = given
      ? known[given] === "SendIcon" && keep["stroke-width"] === "2.4"
        ? "ForwardArrow"
        : known[given]
      : camel(
          base === "glyph"
            ? `${unit}-art`
            : base === "sk-stars"
              ? `${unit}-stars`
              : base,
        )
          .replace(/[^\w]/g, "")
          .replace(/^\w/, (c) => c.toUpperCase());
    name = b;
    let i = 2;
    while (art[name]) name = b + i++;
    art[name] = { key, keep, body, ids: ids.size > 0 };
  }
  return { name, uid: ids.size ? [...ids.keys()][0] : null };
};

/* رسمة بتظهر في صفحة واحدة مكانها جنب الصفحة، والمشترك في art.tsx */
const artUnits = new Map();
const isIcon = (n) =>
  iconKeys.has(`${attr(n, "viewBox")}|${n.childNodes.map(serial).join("")}`);
const countArt = () => {
  for (const f of files)
    for (const n of all(
      find(loadPage(f), (x) => x.nodeName === "body"),
      (x) => isSvg(x) && !hasArabic(x) && !isIcon(x),
    )) {
      const { name } = artFor(n, f.replace(/^(service|article)-/, ""));
      if (!artUnits.has(name)) artUnits.set(name, new Set());
      artUnits.get(name).add(f);
    }
};
const artHome = (name) => {
  if (!artUnits.size) countArt();
  const users = [...(artUnits.get(name) ?? [])];
  if (users.length === 1) return users[0] === "home" ? null : users[0];
  /* المشترك بين صفحات الخدمات بس، أو المقالات بس */
  return (
    ["service", "article"].find((kind) =>
      users.every((user) => user.startsWith(`${kind}-`)),
    ) ?? null
  );
};

/* ---------- شجرة مبسطة ---------- */
const simplify = (n) => {
  if (n.nodeName === "#text") return { t: "tx", v: n.value };
  if (n.nodeName === "#comment") return null;
  const attrs = {};
  for (const a of n.attrs)
    attrs[a.prefix ? `${a.prefix}:${a.name}` : a.name] = a.value;
  if (
    isSvg(n) &&
    iconKeys.has(`${attrs.viewBox}|${n.childNodes.map(serial).join("")}`)
  ) {
    const name = iconKeys.get(
      `${attrs.viewBox}|${n.childNodes.map(serial).join("")}`,
    );
    const { viewBox: _v, "aria-hidden": _a, ...rest } = attrs;
    return { t: "icon", name, attrs: rest };
  }
  if (isSvg(n) && !hasArabic(n)) {
    const a = artFor(n);
    return {
      t: "art",
      name: a.name,
      uid: a.uid,
      attrs: Object.fromEntries(
        Object.entries(attrs).filter(([k]) =>
          ["class", "style", "width", "height", "id"].includes(k),
        ),
      ),
    };
  }
  return { t: "el", tag: n.nodeName, attrs, kids: tidy(n) };
};
/* المسافة بين سطرين في الملف بتفضل بس لو بين كلمتين أو عنصرين جنب بعض */
const INLINE = new Set(
  "a span b strong i em small button u s q bdi time label input select svg img br".split(
    " ",
  ),
);
const inline = (n) => n && (n.nodeName === "#text" || INLINE.has(n.nodeName));
const tidy = (n) => {
  const kids = n.childNodes.filter((k) => k.nodeName !== "#comment");
  return kids
    .filter(
      (k, i) =>
        k.nodeName !== "#text" ||
        k.value.trim() ||
        (inline(kids[i - 1]) && inline(kids[i + 1])),
    )
    .map(simplify);
};
const key = (n) =>
  n.t === "tx"
    ? n.v.trim()
      ? "#tx"
      : "#ws"
    : n.t === "icon"
      ? "#icon"
      : n.t === "art"
        ? `#art:${n.name}`
        : `${n.tag}.${(n.attrs.class ?? "").trim().split(/\s+/)[0]}`;
const bag = (n, p = "", o = []) => {
  if (n.t === "el") {
    o.push(p + key(n));
    n.kids.forEach((k) => bag(k, `${p}/`, o));
  } else if (key(n) !== "#ws") o.push(p + key(n));
  return o;
};
const sim = (a, b) => {
  const A = bag(a),
    B = bag(b);
  const C = [...B];
  let n = 0;
  for (const x of A) {
    const i = C.indexOf(x);
    if (i > -1) {
      n++;
      C.splice(i, 1);
    }
  }
  return (2 * n) / (A.length + B.length);
};
const LISTY = (n) => n.t === "el" && !["br", "hr"].includes(n.tag);

/* جوه الرسومات: بيتجمعوا بس لو الفرق بينهم قيمة واحدة، زي زاوية اللفة */
const SHAPES = new Set(
  "g rect path circle ellipse line polyline polygon text tspan use stop".split(
    " ",
  ),
);
const twin = (a, b, max = 1) => {
  if (a.t !== "el" || a.tag !== b.tag || a.kids.length !== b.kids.length)
    return a.t === "tx" && b.t === "tx" && a.v === b.v;
  const names = new Set([...Object.keys(a.attrs), ...Object.keys(b.attrs)]);
  const changed = [...names].filter((k) => a.attrs[k] !== b.attrs[k]).length;
  return changed <= max && a.kids.every((k, i) => twin(k, b.kids[i], 0));
};
const alike = (a, b) => (SHAPES.has(a.tag) ? twin(a, b) : sim(a, b) >= 0.6);

/* صف متتالي متشابه بيبقى قايمة واحدة */
const runs = (kids) => {
  const out = [];
  for (let i = 0; i < kids.length; i++) {
    const n = kids[i];
    const last = out[out.length - 1];
    if (key(n) === "#ws") {
      const nx = kids[i + 1];
      if (
        last &&
        last.list !== false &&
        nx &&
        LISTY(nx) &&
        last.key === key(nx) &&
        alike(last.nodes[0], nx)
      ) {
        last.ws = true;
        continue;
      }
      out.push({ key: "#ws", nodes: [n], list: false });
      continue;
    }
    if (
      last &&
      LISTY(n) &&
      last.list !== false &&
      last.key === key(n) &&
      alike(last.nodes[0], n)
    )
      last.nodes.push(n);
    else
      out.push({ key: key(n), nodes: [n], list: LISTY(n) ? undefined : false });
  }
  return out;
};
/* نفس العدد ونفس الوسوم، والكلاس بس اللي مختلف: دول نفس العنصر */
const sameShape = (seqs) =>
  seqs.every(
    (q) =>
      q.length === seqs[0].length &&
      q.every((r, i) => {
        const a = r.nodes[0],
          b = seqs[0][i].nodes[0];
        return (
          a.t === b.t &&
          a.tag === b.tag &&
          (r.key === seqs[0][i].key ||
            (r.nodes.length === 1 && seqs[0][i].nodes.length === 1))
        );
      }),
  );
const align = (seqs) => {
  if (seqs.length > 1 && sameShape(seqs))
    return seqs[0].map((r, i) => ({ key: r.key, per: seqs.map((q) => q[i]) }));
  let base = seqs[0].map((r) => ({ key: r.key, per: [r] }));
  for (let s = 1; s < seqs.length; s++) {
    const B = seqs[s],
      m = base.length,
      n = B.length,
      L = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--)
      for (let j = n - 1; j >= 0; j--)
        L[i][j] =
          base[i].key === B[j].key
            ? L[i + 1][j + 1] + 1
            : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = [];
    let i = 0,
      j = 0;
    while (i < m || j < n) {
      if (i < m && j < n && base[i].key === B[j].key) {
        base[i].per[s] = B[j];
        out.push(base[i]);
        i++;
        j++;
      } else if (j >= n || (i < m && L[i + 1][j] >= L[i][j + 1])) {
        base[i].per[s] = null;
        out.push(base[i]);
        i++;
      } else {
        const per = Array(s).fill(null);
        per[s] = B[j];
        out.push({ key: B[j].key, per });
        j++;
      }
    }
    base = out;
  }
  return base;
};
const mergeKids = (lists) => {
  const present = lists.map((l) => l ?? []);
  return align(present.map(runs)).map(({ per }) => {
    const first = per.find(Boolean);
    const cnt = per.map((r) => r?.nodes.length ?? 0);
    if (Math.max(...cnt) > 1) {
      const flat = per.flatMap((r) => r?.nodes ?? []);
      return {
        t: "list",
        counts: cnt,
        ws: per.some((r) => r?.ws),
        item: mergeOne(flat),
      };
    }
    return {
      ...mergeOne(per.map((r) => r?.nodes[0] ?? null)),
      opt: cnt.some((c, i) => !c && lists[i]),
      first,
    };
  });
};
const mergeOne = (nodes) => {
  const f = nodes.find(Boolean);
  if (f.t === "tx")
    return { t: "tx", vals: nodes.map((n) => n?.v), on: nodes.map(Boolean) };
  const names = [...new Set(nodes.flatMap((n) => Object.keys(n?.attrs ?? {})))];
  const attrs = Object.fromEntries(
    names.map((k) => [k, nodes.map((n) => n?.attrs?.[k])]),
  );
  const base = { t: f.t, attrs, on: nodes.map(Boolean), n: nodes.length };
  if (f.t === "icon") return { ...base, names: nodes.map((n) => n?.name) };
  if (f.t === "art")
    return {
      ...base,
      name: f.name,
      arts: nodes.map((n) => n?.name),
      uids: nodes.map((n) => n?.uid),
    };
  return {
    ...base,
    tag: f.tag,
    kids: mergeKids(nodes.map((n) => n?.kids ?? null)),
  };
};

/* ---------- الكتابة ---------- */
let PAGE = "";
export const setPage = (p) => {
  PAGE = p;
};
const company = {
  "https://wa.me/201068274662": "company.whatsappUrl",
  "tel:+201068274662": "company.phoneUrl",
  "mailto:info@sweed.com": "company.emailUrl",
  "+20 106 827 4662": "company.phoneDisplay",
  "info@sweed.com": "company.email",
  "مدينة السادات، المنطقة التالتة قدام مول بيراميدز": "company.address",
  "من السبت للخميس، 10 الصبح لـ 7 بالليل": "company.hours",
};
class Ref {
  constructor(e) {
    this.e = e;
  }
}
const val = (v) => (company[v] ? new Ref(company[v]) : v);
const goodKey = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : js(k));
export const toTs = (v, ind = "") => {
  if (v instanceof Ref) return v.e;
  if (Array.isArray(v)) {
    if (!v.length) return "[]";
    const one = `[${v.map((x) => toTs(x)).join(", ")}]`;
    return v.every((x) => typeof x !== "object") && one.length < 110
      ? one
      : `[\n${v.map((x) => `${ind}  ${toTs(x, `${ind}  `)},\n`).join("")}${ind}]`;
  }
  if (v && typeof v === "object") {
    const one = `{ ${Object.entries(v)
      .filter(([, x]) => x !== undefined)
      .map(([k, x]) => `${goodKey(k)}: ${toTs(x)}`)
      .join(", ")} }`;
    if (!one.includes("\n") && one.length < 78) return one;
    return `{\n${Object.entries(v)
      .filter(([, x]) => x !== undefined)
      .map(([k, x]) => `${ind}  ${goodKey(k)}: ${toTs(x, `${ind}  `)},\n`)
      .join("")}${ind}}`;
  }
  return js(v);
};
const suffix = (cls) => {
  const c = (cls ?? "").split(/\s+/).find((x) => x.includes("__"));
  return c && camel(c.split("__").pop());
};
const nice = (tpl) => {
  const c = tpl.attrs?.class?.find(Boolean);
  if (/(^| )hl( |$)/.test(c ?? "")) return "highlight";
  const s = suffix(c);
  return s && !/^(reveal|label|actionButton)$/.test(s)
    ? s
    : (TAGNAME[tpl.tag] ?? tpl.tag);
};
const plural = (s) =>
  /s$/.test(s) ? s : /y$/.test(s) ? s.replace(/y$/, "ies") : `${s}s`;

class Scope {
  constructor({ c, look, n, parent, idx, counts }) {
    Object.assign(this, { c, look, n, parent, idx, counts });
    this.cd = Array.from({ length: n }, () => ({}));
    this.ld = Array.from({ length: n }, () => ({}));
    this.used = new Set();
    this.lused = new Set();
    this.cHit = false;
    this.lHit = false;
    this.iHit = false;
  }
  uniq(set, name) {
    let k = name,
      i = 2;
    while (set.has(k)) k = name + i++;
    set.add(k);
    return k;
  }
  put(name, vals) {
    // محتوى
    const real = vals.filter((v) => v !== undefined);
    if (
      this.parent &&
      this.n > 1 &&
      real.length === this.n &&
      real.every((v) => js(v) === js(real[0]))
    )
      return this.parent.put(name, this.parent.spread([...vals], this.counts));
    const k = this.uniq(this.used, name);
    this.cHit = true;
    vals.forEach((v, i) => {
      if (v !== undefined) this.cd[i][k] = v;
    });
    return `${this.c}.${k}`;
  }
  spread(vals) {
    return Array.from({ length: this.n }, () => vals[0]);
  }
  putLook(name, vals) {
    const k = this.uniq(this.lused, name);
    this.lHit = true;
    vals.forEach((v, i) => {
      if (v !== undefined) this.ld[i][k] = v;
    });
    return `${this.look}.${k}`;
  }
  /* ترقيم وتأخير محسوبين من رقم الكارت */
  series(vals) {
    if (!this.parent || this.n < 2 || vals.some((v) => v === undefined))
      return null;
    const pos = this.counts.flatMap((c) =>
      Array.from({ length: c }, (_, i) => i),
    );
    if (Math.max(...this.counts) < 2) return null;
    const m = vals.map((v) => String(v).match(/^(\D*)(\d+)(\D*)$/));
    if (m.some((x) => !x || x[1] !== m[0][1] || x[3] !== m[0][3])) return null;
    const a = m.map((x) => +x[2]),
      i1 = pos.indexOf(1),
      i0 = pos.indexOf(0),
      step = a[i1] - a[i0],
      b = a[i0];
    if (!step || a.some((x, i) => x !== b + step * pos[i])) return null;
    const pad =
      m.every((x) => x[2].length === 2) && m.some((x) => x[2][0] === "0");
    const e =
      step === 1
        ? b
          ? `${this.idx} + ${b}`
          : this.idx
        : `${this.idx} * ${step}${b ? ` + ${b}` : ""}`;
    this.iHit = true;
    const core = pad ? `pad2(${e})` : e;
    return { pre: m[0][1], core, post: m[0][3], pad };
  }
}
const tplStr = (s) =>
  s.pre || s.post ? `\`${s.pre}\${${s.core}}${s.post}\`` : s.core;

class Emit {
  constructor() {
    this.im = new Set();
    this.looks = [];
    this.depth = 0;
  }
  text(t, sc, owner) {
    const vals = t.vals,
      real = vals.filter((v) => v !== undefined);
    if (real.every((v) => !v.trim())) return sc.noWs ? "" : `{" "}`;
    const lead = real.every((v) => /^\s/.test(v)) ? " " : "",
      tail = real.every((v) => /\s$/.test(v)) ? " " : "";
    const clean = vals.map((v) =>
      v === undefined
        ? undefined
        : lead || tail
          ? v.trim().replace(/\s+/g, " ")
          : v.replace(/\s+/g, " "),
    );
    const same = clean.every((v) => v === clean[0]);
    if (same && !WORD.test(clean[0])) return `{${js(lead + clean[0] + tail)}}`;
    const s = sc.series(clean);
    if (s) {
      if (s.pad) this.im.add("pad2");
      return `{${lead || tail ? `\`${lead}${s.pre}\${${s.core}}${s.post}${tail}\`` : tplStr(s)}}`;
    }
    const e = sc.put(
      nice(owner),
      clean.map((v) => (v === undefined ? undefined : val(v))),
    );
    return lead || tail ? `{\`${lead}\${${e}}${tail}\`}` : `{${e}}`;
  }
  attrs(t, sc, skip = []) {
    let out = "";
    for (const [k, vals] of Object.entries(t.attrs)) {
      if (skip.includes(k) || k === "data-nimg") continue;
      const on = t.on ?? vals.map(() => true),
        live = vals.filter((_, i) => on[i]),
        same = live.every((v) => v === live[0]);
      let p = propName(k);
      if (k === "checked") p = "defaultChecked";
      if (
        k === "value" &&
        ["input", "textarea"].includes(t.tag) &&
        !/^(checkbox|radio|hidden|submit)$/.test(t.attrs.type?.[0] ?? "")
      )
        p = "defaultValue";
      if (k === "selected") continue;
      const isHref = k === "href" && t.tag === "a";
      if (isHref) {
        const mapped = live.map((v) => ROUTES[v] ?? v);
        if (mapped.every((v) => v === mapped[0]) && /^(\/|#)/.test(mapped[0])) {
          out += ` href="${mapped[0]}"`;
          continue;
        }
        out += ` href={${sc.put(
          "href",
          vals.map((v) => (v === undefined ? undefined : val(ROUTES[v] ?? v))),
        )}}`;
        continue;
      }
      if (
        live.some((v) => v !== undefined && AR.test(v)) &&
        k !== "class" &&
        k !== "style"
      ) {
        const nm =
          {
            "aria-label": "ariaLabel",
            alt: "alt",
            title: "tip",
            placeholder: "placeholder",
          }[k] ?? camel(k);
        out += ` ${p}={${sc.put(
          nm,
          vals.map((v) => (v === undefined ? undefined : v)),
        )}}`;
        continue;
      }
      if (same) {
        if (live[0] !== undefined) {
          if (k === "style" && live[0].includes("--")) this.im.add("css");
          out += propStr(k, live[0]).replace(/^ [\w-]+/, () => ` ${p}`);
        }
        continue;
      }
      if (BOOL.has(k)) {
        const pos =
          sc.counts?.flatMap((c) => Array.from({ length: c }, (_, i) => i)) ??
          [];
        const firstOnly =
          pos.length === vals.length &&
          vals.every((v, i) => (v === undefined) === (pos[i] === 0));
        if (firstOnly) {
          sc.iHit = true;
          out += ` ${p}={${sc.idx} > 0}`;
        } else
          out += ` ${p}={${sc.putLook(
            p,
            vals.map((v) => v !== undefined),
          )}}`;
        continue;
      }
      if (k === "style") {
        const o = vals.map((v) => (v === undefined ? undefined : styleObj(v))),
          ks = [...new Set(o.flatMap((x) => Object.keys(x ?? {})))];
        const flat = ks.map((sk) => {
          const vs = o.map((x) => x?.[sk]);
          if (vs.every((v) => v === vs[0])) return `${js(sk)}: ${js(vs[0])}`;
          const s = sc.series(vs);
          if (s) {
            if (s.pad) this.im.add("pad2");
            return `${js(sk)}: \`${s.pre}\${${s.core}}${s.post}\``;
          }
          return `${js(sk)}: ${sc.putLook(camel(sk.replace(/^--/, "")), vs)}`;
        });
        const cast = ks.some((x) => x.startsWith("--"));
        if (cast) this.im.add("css");
        out += ` style={{ ${flat.join(", ")} }${cast ? " as CSSProperties" : ""}}`;
        continue;
      }
      const s = sc.series(vals);
      if (s) {
        if (s.pad) this.im.add("pad2");
        out += ` ${p}={${p === "tabIndex" || s.pre || s.post ? tplStr(s) : tplStr(s)}}`;
        continue;
      }
      const pos =
        sc.counts?.flatMap((c) => Array.from({ length: c }, (_, i) => i)) ?? [];
      const rest = vals.filter((_, i) => pos[i] !== 0),
        zero = vals.filter((_, i) => pos[i] === 0);
      if (
        pos.length === vals.length &&
        rest.length &&
        zero.every((v) => v === zero[0]) &&
        rest.every((v) => v === rest[0])
      ) {
        sc.iHit = true;
        const q = (v) => (v === undefined ? "undefined" : js(v));
        out += ` ${p}={${sc.idx} === 0 ? ${q(zero[0])} : ${q(rest[0])}}`;
        continue;
      }
      out += ` ${p}={${sc.putLook(
        p.replace(/^data-/, "").replace(/-(\w)/g, (_, c) => c.toUpperCase()),
        vals,
      )}}`;
    }
    return out;
  }
  pic(t, sc) {
    this.im.add("Pic");
    const name = (v) =>
      v && v.replace(/^\.\.\/images\//, "").replace(/\.\w+$/, "");
    const e = sc.put(
      "image",
      t.attrs.src.map((v, i) =>
        v === undefined
          ? undefined
          : { file: name(v), alt: t.attrs.alt?.[i] ?? "" },
      ),
    );
    return `<Pic image={${e}}${this.attrs(t, sc, ["src", "alt", "decoding"])} />`;
  }
  node(t, sc) {
    if (t.t === "list") return this.list(t, sc);
    let out;
    if (t.t === "icon") {
      this.im.add("Icon");
      const same = t.names.every((n) => n === t.names[0] || n === undefined);
      out = `<Icon name=${same ? js(t.names.find(Boolean)) : `{${sc.putLook("icon", t.names)}}`}${this.attrs(t, sc).replace(/ className="bic"/, "")} />`;
    } else if (t.t === "art") {
      for (const name of t.arts) if (name) this.im.add(`Art:${name}`);
      /* رسمة مختلفة لكل كارت */
      const mixed = t.arts.some((name) => name && name !== t.name);
      const tag = mixed
        ? sc.putLook(
            "art",
            t.arts.map((name) => name && `@@${name}@@`),
          )
        : t.name;
      const u = t.uids.find(Boolean);
      const same = t.uids.every((x) => x === u);
      out = `<${tag}${u ? (same ? ` uid=${js(u)}` : ` uid={${sc.putLook("uid", t.uids)}}`) : ""}${this.attrs(t, sc)} />`;
    } else if (t.tag === "img") out = this.pic(t, sc);
    else {
      const at = this.attrs(t, sc),
        prev = sc.noWs;
      sc.noWs = /^(table|thead|tbody|tr|select|ul|ol|dl|svg|g|defs)$/.test(
        t.tag,
      );
      const kids = t.kids
        .map((k) =>
          k.t === "tx"
            ? this.wrapOpt(k, sc, this.text(k, sc, t))
            : this.node(k, sc),
        )
        .join("");
      sc.noWs = prev;
      const plain = kids.match(
        /^<span aria-hidden="true" className="sweed-action-fill" \/><span aria-hidden="true" className="sweed-action-icon"><\w+ [^>]*\/><\/span><span className="sweed-action-label">(.*)<\/span>$/,
      );
      if (plain && !plain[1].includes("</span>")) {
        this.im.add("PlainAction");
        for (const x of [...this.im])
          if (x.startsWith("Art:ActionArrow")) this.im.delete(x);
        return this.optional(
          t,
          sc,
          `<${t.tag}${at}><PlainActionParts>${plain[1]}</PlainActionParts></${t.tag}>`,
        );
      }
      const act = kids.match(
        /^<span aria-hidden="true" className="brand-action-button__fill" data-sweed-action-fill="true" \/><span className="brand-action-button__iconBox"><(\w+) [^>]*\/><\/span><span className="brand-action-button__label">(.*)<\/span>$/,
      );
      if (act && !act[2].includes("</span>") && act[1] === "ActionArrow") {
        this.im.add("Action");
        this.im.delete("Art:ActionArrow");
        return this.optional(
          t,
          sc,
          `<${t.tag}${at}><ActionParts>${act[2]}</ActionParts></${t.tag}>`,
        );
      }
      out =
        kids && !VOID.has(t.tag)
          ? `<${t.tag}${at}>${kids}</${t.tag}>`
          : `<${t.tag}${at} />`;
    }
    return this.optional(t, sc, out);
  }
  optional(t, sc, out) {
    return t.opt ? this.wrapOpt(t, sc, out) : out;
  }
  wrapOpt(t, sc, out) {
    if (!t.opt || t.on.every(Boolean)) return out;
    /* لو فيه محتوى اختياري جوه العنصر، وجوده هو الشرط */
    const m = out.match(new RegExp(`${sc.c.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")}\\.(\\w+)`));
    const inner =
      out.startsWith("{") && out.endsWith("}") && !out.includes("<")
        ? out.slice(1, -1)
        : out;
    if (m && t.on.every((o, i) => o === (sc.cd[i][m[1]] !== undefined)))
      return `{${m[0]} ? ${inner} : null}`;
    return `{${sc.putLook(`has${(nice(t) ?? "part").replace(/^\w/, (c) => c.toUpperCase())}`, t.on)} ? ${inner} : null}`;
  }
  list(t, sc) {
    const d = this.depth++,
      it = ["item", "sub", "leaf", "bit", "atom"][d] ?? `n${d}`,
      idx = ["i", "j", "k", "m", "n"][d] ?? `i${d}`,
      lk = ["look", "subLook", "leafLook", "bitLook", "atomLook"][d];
    const n = t.counts.reduce((a, b) => a + b, 0),
      inner = new Scope({
        c: it,
        look: lk,
        n,
        parent: sc,
        idx,
        counts: t.counts,
      });
    let body = this.node(t.item, inner);
    this.depth--;
    const cut = (arr) => {
      let p = 0;
      return t.counts.map((c) => arr.slice(p, (p += c)));
    };
    const nm = (() => {
      const s = suffix(t.item.attrs.class?.find(Boolean));
      return s && !/^(reveal|actionButton)$/.test(s)
        ? plural(s)
        : (LISTNAME[t.item.tag] ?? plural(t.item.tag));
    })();
    const keys = [...inner.used];
    let data = inner.cd,
      single = false;
    if (
      keys.length === 1 &&
      inner.cd.every(
        (o) => typeof o[keys[0]] === "string" || o[keys[0]] instanceof Ref,
      )
    ) {
      single = true;
      data = inner.cd.map((o) => o[keys[0]]);
      body = body.replaceAll(`${it}.${keys[0]}`, it);
    }
    let lookExpr = null;
    if (inner.lHit) {
      const L = cut(inner.ld);
      if ((!sc.parent && sc.n < 2) || L.every((x) => js(x) === js(L[0]))) {
        const nmL = `${nm}Look${this.looks.filter((x) => x.name.startsWith(`${nm}Look`)).length || ""}`;
        this.looks.push({
          name: nmL,
          data: L.reduce((a, b) => (b.length > a.length ? b : a), []),
        });
        lookExpr = nmL;
      } else lookExpr = sc.putLook(`${nm}Look`, L);
    }
    const fromContent = inner.cHit;
    let rows = fromContent ? cut(data) : null,
      twice = false;
    if (rows && !lookExpr && !inner.iHit) {
      const half = (a) => js(toTs(a.slice(0, a.length / 2)));
      twice = rows.every(
        (a) =>
          a.length >= 8 &&
          a.length % 2 === 0 &&
          half(a) === js(toTs(a.slice(a.length / 2))),
      );
      if (twice) rows = rows.map((a) => a.slice(0, a.length / 2));
    }
    const put = fromContent ? sc.put(nm, rows) : null;
    const src = twice ? `[...${put}, ...${put}]` : put;
    const open = body.startsWith("{")
      ? `<Fragment key={${idx}}>${body}</Fragment>`
      : body.replace(/^<([\w.]+)/, `<$1 key={${idx}}`);
    if (body.startsWith("{")) this.im.add("Fragment");
    const full =
      t.ws && !sc.noWs
        ? (this.im.add("Fragment"),
          `<Fragment key={${idx}}>${body}{" "}</Fragment>`)
        : open;
    if (fromContent) {
      const pre = lookExpr
        ? `{ const ${lk} = ${lookExpr}[${idx} % ${lookExpr}.length]; return `
        : "";
      return `{${src}.map((${it}, ${idx}) => ${pre ? `${pre}${full}; }` : full})}`;
    }
    if (lookExpr) return `{${lookExpr}.map((${lk}, ${idx}) => ${full})}`;
    const len =
      new Set(t.counts).size === 1
        ? t.counts[0]
        : sc.putLook(`${nm}Count`, t.counts);
    return `{Array.from({ length: ${len} }, (_, ${idx}) => ${full})}`;
  }
}
/* نفس السكشن في كذا صفحة: مكون واحد، ومحتوى لكل صفحة. اختلاف الشكل في LOOKS باسم الصفحة. */
export const sharedSection = (perPage, name, contentKey, typeName, slugs) =>
  build(
    new Scope({ c: "c", look: "look", n: perPage.length }),
    mergeKids(perPage.map((n) => [simplify(n)])),
    name,
    contentKey,
    typeName,
    slugs,
  );
export const section = (nodes, name, contentKey, pageKey) =>
  build(
    new Scope({ c: "c", look: "LOOK", n: 1 }),
    mergeKids([nodes.map(simplify).filter(Boolean)]),
    name,
    contentKey,
    pageKey,
  );
const build = (sc, tpl, name, contentKey, pageKey, slugs) => {
  const em = new Emit();
  let body = tpl
    .map((t) => (t.t === "tx" ? em.text(t, sc, { tag: "p" }) : em.node(t, sc)))
    .join("");
  if (tpl.length > 1) body = `<>${body}</>`;
  const looked = slugs && sc.lHit;
  if (sc.lHit && !slugs) em.looks.push({ name: "LOOK", data: sc.ld[0] });
  if (looked)
    em.looks.push({
      name: "LOOKS",
      data: Object.fromEntries(slugs.map((p, i) => [p, sc.ld[i]])),
      type: "Record<string, Record<string, never>>",
    });
  const arts = [...em.im]
      .filter((x) => x.startsWith("Art:"))
      .map((x) => x.slice(4))
      .sort(),
    lines = [];
  const fr = [];
  if (em.im.has("Fragment")) fr.push("Fragment");
  if (em.im.has("css")) fr.push("type CSSProperties");
  if (fr.length) lines.push(`import { ${fr.join(", ")} } from "react";`);
  lines.push(
    `import type { ${pageKey}Content } from "@content/pages/${PAGE}";`,
  );
  const shared = arts.filter((a) => !artHome(a)),
    own = arts.filter(artHome);
  if (shared.length)
    lines.push(`import { ${shared.join(", ")} } from "@/features/site/art";`);
  for (const home of new Set(own.map(artHome)))
    lines.push(
      `import { ${own.filter((a) => artHome(a) === home).join(", ")} } from "@/features/site/pages/${home}/art";`,
    );
  const acts = [
    em.im.has("Action") && "ActionParts",
    em.im.has("PlainAction") && "PlainActionParts",
  ].filter(Boolean);
  if (acts.length)
    lines.push(
      `import { ${acts.join(", ")} } from "@/features/site/action-parts";`,
    );
  if (em.im.has("Icon"))
    lines.push(`import { Icon } from "@/features/site/icon";`);
  if (em.im.has("Pic"))
    lines.push(`import { Pic } from "@/features/site/pic";`);
  if (em.im.has("pad2"))
    lines.push(`import { pad2 } from "@/features/site/format";`);
  return {
    content: slugs ? sc.cd : sc.cd[0],
    code: `${lines.join("\n")}\n\n${em.looks.map((l) => `const ${l.name} = ${toTs(l.data).replace(/"@@(\w+)@@"/g, "$1")};\n\n`).join("")}export function ${name}({ c${looked ? ", page" : ""} }: { c: ${pageKey}Content["${contentKey}"]${looked ? "; page: ServicePage" : ""} }) {\n${looked ? "  const look = LOOKS[page];\n" : ""}  return (${body});\n}\n`,
    hasContent: sc.cHit,
  };
};
export const writeShared = () => {
  artHome("");
  const dir = `${WEB}/src/features/site`;
  mkdirSync(dir, { recursive: true });
  const none = new Map();
  writeFileSync(
    `${dir}/icon.tsx`,
    `import type { CSSProperties, ReactNode } from "react";\n\n/* أيقونات سويد الرسمية، زي الصفحات المعتمدة بالظبط. */\nconst ICONS = {\n${icons.map((i) => `  ${i.name}: { box: ${js(i.viewBox)}, art: <>${i.kids.map((k) => rawJsx(k, none)).join("")}</> },\n`).join("")}} satisfies Record<string, { box: string; art: ReactNode }>;\n\nexport type IconName = keyof typeof ICONS;\n\ntype IconProps = { name: string; className?: string; style?: CSSProperties; width?: string; height?: string };\n\nexport function Icon({ name, className = "bic", ...rest }: IconProps) {\n  const icon = ICONS[name as IconName];\n  return (\n    <svg className={className} viewBox={icon.box} aria-hidden="true" {...rest}>\n      {icon.art}\n    </svg>\n  );\n}\n`,
  );
  writeFileSync(ART_FILE, JSON.stringify(art, null, 1));
  const groups = new Map();
  for (const name of Object.keys(art)) {
    if (name === "ActionArrow2" || !emitted(name)) continue;
    const unit = artHome(name);
    const file = unit ? `${dir}/pages/${unit}/art.tsx` : `${dir}/art.tsx`;
    groups.set(file, [...(groups.get(file) ?? []), name]);
  }
  for (const [file, names] of groups) {
    mkdirSync(file.replace("/art.tsx", ""), { recursive: true });
    const own = file !== `${dir}/art.tsx`;
    const code = names.map(artCode).join("\n");
    writeFileSync(
      file,
      `import type { ${own ? "ArtProps" : "CSSProperties"} } from "${own ? "@/features/site/art" : "react"}";${own && code.includes("as CSSProperties") ? `\nimport type { CSSProperties } from "react";` : ""}\n\n${
        own
          ? ""
          : `/* الرسومات والأسهم اللي في الصفحات المعتمدة. uid بيخلي أرقام التدرجات\n   ما تتكررش لو الرسمة ظهرت مرتين في نفس الصفحة. */\nexport type ArtProps = { uid?: string; id?: string; className?: string; style?: CSSProperties; width?: string; height?: string };\n\n`
      }${code}`,
    );
  }
};
/* الرسمة بتتكتب بعد ما صفحتها تتحول بس */
const emitted = (name) => {
  const unit = artHome(name);
  return !unit || existsSync(`${WEB}/src/features/site/pages/${unit}`);
};
const artCode = (n) => {
  const a = art[n];
  return `export function ${n}({ ${a.ids ? 'uid = "", ' : ""}...rest }: ArtProps) {\n  return (<svg${Object.entries(
    a.keep,
  )
    .map(([k, v]) => propStr(k, v))
    .join("")} {...rest}>${a.body}</svg>);\n}\n`;
};

/* ---------- تشغيل ---------- */
if (import.meta.main) {
  /* جزء:اسم بيطلع جزء من جوه سكشن في ملف لوحده، ومكانه بيبقى <x-slot /> */
  const args = process.argv.slice(2);
  const slots = args.filter((a) => a.includes(":")).map((a) => a.split(":"));
  const [page, pageKey, ...names] = args.filter((a) => !a.includes(":"));
  setPage(page);
  const main = find(loadPage(page), (n) => n.nodeName === "main");
  const kids = main.childNodes.filter((n) => n.attrs);
  if (!names.length) {
    kids.forEach((k, i) =>
      console.log(i, k.nodeName, attr(k, "id") ?? "", attr(k, "class") ?? ""),
    );
    process.exit();
  }
  const dir = `${WEB}/src/features/site/pages/${page}`;
  mkdirSync(dir, { recursive: true });
  mkdirSync(`${WEB}/content/pages`, { recursive: true });
  const content = {};
  const write = (node, name, suffix) => {
    const C = name.replace(/^\w/, (c) => c.toUpperCase());
    const r = section([node], `${C}${suffix}`, name, pageKey);
    if (r.hasContent) content[name] = r.content;
    writeFileSync(
      `${dir}/${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}.tsx`,
      r.code,
    );
  };
  const pulled = slots.map(([cls, name]) => {
    const node = find(main, (n) =>
      (attr(n, "class") ?? "").split(" ").includes(cls),
    );
    const list = node.parentNode.childNodes;
    list[list.indexOf(node)] = {
      nodeName: "x-slot",
      tagName: "x-slot",
      attrs: [],
      childNodes: [],
      parentNode: node.parentNode,
    };
    return [node, name];
  });
  names.forEach((n, i) => n !== "-" && write(kids[i], n, "Section"));
  for (const [node, name] of pulled) write(node, name, "");
  const ts = toTs(content),
    lower = pageKey.replace(/^\w/, (c) => c.toLowerCase());
  writeFileSync(
    `${WEB}/content/pages/${page}.ts`,
    `${ts.includes("company.") ? `import { company } from "../company";\n\n` : ""}export const ${lower} = ${ts};\n\nexport type ${pageKey}Content = typeof ${lower};\n`,
  );
  writeShared();
  console.log("sections", Object.keys(content).join(" "), "bytes", ts.length);
}
