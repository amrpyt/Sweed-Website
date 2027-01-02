import { z } from "zod";
import bookingFields from "@content/booking-fields.json";
import { offerNames } from "@content/offer-names";
import { normalisePhone } from "./phone";

/** بيتغير مع أي تغيير في نص الموافقة، عشان كل طلب يبقى معروف وافق على أنهي كلام. */
export const CONSENT_VERSION = "booking-1";
export const LANDING_CONSENT_VERSION = "landing-1";

/* حروف تحكم واتجاه مخفية، بتتشال من أي كلام مكتوب. */
const HIDDEN = /[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;

const text = (max: number) =>
  z
    .string()
    .max(max * 4)
    .transform((value) => value.replace(HIDDEN, "").trim())
    .pipe(z.string().max(max));

const required = (min: number, max: number) => text(max).pipe(z.string().min(min));

const phone = z
  .string()
  .max(40)
  .transform((value, context) => {
    const normal = normalisePhone(value);
    if (!normal) context.addIssue({ code: "custom", message: "phone" });
    return normal ?? "";
  });

type Option = { shown: string; value: string; free_text: boolean; opens_packages: boolean };
type Packages = { shown: string; value: string }[];

/**
 * إجابة من القايمة. المتصفح بيبعت الكلام الظاهر بس، والقيمة اللي بتتحفظ بتيجي من الملف،
 * فمحدش يقدر يبعت قيمة من عنده.
 */
function choice(key: string, added: string[] = []) {
  const question = bookingFields.find((field) => field.key === key)!;
  const options = [
    ...(question.options as Option[]),
    ...added.map((name) => ({ shown: name, value: name, free_text: false, opens_packages: false })),
  ];
  const packages = ("packages" in question ? question.packages : []) as Packages;
  return z
    .strictObject({ shown: z.string().max(80), text: text(60).optional(), pack: z.string().max(80).optional() })
    .transform((answer, context) => {
      const option = options.find((item) => item.shown === answer.shown);
      const pack = packages.find((item) => item.shown === answer.pack);
      const wrong =
        !option || (option.free_text && !answer.text) || (option.opens_packages && !pack);
      if (wrong) {
        context.addIssue({ code: "custom", message: "choice" });
        return z.NEVER;
      }
      if (option.opens_packages) return { shown: `${option.shown}، ${pack!.shown}`, value: pack!.value };
      if (option.free_text) return { shown: option.shown, value: option.value, text: answer.text };
      return { shown: option.shown, value: option.value };
    });
}

/** كل اسم بيتسجل في خانة محتاج إيه، ومعاه الباقة. */
export const needNames = (() => {
  const { options, packages } = bookingFields.find((field) => field.key === "need")! as { options: Option[]; packages: Packages };
  return options.flatMap(({ shown, opens_packages }) =>
    opens_packages ? packages.map((pack) => `${shown}، ${pack.shown}`) : shown,
  );
})();

const time = bookingFields.find((field) => field.key === "time")!;
const fixed = (key: string) => {
  const field = time.fields!.find((item) => item.key === key)!;
  return z.enum((field as { options: string[] }).options);
};

const cairoDay = (at: number) => new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo" }).format(at);

/** اليوم زي ما بيظهر في الفورم: السبت 3 يناير. */
export const shownDay = (date: string) =>
  new Date(`${date}T12:00:00Z`)
    .toLocaleDateString("ar-EG-u-nu-latn", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })
    .replace("،", "");

const date = z.iso.date().refine((value) => {
  const at = Date.parse(`${value}T12:00:00Z`);
  return value > cairoDay(Date.now()) && at < Date.now() + 14 * 864e5 && new Date(at).getUTCDay() !== 5;
});

const utm = z
  .strictObject({
    source: text(100).optional(),
    medium: text(100).optional(),
    campaign: text(100).optional(),
    content: text(100).optional(),
    term: text(100).optional(),
  })
  .optional();

const origin = {
  key: z.uuid(),
  page: z.string().regex(/^\/[a-z0-9\-/]{0,150}$/),
  source: text(100).optional(),
  qr: text(60).optional(),
  utm,
};

const booking = (services: string[]) => z.strictObject({
  form: z.literal("booking"),
  need: choice("need", services),
  pain: choice("pain"),
  sec: choice("sec"),
  stg: choice("stg"),
  goal: choice("goal"),
  who: choice("who"),
  n: required(2, 80),
  m: phone,
  a: required(2, 120),
  msg: text(400).optional(),
  day: date,
  hour: fixed("hour"),
  place: fixed("place"),
  agree: z.literal(true),
  ...origin,
});

const offer = z.strictObject({
  form: z.literal("offer"),
  o: z.enum(["", ...offerNames]),
  n: required(2, 80),
  t: phone,
  ...origin,
});

/**
 * طلب من صفحة هبوط. المتصفح بيبعت اسم الصفحة في اللينك والكلام اللي الزائر علم عليه، والسيرفر
 * بيجيب اسم العرض وكوده من المنشور، وبيسيب أي كلام مش مكتوب في الصفحة.
 */
const landing = z.strictObject({
  form: z.literal("landing"),
  offer: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/).max(60),
  n: required(2, 80),
  t: phone,
  pains: z.array(z.string().max(100)).max(6).default([]),
  option: z.string().max(100).optional(),
  ...origin,
});

/** services أسماء الخدمات اللي اتضافت من اللوحة، وبتتسجل في الطلب باسمها. */
export const requestSchemaWith = (services: string[]) => z.discriminatedUnion("form", [booking(services), offer, landing]);
export const requestSchema = requestSchemaWith([]);

export type RequestInput = z.input<typeof requestSchema>;
export type RequestValues = z.output<typeof requestSchema>;
