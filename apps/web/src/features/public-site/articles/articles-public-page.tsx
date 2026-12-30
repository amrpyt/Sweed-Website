import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Motion } from "@/components/motion";
import { L2CompactPageHeader, L9SplitForm, L18FeaturedPostGrid } from "@/components/sections";
import { MediaBlock } from "@/components/ui/media-block";
import { articlesForm, articlesHero, articlesList } from "@/content/articles-page";
import { articles } from "@/content/local-data";
import { LeadForm } from "@/features/lead-form/lead-form";
import { formatArticleDate } from "@/lib/format";
import styles from "./articles-public-page.module.css";

/** T14-5 القسم 8.8: المقالات، 3 أقسام. قسم واحد من الأحدث. */

const sorted = [...articles]
  .sort((first, second) => second.publishedAt.localeCompare(first.publishedAt))
  .slice(0, articlesList.maxOnPage);

/* البرومت: نفس الصورة ما تتكررش لمقالين في نفس الصفحة. */
const seen = new Set<string>();
const page = sorted.map((article) => {
  const image = article.seo.image;
  const unique = image && !seen.has(image) ? image : undefined;
  if (unique) seen.add(unique);
  return { article, image: unique };
});

const [first, ...rest] = page;

function Card({
  article,
  image,
  featured,
  index,
}: {
  article: (typeof articles)[number];
  image?: string;
  featured?: boolean;
  index: number;
}) {
  return (
    <Motion className={styles.cardWrap} code="M1" index={index}>
      <Link
        className={[styles.card, featured ? styles.featured : ""].join(" ").trim()}
        href={`/articles/${article.slug}`}
        prefetch={false}
      >
        {image ? (
          <Image
            alt=""
            className={styles.image}
            height={featured ? 450 : 260}
            /* أول صورة هي أكبر حاجة بتترسم، فبتتحمل من غير ما تستنى دورها */
            priority={featured}
            sizes={featured ? "(max-width: 48rem) 92vw, 46vw" : "(max-width: 48rem) 92vw, 23vw"}
            src={image}
            width={featured ? 800 : 460}
          />
        ) : (
          <MediaBlock placeholder="article" ratio="wide" />
        )}
        <span className={styles.category}>{article.category}</span>
        <h3>{article.title}</h3>
        <p className={styles.summary}>{article.summary}</p>
        <p className={styles.meta}>
          <bdi dir="ltr">{formatArticleDate(article.publishedAt)}</bdi>
          <span aria-hidden="true">.</span>
          <bdi dir="ltr">{article.readingTime}</bdi>
        </p>
      </Link>
    </Motion>
  );
}

export function ArticlesPublicPage() {
  return (
    <>
      <SiteHeader page="articles" />
      <main id="main">
        {/* ——— 1 العنوان، L2، من غير حركة ——— */}
        <L2CompactPageHeader id="top" lead={articlesHero.lead} title={articlesHero.title} tone="panel" />

        {/* ——— 2 المقالات، L18، M1 و M10 ——— */}
        <L18FeaturedPostGrid
          featured={first ? <Card article={first.article} featured image={first.image} index={0} /> : null}
          hideTitle
          id="list"
          rest={rest.map((entry, index) => (
            <Card article={entry.article} image={entry.image} index={index + 1} key={entry.article.slug} />
          ))}
          title={articlesList.title}
          tone="light"
        />

        {/* ——— 3 الفورم، L9، M12 و M13 ——— */}
        <L9SplitForm
          form={<LeadForm page="articles" source="articles-final" />}
          id="contact"
          lead={articlesForm.lead}
          title={articlesForm.title}
          tone="lilac"
        />
      </main>
      <SiteFooter />
    </>
  );
}
