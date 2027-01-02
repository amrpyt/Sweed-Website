import type { ReactNode } from "react";
import {
  isOver,
  offerWhatsapp,
  type OfferPage,
} from "@content/new-offer-pages";
import { offerPage as text } from "@content/pages/offer-page";
import { Icon } from "@/features/site/icon";
import { photo } from "@/features/site/photo";
import { Pic } from "@/features/site/pic";
import { Dash, No, Stars, Whatsapp, Yes, Zoom } from "./art";
import { OfferBehaviors } from "./behaviors";
import { OfferForm } from "./form";
import { OfferMessage, OverScreen } from "./message";
import { Pains } from "./pains";
import { Ask, Foot, Lead, Logo, Title, WhatsappButton } from "./parts";

const number = (value: number) => value.toLocaleString("en-US");
const dayName = (day: string) =>
  new Date(`${day}T12:00:00Z`).toLocaleDateString("ar-EG-u-nu-latn", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });

const Items = ({ items, mark }: { items: string[]; mark: ReactNode }) => (
  <ul>
    {items.map((item) => (
      <li key={item}>
        {mark}
        {item}
      </li>
    ))}
  </ul>
);

/** صورة بتتكبر لما الزائر يدوس عليها. */
const Sample = ({ image, name }: { image: string; name: string }) => (
  <button
    type="button"
    data-zoom={photo(image).src}
    aria-label={`${text.samples.zoom}، ${name}`}
  >
    <Pic
      image={{ file: image, alt: `${text.samples.example} ${name}` }}
      sizes="(max-width: 767px) 80vw, 380px"
    />
    <i>
      <Zoom />
    </i>
  </button>
);

const over = (offer: OfferPage) => ({
  title: `${text.over.title} ${offer.name}`,
  highlight: text.over.highlight,
  text: text.over.text,
  whatsapp: offerWhatsapp(offer),
});

/**
 * قالب صفحة الهبوط. الترتيب ثابت في كل العروض: المشكلة، الفرق، هيستلم إيه، الخطوات، ليه سويد،
 * السعر، ليه ولا لأ، الأسئلة، الجلسة، الفورم. والجزء اللي مالوش كلام ما بيظهرش.
 */
