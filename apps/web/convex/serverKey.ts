import { ConvexError } from "convex/values";

/** الرفض بكلمة واحدة من غير سبب، عشان ما يقولش للمتطفل إيه اللي ناقصه. */
export const denied = () => new ConvexError("denied");

/** مقارنة بتاخد نفس الوقت مهما كان مكان الفرق. */
function same(a: string, b: string) {
  let difference = a.length ^ b.length;
  for (let i = 0; i < b.length; i++) difference |= (a.charCodeAt(i) || 0) ^ b.charCodeAt(i);
  return difference === 0;
}

/** الدوال اللي سيرفر الموقع بس اللي ينفع يناديها. */
export function requireServer(key: string) {
  const expected = process.env.SITE_SERVER_KEY ?? "";
  if (expected.length < 32 || !same(key, expected)) throw denied();
}
