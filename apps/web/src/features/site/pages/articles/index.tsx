import { articlesPage } from "@content/pages/articles";
import { ArticlesBehaviors } from "./behaviors";
import { CtaSection } from "./cta";
import { FeaturedSection } from "./featured";
import { HeroSection } from "./hero";
import { LatestSection } from "./latest";
import { LessonsSection } from "./lessons";
import { EnvelopePictures, ProblemsSection } from "./problems";
import { RankingSection } from "./ranking";
import { RelationSection } from "./relation";

export function ArticlesPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <HeroSection c={articlesPage.hero} />
      <FeaturedSection c={articlesPage.featured} />
      <LatestSection c={articlesPage.latest} />
      <ProblemsSection c={articlesPage.problems} />
      <RankingSection c={articlesPage.ranking} />
      <LessonsSection c={articlesPage.lessons} />
      <RelationSection c={articlesPage.relation} />
      <CtaSection c={articlesPage.cta} />
      <EnvelopePictures />
      <ArticlesBehaviors />
    </main>
  );
}
