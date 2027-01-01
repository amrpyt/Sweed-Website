import { backendSiteUrl, serverKey } from "@/lib/backend";
import { getClientKey } from "@/lib/request-guards";

/**
 * كل طلبات الدخول بتعدي من هنا لسيرفر الدخول على Convex. الملف بيضيف المفتاح وعنوان
 * الجهاز، وأي قيمة جاية من المتصفح في الخانتين دول بتتبدل.
 */
async function forward(request: Request) {
  const { pathname, search, host, protocol } = new URL(request.url);
  const headers = new Headers();
  for (const name of ["content-type", "cookie", "origin", "user-agent", "sec-fetch-site", "sec-fetch-mode", "sec-fetch-dest"]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  headers.set("accept-encoding", "application/json");
  headers.set("x-better-auth-forwarded-host", host);
  headers.set("x-better-auth-forwarded-proto", protocol.replace(":", ""));
  headers.set("x-sweed-server-key", serverKey());
  headers.set("x-sweed-visitor-ip", getClientKey(request.headers));

  const body = request.method === "POST" ? await request.text() : undefined;
  if (body && body.length > 8_192) return Response.json({ ok: false }, { status: 413 });
  try {
    return await fetch(`${backendSiteUrl()}${pathname}${search}`, {
      method: request.method,
      headers,
      body,
      redirect: "manual",
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    return Response.json({ ok: false }, { status: 502 });
  }
}

export { forward as GET, forward as POST };
