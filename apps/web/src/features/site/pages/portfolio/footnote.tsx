import type { PortfolioContent } from "@content/pages/portfolio";

export function FootnoteSection({ c }: { c: PortfolioContent["footnote"] }) {
  return <div className="footnote">{c.text}</div>;
}
