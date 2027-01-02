import { fetchQuery } from "convex/nextjs";
import { api } from "../../../../convex/_generated/api";
import { backendUrl, isBackendConnected, serverKey } from "@/lib/backend";

export const dynamic = "force-dynamic";

/** سليم ولا لأ بس. تفاصيل كل خدمة في أول صفحة في اللوحة، وللمالك لوحده. */
export async function GET() {
  let ok = !process.env.NEXT_PUBLIC_CONVEX_URL;
  if (isBackendConnected())
    ok = await Promise.race([
      fetchQuery(api.health.ping, { serverKey: serverKey() }, { url: backendUrl() }),
      new Promise<false>((resolve) => setTimeout(resolve, 5_000, false)),
    ]).catch(() => false);
  return Response.json({ ok }, { status: ok ? 200 : 503, headers: { "Cache-Control": "no-store" } });
}
