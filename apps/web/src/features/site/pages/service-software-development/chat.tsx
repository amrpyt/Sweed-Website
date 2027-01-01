import type { SoftwareDevelopmentContent } from "@content/pages/service-software-development";
import { CheckIcon } from "@/features/site/art";
import {
  SoftwareDevelopmentStars3,
  SoftwareDevelopmentStars4,
} from "@/features/site/pages/service-software-development/art";
import { Icon } from "@/features/site/icon";
import { Pic } from "@/features/site/pic";
import { Cue } from "@/features/site/cue";

export function ChatSection({ c }: { c: SoftwareDevelopmentContent["chat"] }) {
  return (
    <section className="xw cd-t" id="x-chat">
      <div className="dg-sp" aria-hidden="true">
        <Pic image={c.image} loading="lazy" />
      </div>
      <SoftwareDevelopmentStars3 className="sk-stars xn xn-w " />
      <SoftwareDevelopmentStars4 className="sk-stars xn xn-m " />
      <div className="container">
        <div>
          <h2 data-fit="">
            {`${c.title} `}
            <span className="hl">{c.highlight}</span>
          </h2>
          <p>{c.text}</p>
          <ul>
            {c.items.map((item, i) => (
              <li key={i}>
                <CheckIcon width="18" height="18" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="wa">
          <header>
            <Icon name="megaphone" />
            <b>{c.strong}</b>
            <span>{c.label}</span>
          </header>
          <div className="ms" aria-live="polite">
            <p className="o">{c.text2}</p>
          </div>
          <Cue say="ask" />
          <div className="qs">
            {c.questions.map((item, i) => (
              <button key={i} type="button" data-r={item.answer}>
                {item.ask}
              </button>
            ))}
          </div>
          <footer>{c.footer}</footer>
        </div>
      </div>
    </section>
  );
}
