import { editable } from "./editable";
import { bookLabel } from "./session";
import { launched } from "./approval";

/*
 * العروض اللي ليها ميعاد. ends تاريخ آخر يوم في العرض، زي "2027-03-31".
 * طول ما التاريخ فاضي العداد بيعرض days للمراجعة وعليه "مدة مؤقتة"، والعرض ما
 * بيظهرش للجمهور بعد فتح الموقع. والعرض اللي تاريخه عدى بيختفي لوحده.
 */
export type LiveOffer = {
  title: string;
  text: string;
  pick: string;
  button: string;
  ends: string;
  days: number;
};

type BigOffer = LiveOffer & {
  image: { file: string; alt: string };
  badge: string;
  small: string;
  points: string[];
  /** جنب اسمه علامة مجانية، ونصها في session.ts. */
  free: boolean;
};

type SmallOffer = LiveOffer & {
  icon: string;
  gain: string;
  /** طول الخط اللي تحت العداد. */
  bar: string;
};

const big: BigOffer[] = editable("offers.big", [
  {
    image: { file: "offers-22", alt: "" },
    badge: "العرض الأقوى",
    title: "جلسة التشخيص",
    text: "ساعة مع استشاري سويد، وتخرج منها بورقة فيها خطوتك الجاية.",
    small: "هتاخد معاك",
    points: ["وضعك النهارده", "أهم 3 مشاكل", "تبدأ منين"],
    free: true,
    pick: "جلسة التشخيص",
    button: bookLabel,
    ends: "",
    days: 90,
  },
]);

const small: SmallOffer[] = editable("offers.small", [
  {
    icon: "rocket",
    title: "البراند جاهز للظهور",
    text: "الاستراتيجية والهوية والموقع مع بعض.",
    gain: "أوفر من لو أخدتهم لوحدهم",
    pick: "البراند جاهز للظهور",
    button: "عايز العرض ده",
    ends: "",
    days: 30,
    bar: "72%",
  },
  {
    icon: "megaphone",
    title: "محتوى وإعلانات",
    text: "ومعاهم مراجعة رحلة عميلك هدية.",
    gain: "تعرف العميل بيقف عند أنهي خطوة",
    pick: "محتوى وإعلانات",
    button: "عايز العرض ده",
    ends: "",
    days: 14,
    bar: "46%",
  },
]);

export const allOffers: LiveOffer[] = [...big, ...small];

/** آخر لحظة في اليوم بتوقيت القاهرة. */
export const endOf = (offer: LiveOffer) =>
  offer.ends ? Date.parse(`${offer.ends}T23:59:59+02:00`) : undefined;

const open = (offer: LiveOffer) => {
  const end = endOf(offer);
  return end === undefined ? !launched() : end > Date.now();
};

export const liveOffers = () => ({
  big: big.filter(open),
  small: small.filter(open),
});
