import { NextResponse, type NextRequest } from "next/server";
import { isBackendConnected } from "@/lib/backend";
import { adminPolicy } from "@/lib/security-headers";

/**
 * لوحة الإدارة والدخول. لو القاعدة والدخول مش موصولين، المسارات دي كلها 404 كأنها مش موجودة.
 * الصلاحية نفسها بتتفحص جوه القاعدة في كل طلب، والملف ده مش بديل عنها.
 */
export function proxy(request: NextRequest) {
  if (!isBackendConnected()) {
    return new NextResponse("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  }

  const nonce = btoa(crypto.randomUUID());
  const policy = adminPolicy(nonce);
  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", policy);

  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/admin", "/admin/:path*", "/api/admin/:path*", "/api/auth/:path*"],
};
