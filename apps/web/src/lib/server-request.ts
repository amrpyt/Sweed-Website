import "server-only";
import { createHmac } from "node:crypto";
import { serverKey } from "./backend";
import { getClientKey } from "./request-guards";

/** الطلب لازم يكون جاي من صفحة في الموقع نفسه، مش من موقع تاني. */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return Boolean(origin && host) && new URL(origin!).host === host;
  } catch {
    return false;
  }
}

/** بصمة للحد بس. العنوان نفسه ما بيتبعتش للقاعدة، والبصمة بتتغير كل يوم. */
export function visitorMark(headers: Headers) {
  const day = new Date().toISOString().slice(0, 10);
  return createHmac("sha256", serverKey()).update(`${day}|${getClientKey(headers)}`).digest("base64url");
}
