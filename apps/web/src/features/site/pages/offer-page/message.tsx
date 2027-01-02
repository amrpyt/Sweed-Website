import { Stars } from "./art";
import { OfferBehaviors } from "./behaviors";
import { Foot, Logo, WhatsappButton } from "./parts";

type Message = {
  title: string;
  highlight: string;
  text: string;
  whatsapp: string;
};

export const OverScreen = ({ title, highlight, text, whatsapp }: Message) => (
  <section className="hero over">
    <Stars
      at={[
        [12, 24, 22, 0],
        [82, 60, 14, 1],
        [64, 18, 10, 2],
      ]}
    />
    <div className="in">
      <div className="top">
        <Logo />
      </div>
      <div className="tx">
        <h1 data-fit="">
          <span>{title}</span> {highlight ? <b>{highlight}</b> : null}
        </h1>
        <p>{text}</p>
        <div className="go">
          <WhatsappButton href={whatsapp} />
        </div>
      </div>
    </div>
  </section>
);

/** شاشة واحدة بدل العرض: خلص ميعاده، أو لينكه مش موجود. */
export const OfferMessage = (message: Message) => (
  <>
    <main>
      <OverScreen {...message} />
    </main>
    <Foot />
    <OfferBehaviors />
  </>
);
