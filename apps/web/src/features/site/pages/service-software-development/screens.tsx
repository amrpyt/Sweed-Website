import type { CSSProperties, ReactNode } from "react";
import type { SoftwareDevelopmentContent } from "@content/pages/service-software-development";
import { Pic } from "@/features/site/pic";
import { SoftwareDevelopmentArt2, SoftwareDevelopmentArt3 } from "./art";

/* الشاشات التسعة المرسومة، على اسم سويد كمثال. الكلام اللي جواها في المحتوى. */
type Words = SoftwareDevelopmentContent["core"]["screens"];

const notebook = (
  <Pic image={{ file: "sweed-notebook-small", alt: "" }} loading="lazy" />
);
const photo = (number: string) => (
  <Pic
    image={{ file: `service-software-development-${number}`, alt: "" }}
    loading="lazy"
  />
);
const dots = (count: number, className?: string) =>
  Array.from({ length: count }, (_, i) => <i key={i} className={className} />);

function Window({
  look,
  title,
  children,
}: {
  look: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={`cd-s ${look}`}>
      <header>
        <u />
        <u />
        <u />
        <span dir="ltr">{title}</span>
      </header>
      <div className="bd">{children}</div>
    </div>
  );
}

/** الموبايل واقف على مكتب حقيقي. */
const OnDesk = ({ look, children }: { look: string; children: ReactNode }) => (
  <div className="on-desk">
    <Pic image={{ file: "home-13", alt: "" }} loading="lazy" />
    <div className={`cd-s mb ${look}`}>
      <div className="bd">{children}</div>
    </div>
  </div>
);

const gallery = ["07", "08", "09"].map((number) => (
  <i key={number} className="g">
    {photo(number)}
  </i>
));

export const screens: ((t: Words) => ReactNode)[] = [
  ({ landing: t }) => (
    <Window look="lp" title={t.title}>
      {photo("06")}
      <b>{t.promise}</b>
      <span>{t.note}</span>
      <em>{t.order}</em>
      {gallery}
      <p className="f">
        {dots(2)}
        <em>{t.send}</em>
      </p>
    </Window>
  ),
  ({ site: t }) => (
    <Window look="cw" title={t.title}>
      <nav>
        <b>{t.name}</b>
        {dots(3)}
      </nav>
      <div className="h">
        {photo("06")}
        <b>{t.promise}</b>
      </div>
      {gallery}
      <p className="t">{dots(2)}</p>
    </Window>
  ),
  ({ shop: t }) => (
    <Window look="st" title={t.title}>
      <nav>
        <b>{t.name}</b>
        <em>{t.cart}</em>
      </nav>
      {["", "08", "09", "07"].map((number, i) => (
        <div key={number} className="pr">
          {number ? photo(number) : notebook}
          <b>{t.products[i]}</b>
          <em>{t.add}</em>
        </div>
      ))}
    </Window>
  ),
  ({ design: t }) => (
    <Window look="ux" title={t.title}>
      <div className="wf">{dots(3)}</div>
      <div className="wf">{dots(3)}</div>
      <div className="wf c">{dots(3)}</div>
      <SoftwareDevelopmentArt2 />
    </Window>
  ),
  ({ board: t }) => (
    <Window look="db" title={t.title}>
      <aside>{dots(4)}</aside>
      <div className="k">{dots(3)}</div>
      <div className="ch">
        {[35, 52, 44, 70, 60, 88, 96].map((height) => (
          <i key={height} style={{ "--h": `${height}%` } as CSSProperties} />
        ))}
      </div>
      <div className="dn" />
    </Window>
  ),
  ({ clients: t }) => (
    <Window look="cr" title={t.title}>
      {[3, 2, 4].map((count, i) => (
        <div key={i} className="cl">
          <b>{t.columns[i]}</b>
          {dots(count, "c")}
        </div>
      ))}
    </Window>
  ),
  ({ app: t }) => (
    <OnDesk look="ap">
      <b>{t.hello}</b>
      {photo("06")}
      <div>
        {notebook}
        {photo("08")}
        {photo("09")}
        {photo("07")}
      </div>
      <em>{t.again}</em>
    </OnDesk>
  ),
  ({ links: t }) => (
    <Window look="au" title={t.title}>
      {t.steps.map((step, i) => (
        <div key={step} className={`nd n${i + 1}`}>
          {step}
        </div>
      ))}
      <SoftwareDevelopmentArt3 />
    </Window>
  ),
  ({ chat: t }) => (
    <OnDesk look="ch">
      {t.lines.map((line, i) => (
        <p key={line} className={i % 2 ? "o" : "i"}>
          {line}
        </p>
      ))}
      <em>{t.button}</em>
    </OnDesk>
  ),
];
