import { $, $$ } from "./core";

/** الاسم والعلامة في نص مكانهم، ولو الاسم طويل بيصغر. */
export function fitLogos(selector: string) {
  for (const logo of $$<SVGGElement>(selector)) {
    const icon = $<SVGSVGElement>("svg", logo)!;
    const text = $<SVGTextElement>("text", logo)!;
    const size = Number(logo.dataset.fs);
    const length = text.getComputedTextLength();
    const width = length + size * 1.24;
    const scale = Math.min(1, Number(logo.dataset.mx) / width);
    text.setAttribute("x", String(-width / 2 + length / 2));
    icon.setAttribute("x", String(width / 2 - size));
    logo.setAttribute("transform", `scale(${scale.toFixed(3)})`);
  }
}
