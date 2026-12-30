import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { L9SplitForm, SectionShell } from "@/components/sections";
import { BrandActionButtonContent, getBrandActionButtonClassName } from "@/components/ui/brand-action-button";
import { JsonLd } from "@/components/seo/json-ld";
import { MediaBlock } from "@/components/ui/media-block";
import { articleEnd, articleRelatedService } from "@/content/articles-page";
import { getServiceById } from "@/content/catalog";
import type { Article, ArticleContentBlock, ContentSection } from "@/content/types";
import { LeadForm } from "@/features/lead-form/lead-form";
import { formatArticleDate } from "@/lib/format";
import { articleSchema, breadcrumbSchema } from "@/lib/structured-data";
import styles from "./article-detail-page.module.css";

/** T14-5 القسم 8.8: صفحة المقال. آخرها خدمة واحدة ليها علاقة، والفورم. */

function Blocks({ blocks }: { blocks: readonly ArticleContentBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;
        if (block.type === "paragraph") return <p key={key}>{block.text}</p>;
        if (block.type === "subheading")
          return (
            <h3 id={block.id} key={key}>
              {block.title}
            </h3>
          );
        if (block.type === "list") {
          const List = block.style === "number" ? "ol" : "ul";
          return (
            <List key={key}>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </List>
          );
        }
        if (block.type === "quote")
          return (
            <blockquote key={key}>
              <p>{block.text}</p>
              {block.attribution ? <footer>{block.attribution}</footer> : null}
            </blockquote>
          );
        if (block.type === "highlight")
          return (
            <aside className={styles.highlight} key={key}>
              <strong>{block.title}</strong>
              <p>{block.text}</p>
            </aside>
          );
        if (block.type === "table")
          return (
            <div className={styles.tableWrap} key={key}>
              <table>
                {block.caption ? <caption>{block.caption}</caption> : null}
                <thead>
                  <tr>
                    {block.headers.map((header) => (
                      <th key={header} scope="col">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row) => (
                    <tr key={row.join("|")}>
                      {row.map((cell) => (
                        <td key={cell}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        if (block.type === "case-study")
          return (
            <aside className={styles.highlight} key={key}>
              <strong>{block.title}</strong>
              <p>{block.challenge}</p>
              <p>{block.action}</p>
              <p>{block.result}</p>
            </aside>
          );
        if (block.type === "links")
          return (
            <nav aria-label={block.title} key={key}>
              <ul>
                {block.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} prefetch={false}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          );
        return null;
      })}
    </>
  );
}

function Section({ section }: { section: ContentSection }) {
  return (
    <section aria-labelledby={section.id}>
      <h2 id={section.id}>{section.title}</h2>
      <p>{section.summary}</p>
      {section.items ? (
        <ul>
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {section.blocks ? <Blocks blocks={section.blocks} /> : null}
    </section>
  );
}

export function ArticleDetailPage({ article }: { article: Article }) {
  const service = getServiceById(articleRelatedService[article.slug] ?? "");

  return (
    <>
      {/* القسم 11: Article و BreadcrumbList. مفيش تقييمات ومفيش أسعار. */}
      <JsonLd
        data={articleSchema({
          title: article.title,
          summary: article.summary,
          slug: article.slug,
          publishedAt: article.publishedAt,
          image: article.seo.image,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "الرئيسية", path: "/" },
          { name: "المقالات", path: "/articles" },
          { name: article.title, path: `/articles/${article.slug}` },
        ])}
      />
      <SiteHeader page="articles" />
      <main id="main">
        <SectionShell id="top" tone="panel">
          <article className={styles.article}>
            <header className={styles.head}>
              <p className={styles.category}>{article.category}</p>
              <h1>{article.title}</h1>
              <p className={styles.summary}>{article.summary}</p>
              <p className={styles.meta}>
                <bdi dir="ltr">{formatArticleDate(article.publishedAt)}</bdi>
                <span aria-hidden="true">.</span>
                <bdi dir="ltr">{article.readingTime}</bdi>
              </p>
            </header>

            {article.seo.image ? (
              <Image
                alt=""
                className={styles.cover}
                height={560}
                priority
                sizes="(max-width: 60rem) 92vw, 54rem"
                src={article.seo.image}
                width={1000}
              />
            ) : (
              <MediaBlock placeholder="article" ratio="wide" />
            )}

            <div className={styles.body}>
              {article.body.map((section) => (
                <Section key={section.id} section={section} />
              ))}
            </div>
          </article>
        </SectionShell>

        {/* آخر المقال: خدمة واحدة ليها علاقة */}
        {service ? (
          <SectionShell id="service" tone="light">
            <div className={styles.service}>
              <p className={styles.serviceEyebrow}>{articleEnd.serviceTitle}</p>
              <h2>{service.name}</h2>
              <p>{service.problem}</p>
              <Link
                className={getBrandActionButtonClassName({ variant: "primary" })}
                href={`/contact?service=${service.id}`}
                prefetch={false}
              >
                <BrandActionButtonContent>{articleEnd.serviceAction}</BrandActionButtonContent>
              </Link>
            </div>
          </SectionShell>
        ) : null}

        <L9SplitForm
          form={<LeadForm page="article" source={`article-${article.slug}`} />}
          id="contact"
          lead={articleEnd.formLead}
          title={articleEnd.formTitle}
          tone="lilac"
        />
      </main>
      <SiteFooter />
    </>
  );
}
