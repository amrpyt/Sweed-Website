import type { ReactNode } from "react";
import { PlainActionParts } from "@/features/site/action-parts";
import { PaperHero } from "@/features/site/pages/paper/hero";
import { ShellBehaviors } from "@/features/site/pages/paper/behaviors";

type StatePageProps = {
  title: readonly [string, string];
  text: string;
  links: readonly { href: string; label: string }[];
  /** زرار زيادة قبل اللينكات، زي جرب تاني. */
  children?: ReactNode;
};

/** الرابط الغلط والعطل: عنوان وجملة وزراير تكمل منها. */
export function StatePage({ title, text, links, children }: StatePageProps) {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <PaperHero title={title} text={text}>
        <div className="btns">
          {children}
          {links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className={
                i === 0 && !children ? "btn btn-primary" : "btn btn-ghost light"
              }
            >
              <PlainActionParts>{link.label}</PlainActionParts>
            </a>
          ))}
        </div>
      </PaperHero>
      <ShellBehaviors />
    </main>
  );
}
