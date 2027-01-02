import type { ArticlesContent } from "@content/pages/articles";
import { unrecorded } from "@/features/analytics/private";
import { ChevronIcon, SkNorth, SkRose2 } from "@/features/site/art";
import { ArticlesStars, SearchIcon } from "@/features/site/pages/articles/art";
import { Cue } from "@/features/site/cue";

export function HeroSection({ c }: { c: ArticlesContent["hero"] }) {
  return (
    <section className="ah" id="articles-hero">
      <ArticlesStars className="sk-stars " />
      <SkNorth uid="articles-hero" className="sk-north ahn" />
      <div className="ahs">
        <SkRose2 className="sk-rose ahr" />
      </div>
      <div className="container">
        <nav className="crumb" aria-label={c.place}>
          <a href="/">{c.home}</a>
          <ChevronIcon width="15" height="15" />
          <b>{c.name}</b>
        </nav>
        <h1 data-fit="" suppressHydrationWarning>
          {`${c.title} `}
          <span className="hl">{c.highlight}</span>
        </h1>
        <p>{c.text}</p>
        <label className="as" {...unrecorded}>
          <span className="as-i">
            <SearchIcon width="24" height="24" />
          </span>
          <input
            type="search"
            id="artSearch"
            placeholder={c.placeholder}
            aria-label={c.search}
          />
          <button type="button" id="artGo">
            {c.button}
          </button>
        </label>
        <Cue say="word" />
        <div className="as-h">
          <span>{c.hint}</span>
          {c.words.map((word) => (
            <button key={word} type="button" data-q={word}>
              {word}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
