import type { AnalyticsIds } from "./settings";

/** الأحداث الخمسة بس، واسم كل واحد عند جوجل وعند ميتا. */
const events = {
  lead_saved: { google: "generate_lead", meta: "Lead" },
  whatsapp_click: { google: "whatsapp_click", meta: "Contact" },
  call_click: { google: "call_click", meta: "Contact" },
  offer_open: { google: "offer_open", meta: "ViewContent" },
  booking_open: { google: "booking_open", meta: "InitiateCheckout" },
} as const;

export type AnalyticsEvent = keyof typeof events;

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
};

type Measured = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: Fbq;
  _fbq?: Fbq;
  clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
};

/**
 * تسجيل حركة التصفح حاجة زيادة على القياس، فاللي وافق قبل ما يتوصل بيتسأل تاني.
 * لحد ما يجاوب مفيش أي خدمة بتشتغل.
 */
const key = (ids: AnalyticsIds) => (ids.clarity ? "sweed-measurement-recording" : "sweed-measurement");

/** الاختيار بيتحفظ على جهاز الزائر بس. null يعني لسه ما اختارش. */
export function choice(ids: AnalyticsIds): "yes" | "no" | null {
  try {
    const saved = localStorage.getItem(key(ids));
    return saved === "yes" || saved === "no" ? saved : null;
  } catch {
    return "no";
  }
}

export function choose(ids: AnalyticsIds, answer: "yes" | "no") {
  try {
    localStorage.setItem(key(ids), answer);
  } catch {
    /* المتصفح قافل التخزين، فالقياس بيفضل مقفول. */
  }
}

/** المقالات اللي اتقرت في الزيارة دي، على جهاز الزائر بس. */
export const VISIT_KEY = "sweed-read-articles";

const load = (src: string) => {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.append(script);
};

let on = false;
/** الزائر وافق والقياس شغال. */
export const isMeasuring = () => on;

/** بيحمل سكريبتات القياس مرة واحدة، وما بيتنادىش غير بعد موافقة الزائر. */
export function begin({ google, meta, clarity }: AnalyticsIds) {
  if (on) return;
  on = true;
  const page = window as Measured;
  if (google) {
    const queue = (page.dataLayer ??= []);
    page.gtag = function gtag() {
      /* جوجل محتاجة arguments نفسها مش مصفوفة. */
      // eslint-disable-next-line prefer-rest-params
      queue.push(arguments);
    };
    page.gtag("js", new Date());
    page.gtag("config", google, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    load(`https://www.googletagmanager.com/gtag/js?id=${google}`);
  }
  if (meta) {
    const fbq = ((...args: unknown[]) =>
      fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args)) as Fbq;
    Object.assign(fbq, { queue: [], push: fbq, loaded: true, version: "2.0" });
    page.fbq = page._fbq = fbq;
    /* من غير ده ميتا بتقرا كلام الزراير والفورم لوحدها. */
    fbq("set", "autoConfig", false, meta);
    fbq("init", meta);
    fbq("track", "PageView");
    load("https://connect.facebook.net/en_US/fbevents.js");
  }
  if (clarity) {
    const record: NonNullable<Measured["clarity"]> = (...args) => void (record.q ??= []).push(args);
    page.clarity = record;
    /* الزائر وافق على القياس، مش على الإعلانات. */
    record("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
    load(`https://www.clarity.ms/tag/${clarity}`);
  }
}

/**
 * بيبعت اسم الحدث والصفحة بس. مفيش مكان يتبعت فيه اسم أو رقم أو كلام،
 * ومن غير موافقة ما بيعملش حاجة.
 */
export function track(event: AnalyticsEvent) {
  if (!on) return;
  const page = window as Measured;
  const where = { page: location.pathname };
  page.gtag?.("event", events[event].google, where);
  page.fbq?.("track", events[event].meta, where);
  page.clarity?.("event", events[event].google);
}

/** الزائر رجع في كلامه: امسح اللي القياس حفظه على جهازه. */
export function forget() {
  const names = document.cookie
    .split(";")
    .map((pair) => pair.split("=")[0]!.trim())
    .filter((name) => /^(_ga|_gid|_fbp|_fbc|_clck|_clsk)/.test(name));
  const domains = ["", location.hostname, location.hostname.replace(/^www\./, ".")];
  for (const name of names)
    for (const domain of domains)
      document.cookie = `${name}=; max-age=0; path=/${domain && `; domain=${domain}`}`;
  try {
    sessionStorage.removeItem(VISIT_KEY);
  } catch {
    /* المتصفح قافل التخزين، فمفيش حاجة تتمسح. */
  }
}
