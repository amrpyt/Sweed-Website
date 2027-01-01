/*
 * الزائر جه منين: أول utm وكود qr دخل بيهم بيتحفظوا لحد ما يقفل الصفحة، وبيتبعتوا
 * مع الطلب. من غير عنوان ولا نوع جهاز، ومن غير أي خدمة برة.
 */
const STORE = "sweed-origin";
const UTM = ["source", "medium", "campaign", "content", "term"] as const;

type Landing = {
  qr?: string;
  utm?: Partial<Record<(typeof UTM)[number], string>>;
};

const read = (): Landing | null => {
  try {
    return JSON.parse(
      sessionStorage.getItem(STORE) ?? "null",
    ) as Landing | null;
  } catch {
    return null;
  }
};

/** بتتنده مع فتح أي صفحة. أول دخول بس هو اللي بيتسجل. */
export function rememberOrigin(): Landing {
  const saved = read();
  if (saved) return saved;
  const query = new URLSearchParams(location.search);
  const utm = UTM.flatMap((name) => {
    const value = query.get(`utm_${name}`)?.slice(0, 100);
    return value ? [[name, value]] : [];
  });
  const landing: Landing = {
    qr: query.get("qr")?.slice(0, 60) || undefined,
    utm: utm.length ? Object.fromEntries(utm) : undefined,
  };
  try {
    sessionStorage.setItem(STORE, JSON.stringify(landing));
  } catch {
    /* الزائر مقفل التخزين، نكمل من غيره */
  }
  return landing;
}

/** الصفحة اللي كان فيها قبل صفحة الفورم، لو من الموقع نفسه. */
const pageBefore = () => {
  if (!document.referrer) return "";
  const { origin, pathname } = new URL(document.referrer);
  return origin === location.origin && pathname !== location.pathname ? pathname.slice(0, 100) : "";
};

/** الزرار اللي جابه للفورم، ومعاه الباقة أو المشكلة اللي كان واقف عندها. */
const cameFrom = () => {
  const query = new URLSearchParams(location.search);
  return ["source", "package", "problem"]
    .flatMap((name) => query.get(name) || [])
    .join("، ")
    .slice(0, 100);
};

export const requestOrigin = () => ({
  page: location.pathname.replace(/(.)\/$/, "$1"),
  source: cameFrom() || pageBefore() || undefined,
  ...rememberOrigin(),
});
