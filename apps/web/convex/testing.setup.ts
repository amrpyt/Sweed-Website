import betterAuthTest, { register } from "@convex-dev/better-auth/test";
import { convexTest } from "convex-test";
import { internal } from "./_generated/api";
import schema from "./schema";

const modules = import.meta.glob(["./**/*.ts", "!./**/*.test.ts"]);

/** تحميل كل الملفات قبل البداية. المحاكي بيمنع المؤقتات جوه الاستعلام، وVite بيستخدمها وهو بيحمل. */
export async function preload() {
  for (const group of [modules, betterAuthTest.modules])
    for (const [path, load] of Object.entries(group)) {
      const loaded = await load().catch(() => null);
      if (loaded) group[path] = async () => loaded;
    }
}

export const SERVER_KEY = "test-server-key-0123456789-0123456789";
const SITE = "https://sweed.test";

export function setup(site = SITE) {
  process.env.SITE_SERVER_KEY = SERVER_KEY;
  process.env.SITE_URL = site;
  process.env.CONVEX_SITE_URL = site;
  process.env.BETTER_AUTH_SECRET = "test-secret-0123456789-0123456789-abcd";
  for (const name of ["EMAIL_API_KEY", "EMAIL_FROM", "LEADS_NOTIFY_EMAIL", "SWEED_LEADS_ENDPOINT", "SWEED_LEADS_SECRET"])
    delete process.env[name];
  const t = convexTest(schema, modules);
  register(t, "betterAuth");
  return t;
}

export type T = ReturnType<typeof setup>;

export const request = (change: object = {}) => ({
  form: "offer" as const,
  name: "عميل تجربة",
  phone: "+201000000000",
  offer: "باقة الأساس",
  page: "/offers",
  ...change,
});

/** كود تطبيق الأكواد، محسوب زي ما التطبيق بيحسبه. */
export async function totp(uri: string, at = Date.now()) {
  const secret = new URL(uri).searchParams.get("secret")!;
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const bits = [...secret].map((c) => alphabet.indexOf(c).toString(2).padStart(5, "0")).join("");
  const bytes = bits.match(/.{8}/g)!.map((byte) => parseInt(byte, 2));
  const key = await crypto.subtle.importKey("raw", new Uint8Array(bytes), { name: "HMAC", hash: "SHA-1" }, false, ["sign"]);
  const counter = new DataView(new ArrayBuffer(8));
  counter.setUint32(4, Math.floor(at / 30_000));
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, counter.buffer));
  const offset = mac[19]! & 15;
  const number = new DataView(mac.buffer).getUint32(offset) & 0x7fffffff;
  return String(number % 1_000_000).padStart(6, "0");
}

/** متصفح صغير: بيحتفظ بالكوكيز بين الطلبات. */
export class Browser {
  cookies = new Map<string, string>();
  /** المفتاح وعنوان الزائر، زي ما سيرفر الموقع بيضيفهم. */
  gateway: Record<string, string> = { "x-sweed-server-key": SERVER_KEY };
  constructor(
    private t: T,
    ip = "203.0.113.1",
  ) {
    this.gateway["x-sweed-visitor-ip"] = ip;
  }

  async post(path: string, body: object, origin = SITE) {
    return this.send(path, { method: "POST", body: JSON.stringify(body) }, origin);
  }

  async send(path: string, init: RequestInit = {}, origin = SITE) {
    const response = await this.t.fetch(`/api/auth${path}`, {
      ...init,
      headers: {
        "content-type": "application/json",
        origin,
        ...this.gateway,
        cookie: [...this.cookies].map(([name, value]) => `${name}=${value}`).join("; "),
      },
    });
    for (const line of response.headers.getSetCookie()) {
      const [pair] = line.split(";");
      const at = pair!.indexOf("=");
      const value = pair!.slice(at + 1);
      if (value) this.cookies.set(pair!.slice(0, at), value);
      else this.cookies.delete(pair!.slice(0, at));
    }
    return { status: response.status, body: (await response.json().catch(() => null)) as Record<string, unknown> | null };
  }

  /** الهوية اللي القاعدة بتشوفها، من التوكن اللي المكتبة طلعته فعلا. */
  async identity() {
    const { body } = await this.send("/convex/token");
    if (!body?.token) return null;
    const claims = JSON.parse(atob(String(body.token).split(".")[1]!.replaceAll("-", "+").replaceAll("_", "/")));
    return this.t.withIdentity({ ...claims, subject: claims.sub, issuer: claims.iss });
  }
}

export const PASSWORD = "correct-horse-battery";

/** مالك جاهز: دعوة، كلمة سر، خطوتين، ودخول كامل. */
type Before = (as: NonNullable<Awaited<ReturnType<Browser["identity"]>>>) => Promise<void>;

export async function owner(t: T, before?: Before) {
  const link = await t.action(internal.staff.firstOwner, { email: "owner@sweed.test", name: "مالك تجربة" });
  return await join(t, link, "owner@sweed.test", before);
}

export async function join(t: T, link: string, email: string, before?: Before) {
  const { api } = await import("./_generated/api");
  const accepted = await t.action(api.staff.acceptInvite, {
    serverKey: SERVER_KEY,
    token: link.split("#")[1]!,
    password: PASSWORD,
  });
  if (!accepted.ok) throw new Error(`invite: ${accepted.reason}`);
  const browser = new Browser(t);
  await browser.post("/sign-in/email", { email, password: PASSWORD });
  const enabled = await browser.post("/two-factor/enable", { password: PASSWORD });
  const uri = enabled.body!.totpURI as string;
  await before?.((await browser.identity())!);
  await browser.post("/two-factor/verify-totp", { code: await totp(uri) });
  return { browser, uri, backupCodes: enabled.body!.backupCodes as string[], as: (await browser.identity())! };
}
