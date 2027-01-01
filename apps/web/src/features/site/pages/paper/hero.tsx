import type { ReactNode } from "react";
import { articlePage } from "@content/pages/article";
import { ChevronIcon, SkNorth } from "@/features/site/art";
import { ArticleStars } from "@/features/site/pages/article/art";
import { Pic } from "@/features/site/pic";

type PaperHeroProps = {
  name?: string;
  parent?: { href: string; label: string };
  title: readonly [string, string];
  text: string;
  image?: { file: string; alt: string };
  children?: ReactNode;
};

/** أول صفحة المقال، لصفحات مالهاش صورة أو تاريخ. */
export function PaperHero({
  name,
  parent,
  title,
  text,
  image,
  children,
}: PaperHeroProps) {
  return (
    <section className={image ? "rdh" : "rdh plain"} id="paper-hero">
      <ArticleStars className="sk-stars " />
      <SkNorth uid="paper-hero" className="sk-north rn1" />
      <div className="container">
        {name ? (
          <nav className="crumb" aria-label={articlePage.place}>
            <a href="/">{articlePage.home}</a>
            <ChevronIcon width="15" height="15" />
            {parent ? (
              <>
                <a href={parent.href}>{parent.label}</a>
                <ChevronIcon width="15" height="15" />
              </>
            ) : null}
            <b>{name}</b>
          </nav>
        ) : null}
        <h1 data-fit="" suppressHydrationWarning>
          {`${title[0]} `}
          {title[1] ? <span className="hl">{title[1]}</span> : null}
        </h1>
        <p>{text}</p>
        {children}
        {image ? (
          <figure>
            <Pic image={image} loading="lazy" />
          </figure>
        ) : null}
      </div>
    </section>
  );
}
