import "server-only";

const secret = () => process.env.TURNSTILE_SECRET_KEY?.trim() ?? "";
export const isHumanCheckOn = () => Boolean(secret() && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim());

/**
 * لو Cloudflare نفسها مش بترد الطلب بيعدي، لأن باقي الحدود شغالة وضياع طلب عميل أسوأ. أي رد
 * صريح بالرفض بيتنفذ.
 */
export async function isHuman(token: string | undefined) {
  if (!isHumanCheckOn()) return true;
  if (!token) return false;
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: secret(), response: token }),
      signal: AbortSignal.timeout(5_000),
    });
    if (response.status >= 500) return true;
    return ((await response.json()) as { success?: boolean }).success === true;
  } catch {
    return true;
  }
}
