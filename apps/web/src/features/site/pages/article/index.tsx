import type { Article } from "@content/articles";
import { ArticleBehaviors } from "./behaviors";
import { BodySection } from "./body";
import { HeroSection } from "./hero";
import { RelatedSection } from "./related";
import { ServiceSection } from "./service";

export function ArticlePage({ article }: { article: Article }) {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection article={article} />
      <BodySection article={article} />
      <ServiceSection service={article.service} />
      <RelatedSection article={article} />
      <ArticleBehaviors />
    </main>
  );
}
