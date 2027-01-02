import { fetchMutation } from "convex/nextjs";
import { api } from "../../convex/_generated/api";
import { backendUrl, isBackendConnected, serverKey } from "./backend";

/** عداد الأعطال في القاعدة، وهي اللي بتقرر إمتى تبعت تنبيه. من غير نص الخطأ ولا أي بيانات. */
export async function reportTrouble(kind: "save" | "error") {
  if (!isBackendConnected()) return;
  await fetchMutation(api.health.report, { serverKey: serverKey(), kind }, { url: backendUrl() }).catch(() => undefined);
}