export function OfferPageView({ offer }: { offer: OfferPage }) {
  if (isOver(offer)) return <OfferMessage {...over(offer)} />;
  const whatsapp = offerWhatsapp(offer);
  const { pains, change, samples, files, stages, trust, price, fit, session } =
    offer;

  return (
    <>
      <div className="live">
        <main>
          <section className="hero">
            <div className="ph">
              <Pic
                image={{ file: offer.image, alt: "" }}
                priority
                sizes="(max-width: 767px) 100vw, 56vw"
              />
            </div>
            <Stars
              at={[
                [96, 14, 16, 0],
                [46, 12, 20, 1.2],
                [54, 78, 11, 2],
                [70, 9, 8, 0.6],
              ]}
            />
            <div className="in">
              <div className="top">
                <Logo />
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  <Whatsapp />
                  <span>{text.whatsappShort}</span>
                </a>
              </div>
              <div className="tx">
                <span className="kind">
                  <Icon name={offer.icon} />
                  {offer.name}
                </span>
                <h1 data-fit="">
                  <span>{offer.title[0]}</span>{" "}
                  {offer.title[1] ? <b>{offer.title[1]}</b> : null}
                </h1>
                <p>{offer.text}</p>
                <div className="go">
                  <Ask offer={offer} />
                  <WhatsappButton href={whatsapp} />
                </div>
                {offer.facts.length ? (
                  <ul className="facts">
                    {offer.facts.map((fact) => (
                      <li key={fact.text}>
                        <Icon name={fact.icon} />
                        {fact.text}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </section>

          <section id="pain">
            <div className="in">
              <Title title={pains.title} />
              <Lead>{pains.lead}</Lead>
              <Pains
                text={text.pains}
                items={pains.items.map((item) => ({
                  text: item.text,
                  icon: <Icon name={item.icon} />,
                }))}
              />
              {pains.cost ? (
                <div className="cost">
                  <p>{pains.cost.text}</p>
                  <Items items={pains.cost.items} mark={<No />} />
                </div>
              ) : null}
            </div>
          </section>

          {change ? (
            <section className="dark" id="change">
              <div className="in">
                <Title title={change.title} />
                <div className="ba">
                  {(["before", "after"] as const).map((side) => (
                    <div key={side} className={side === "before" ? "b" : "a"}>
                      <figure>
                        <Pic
                          image={{ file: change[side].image, alt: "" }}
                          sizes="(max-width: 767px) 50vw, 480px"
                        />
                        <figcaption>{change[side].title}</figcaption>
                      </figure>
                      <Items
                        items={change.rows.map((row) => row[side])}
                        mark={side === "before" ? <No /> : <Yes />}
                      />
                    </div>
                  ))}
                </div>
                {change.mark ? <p className="small">{change.mark}</p> : null}
              </div>
            </section>
          ) : null}

          {samples.items.length ? (
            <section className="gray" id="samples">
              <div className="in">
                <Title title={samples.title} />
                <Lead>{samples.lead}</Lead>
                <ul
                  className="sam"
                  tabIndex={0}
                  aria-label={samples.title.join(" ")}
                >
                  {samples.items.map((item, i) => (
                    <li key={item.name}>
                      <Sample image={item.image} name={item.name} />
                      <div>
                        <h3>
                          <em>{i + 1}</em>
                          {item.name}
                        </h3>
                        <p>{item.inside}</p>
                        {item.use ? (
                          <p className="use">
                            <b>{text.samples.use}</b>
                            {item.use}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="sw" aria-hidden="true">
                  <span>{text.samples.swipe}</span>
                  <b>
                    <span id="sample-now">1</span> {text.pains.of}{" "}
                    {samples.items.length}
                  </b>
                </p>
                {files.groups.length ? (
                  <details className="files">
                    <summary>{files.title}</summary>
                    <div>
                      {files.groups.map((group) => (
                        <div key={group.title}>
                          <h3>{group.title}</h3>
                          <Items items={group.items} mark={<Yes />} />
                        </div>
                      ))}
                    </div>
                  </details>
                ) : null}
                <div className="mid">
                  <Ask offer={offer} />
                </div>
              </div>
            </section>
          ) : null}

          {stages.items.length ? (
            <section id="stages">
              <div className="in">
                <Title title={stages.title} />
                <Lead>{stages.lead}</Lead>
                <ol className="stg">
                  {stages.items.map((stage, i) => (
                    <li key={stage.title}>
                      <em>{i + 1}</em>
                      <h3>{stage.title}</h3>
                      <p>{stage.text}</p>
                      {stage.yours || stage.result ? (
                        <dl>
                          {stage.yours ? (
                            <div>
                              <dt>{text.stages.yours}</dt>
                              <dd>{stage.yours}</dd>
                            </div>
                          ) : null}
                          {stage.result ? (
                            <div className="gt">
                              <dt>{text.stages.result}</dt>
                              <dd>{stage.result}</dd>
                            </div>
                          ) : null}
                        </dl>
                      ) : null}
                    </li>
                  ))}
                </ol>
                {stages.note ? (
                  <p className="note">
                    <Icon name="chat" />
                    {stages.note}
                  </p>
                ) : null}
                <div className="mid">
                  <Ask offer={offer} />
                </div>
              </div>
            </section>
          ) : null}

          {trust ? (
            <section className="gray" id="trust">
              <div className="in">
                <Title title={trust.title} />
                <Lead>{trust.lead}</Lead>
                <div className="tr">
                  <figure>
                    <Pic
                      image={{ file: trust.image, alt: trust.name }}
                      sizes="(max-width: 767px) 100vw, 330px"
                      style={{ objectPosition: trust.place }}
                    />
                    <figcaption>
                      {trust.name ? <b>{trust.name}</b> : null}
                      {trust.role ? <small>{trust.role}</small> : null}
                      {trust.say ? <p>{trust.say}</p> : null}
                    </figcaption>
                  </figure>
                  <div>
                    <dl className="nums">
                      {text.numbers.map((item) => (
                        <div key={item.text}>
                          <dt>{item.title}</dt>
                          <dd>{item.text}</dd>
                        </div>
                      ))}
                    </dl>
                    <ul className="pts">
                      {trust.points.map((point) => (
                        <li key={point.title}>
                          <Icon name={point.icon} />
                          <b>{point.title}</b>
                          <span>{point.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {trust.works.length || trust.reviews.length ? (
                  <ul className="proof">
                    {trust.works.map((work) => (
                      <li key={work.title}>
                        <Pic
                          image={{ file: work.image, alt: work.title }}
                          sizes="(max-width: 767px) 100vw, 350px"
                        />
                        <div>
                          <b>{work.title}</b>
                          <span>{work.result}</span>
                        </div>
                      </li>
                    ))}
                    {trust.reviews.map((review) => (
                      <li key={review.text}>
                        <blockquote>{review.text}</blockquote>
                        <div>
                          <b>{review.name}</b>
                          <span>{review.role}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ) : null}

          <section className="dark" id="price">
            <div className="in">
              <Title title={price.title} />
              <div className="tk">
                <div className="l">
                  <h3>
                    <Icon name={offer.icon} />
                    {offer.name}
                  </h3>
                  {price.listTitle ? <h4>{price.listTitle}</h4> : null}
                  <ul>
                    {price.list.map((item) => (
                      <li key={item.title}>
                        <Yes />
                        <span>
                          <b>{item.title}</b>
                          {item.text ? <small>{item.text}</small> : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="r">
                  {price.before ? (
                    <div className="was">
                      <s>
                        {number(price.before)} {text.pounds}
                      </s>
                    </div>
                  ) : null}
                  {price.now ? (
                    <div className="now">
                      {number(price.now)}
                      <small>
                        {text.pounds} {price.per}
                      </small>
                    </div>
                  ) : (
                    <div className="now q">{price.ask}</div>
                  )}
                  {price.note ? <div className="vat">{price.note}</div> : null}
                  {price.end ? (
                    <>
                      <div className="till">
                        {price.endsNote} {dayName(price.ends)}
                      </div>
                      <div
                        className="cd"
                        data-end={price.end}
                        role="timer"
                        aria-label={text.timer.label}
                      >
                        {text.timer.units.map((unit) => (
                          <span key={unit.text}>
                            <b>0</b>
                            {unit.text}
                          </span>
                        ))}
                      </div>
                    </>
                  ) : null}
                  <Ask offer={offer} />
                  {price.under ? (
                    <div className="und">{price.under}</div>
                  ) : null}
                </div>
              </div>
              {price.terms.length ? (
                <div className="io">
                  {price.terms.map((group) => (
                    <div key={group.kind}>
                      <h3>{group.title}</h3>
                      <Items
                        items={group.items}
                        mark={group.kind === "pay" ? <Yes /> : <Dash />}
                      />
                    </div>
                  ))}
                </div>
              ) : null}
              {price.safe.length ? (
                <ul className="safe">
                  {price.safe.map((item) => (
                    <li key={item.text}>
                      <Icon name={item.icon} />
                      {item.text}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>

          {fit ? (
            <section id="fit">
              <div className="in">
                <Title title={fit.title} />
                <div className="ft">
                  <div className="y">
                    <h3>{fit.yes.title}</h3>
                    <Items items={fit.yes.items} mark={<Yes />} />
                  </div>
                  <div className="n">
                    <h3>{fit.no.title}</h3>
                    <Items items={fit.no.items} mark={<No />} />
                  </div>
                </div>
              </div>
            </section>
          ) : null}

          <section className="gray" id="faq">
            <div className="in">
              <Title title={offer.faq.title} />
              <div className="fq">
                {offer.faq.items.map((item, i) => (
                  <details key={item.question} name="faq" open={i === 0}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {session ? (
            <section id="session">
              <div className="in">
                <Title title={session.title} />
                <Lead>{session.lead}</Lead>
                <div className="ses">
                  <Sample
                    image={session.image}
                    name={session.title.join(" ")}
                  />
                  <div>
                    <ol>
                      {session.rows.map((row) => (
                        <li key={row.text}>
                          <b>{row.time}</b>
                          <span>{row.text}</span>
                        </li>
                      ))}
                    </ol>
                    {session.note ? (
                      <p className="note">
                        <Icon name="report" />
                        {session.note}
                      </p>
                    ) : null}
                    <Ask offer={offer} />
                  </div>
                </div>
              </div>
            </section>
          ) : null}

          <section className="dark ask" id="ask">
            <div className="bgp" />
            <div className="in">
              <div className="tx">
                <div className="hd">
                  <Title title={offer.form.title} />
                  <Lead>{offer.form.text}</Lead>
                </div>
                <ul className="steps">
                  {offer.form.steps.map((step) => (
                    <li key={step.title}>
                      <i>
                        <Icon name={step.icon} />
                      </i>
                      <b>{step.title}</b>
                      <span>{step.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <OfferForm
                slug={offer.slug}
                question={offer.form.question}
                options={offer.form.options}
                send={offer.form.send}
                whatsapp={whatsapp}
                text={text}
                head={
                  <div className="of">
                    <Icon name={offer.icon} />
                    <b>{offer.name}</b>
                    {price.now ? (
                      <span>
                        {number(price.now)} {text.pounds}
                      </span>
                    ) : null}
                  </div>
                }
              />
            </div>
          </section>
        </main>
        <Foot />
        <aside id="bar" aria-label={offer.name}>
          <div className="in">
            <p>
              <b>{offer.name}</b>
              <span>
                {price.now ? `${number(price.now)} ${text.pounds}` : price.ask}
              </span>
            </p>
            <Ask offer={offer} />
            <a
              className="ic"
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={text.whatsapp}
            >
              <Whatsapp />
            </a>
          </div>
        </aside>
        <dialog id="zoom" aria-label={text.samples.zoom}>
          <button type="button" aria-label={text.samples.close}>
            <No />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element -- بتتحط وقت الضغط بالمقاس الكامل */}
          <img src="data:," alt="" />
        </dialog>
      </div>
      {price.end ? (
        <div className="ended">
          <OverScreen {...over(offer)} />
          <Foot />
        </div>
      ) : null}
      <OfferBehaviors />
    </>
  );
}
