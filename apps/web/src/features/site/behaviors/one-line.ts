import { $$ } from "./core";

const TEXT =
  "main :is(h1, h2, h3, h4, p, b, strong, small, span, li, em, figcaption, summary, dt, dd, button, label)";
/* العناوين ليها مقاس لوحدها، والعلامات والرسومات وفورم الحجز كلامهم بيتغير أو مربوط بصورة. */
const APART = "[data-fit], [data-cue], svg, form, .bz-f, [aria-hidden=true]";

type Item = { node: HTMLElement; size: number; needs: number };

const sign = (node: Element | null) =>
  node
    ? [
        node.tagName,
        ...[...node.classList].filter(
          (name) => name !== "on" && name !== "active",
        ),
      ].join(".")
    : "";

type Row = { top: number; left: number; right: number };

/** سطور الكلام زي ما هي مرسومة. */
function rowsOf(node: HTMLElement) {
  const rows: Row[] = [];
  const range = document.createRange();
  range.selectNodeContents(node);
  for (const { top, left, right, width, height } of range.getClientRects()) {
    if (!width) continue;
    const row = rows.find((one) => Math.abs(one.top - top) < height / 2);
    if (!row) rows.push({ top, left, right });
    else {
      row.left = Math.min(row.left, left);
      row.right = Math.max(row.right, right);
    }
  }
  return rows;
}

const hasText = (node: HTMLElement) =>
  node.offsetParent &&
  [...node.childNodes].some(
    (child) => child.nodeType === Node.TEXT_NODE && child.nodeValue?.trim(),
  );

/** المقاس اللي يخلي الكلام اللي واخد سطرين سطر واحد. اللي أطول من سطرين بياخد صفر. */
function measure(node: HTMLElement): Item | undefined {
  if (!hasText(node) || node.closest(APART)) return;
  const style = getComputedStyle(node);
  const size = parseFloat(style.fontSize);
  const rows = rowsOf(node);
  if (rows.length !== 2)
    return { node, size, needs: rows.length < 2 ? size : 0 };
  const text = rows.reduce((sum, { left, right }) => sum + right - left, 0);
  const block = style.display.startsWith("inline") ? node.parentElement! : node;
  const box = getComputedStyle(block);
  const room =
    block.clientWidth -
    parseFloat(box.paddingLeft) -
    parseFloat(box.paddingRight);
  return { node, size, needs: (size * (room - 2)) / (text + size * 0.3) };
}

/**
 * على الموبايل والتابلت أي جملة أو عنوان قصير على سطرين بيصغر لحد ما يبقى سطر. أقل مقاس
 * للعناوين 16 ولباقي الكلام 14، والكلام اللي شكله واحد في نفس السكشن بياخد نفس المقاس.
 */
export function oneLine() {
  for (const node of $$("[data-line]")) {
    node.style.fontSize = "";
    node.removeAttribute("data-line");
  }
  if (document.documentElement.clientWidth >= 1200) return;

  const groups = new Map<Element | null, Map<string, Item[]>>();
  for (const node of $$(TEXT)) {
    const item = measure(node);
    if (!item) continue;
    const section = node.closest("section");
    const names = groups.get(section) ?? new Map<string, Item[]>();
    const name = `${sign(node)} ${sign(node.parentElement)}`;
    names.set(name, [...(names.get(name) ?? []), item]);
    groups.set(section, names);
  }

  for (const items of [...groups.values()].flatMap((names) => [
    ...names.values(),
  ])) {
    const { size, node } = items[0]!;
    const title =
      /^H\d$/.test(node.tagName) ||
      (/^(B|STRONG)$/.test(node.tagName) && size >= 17);
    const fitting = items
      .map(({ needs }) => needs)
      .filter((needs) => needs >= (title ? 16 : 14));
    const next = Math.floor(Math.min(...fitting) * 10) / 10;
    if (!fitting.length || next > size - 0.2) continue;
    for (const item of items) {
      item.node.style.setProperty("font-size", `${next}px`, "important");
      item.node.dataset.line = "";
    }
  }
}

/* أقل من كده في السطر بيطلع بين الكلام فراغات واسعة، فالكلام بيفضل من اليمين. */
const LETTERS = 30;

/** الفقرة اللي 3 سطور أو أكتر بتتظبط من الناحيتين، وآخر سطر بيبدأ من اليمين. */
export function paragraphs() {
  const all = $$("main :is(p, dd, li)").filter(
    (node) => hasText(node) && !node.closest("[data-cue], svg, form, .bz-f"),
  );
  for (const node of all) node.removeAttribute("data-full");
  const long = all.filter((node) => {
    const rows = rowsOf(node).length;
    return rows > 2 && node.textContent!.trim().length / rows >= LETTERS;
  });
  for (const node of long) node.dataset.full = "";
}
