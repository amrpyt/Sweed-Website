import { cache } from "react";

/*
 * المحتوى الأصلي في الملفات هنا، والتعديل اللي بيتنشر من لوحة الإدارة بيتحط فوقه وقت عرض
 * الصفحة. كل خانة ليها عنوان، زي hero.title، والتعديل متسجل بالعنوان ده. لو القاعدة مش
 * موصولة أو مفيش تعديل، الكلام اللي في الملف هو اللي بيظهر.
 */
export type Edits = Record<string, unknown>;
export type AllEdits = Record<string, Edits>;

/** تعديلات الطلب الحالي بس، فمعاينة شخص ما بتظهرش لحد تاني. */
const current = cache((): { edits?: AllEdits } => ({}));
export const applyEdits = (edits: AllEdits) => {
  current().edits = edits;
};

/** تعديلات الطلب الحالي، للخدمات اللي مالهاش ملف أصلا. */
export const currentEdits = (): AllEdits => current().edits ?? {};

const sources = new Map<string, object>();
/** المحتوى زي ما هو في الملف، من غير أي تعديل. */
export const sourceOf = (piece: string) => sources.get(piece);

export function editable<T extends object>(piece: string, value: T): T {
  sources.set(piece, value);
  const known = new WeakMap<object, object>();

  const wrap = (target: object, path: string): object => {
    const before = known.get(target);
    if (before) return before;
    const proxy = new Proxy(target, {
      get(from, key, receiver) {
        const original: unknown = Reflect.get(from, key, receiver);
        if (typeof key === "symbol" || typeof original === "function")
          return original;
        if (!Object.hasOwn(from, key)) return original;
        const here = path ? `${path}.${key}` : key;
        if (original !== null && typeof original === "object")
          return wrap(original, here);
        const edits = current().edits?.[piece];
        return edits && Object.hasOwn(edits, here) ? edits[here] : original;
      },
    });
    known.set(target, proxy);
    return proxy;
  };
  return wrap(value, "") as T;
}
