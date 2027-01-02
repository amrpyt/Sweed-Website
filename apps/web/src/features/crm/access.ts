import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { isBackendConnected } from "@/lib/backend";

const digest = (text: string) => createHash("sha256").update(text).digest();

export const crmReply = (body: object, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** رمز خاص بالسي ار ام في Authorization. من غير ما يتظبط، الروابط دي كلها 404 كأنها مش موجودة. */
export function refuseCrm(request: Request): Response | undefined {
  const token = process.env.CRM_INBOUND_TOKEN?.trim() ?? "";
  if (token.length < 32 || !isBackendConnected()) return crmReply({ error: "not_found" }, 404);
  const sent = /^Bearer (\S{1,500})$/.exec(request.headers.get("authorization") ?? "")?.[1] ?? "";
  if (!timingSafeEqual(digest(sent), digest(token))) return crmReply({ error: "unauthorized" }, 401);
  return undefined;
}
