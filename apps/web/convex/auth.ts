import { createClient, type GenericCtx } from "@convex-dev/better-auth";
import { convex } from "@convex-dev/better-auth/plugins";
import { betterAuth } from "better-auth/minimal";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { twoFactor } from "better-auth/plugins";
import { components, internal } from "./_generated/api";
import type { DataModel } from "./_generated/dataModel";
import authConfig from "./auth.config";
import { requireServer } from "./serverKey";

/**
 * الدخول للوحة الإدارة. كلمات السر والأكواد كلها في مكتبة Better Auth.
 * التسجيل مقفول: الحساب بيتعمل من دعوة بس، في staff.ts.
 */

export const authComponent = createClient<DataModel>(components.betterAuth);

const HOUR = 60 * 60;

/** الحد على البريد نفسه، عشان تغيير الجهاز أو الشبكة ما يفتحش محاولات جديدة. */
const loginKey = (email: unknown) => `login:${String(email).trim().toLowerCase().slice(0, 200)}`;

export const createAuth = (ctx: GenericCtx<DataModel>, { invited = false } = {}) =>
  betterAuth({
    appName: "Sweed",
    baseURL: process.env.SITE_URL,
    secret: process.env.BETTER_AUTH_SECRET,
    database: authComponent.adapter(ctx),
    emailAndPassword: {
      enabled: true,
      disableSignUp: !invited,
      autoSignIn: false,
      minPasswordLength: 12,
      maxPasswordLength: 128,
    },
    session: { expiresIn: 12 * HOUR, updateAge: HOUR },
    rateLimit: {
      enabled: true,
      storage: "database",
      window: 60,
      max: 30,
      /* قراية الجلسة بتحصل مع كل صفحة، ومن سيرفر الموقع، فلو عليها حد الموظف بيتطرد. */
      customRules: { "/convex/token": false, "/get-session": false },
    },
    /* الصفحات اللي اللوحة مش محتاجاها مقفولة. */
    disabledPaths: ["/sign-up/email", "/update-user", "/change-email", "/request-password-reset", "/reset-password"],
    advanced: {
      useSecureCookies: process.env.SITE_URL?.startsWith("https://") ?? true,
      /* مكتوبين صراحة، عشان المكتبة بتطفيهم لوحدها في بيئة الاختبار. */
      disableOriginCheck: false,
      disableCSRFCheck: false,
      /* سيرفر الموقع بس اللي بيكتب الخانة دي، وبيكتبها مع المفتاح. */
      ipAddress: { ipAddressHeaders: ["x-sweed-visitor-ip"] },
    },
    hooks: {
      before: createAuthMiddleware(async (request) => {
        /* عنوان Convex مفتوح للإنترنت. أي طلب بيغير حاجة لازم يعدي من سيرفر الموقع. */
        if (request.request && request.request.method !== "GET")
          requireServer(request.headers?.get("x-sweed-server-key") ?? "");
        if (request.path !== "/sign-in/email" || !("runMutation" in ctx)) return;
        const open = await ctx.runQuery(internal.limits.isOpen, { key: loginKey(request.body?.email), max: 5 });
        if (!open) throw new APIError("TOO_MANY_REQUESTS", { code: "LOCKED" });
      }),
      after: createAuthMiddleware(async (request) => {
        if (request.path !== "/sign-in/email" || !("runMutation" in ctx)) return;
        const key = loginKey(request.body?.email);
        if (request.context.returned instanceof APIError) {
          await ctx.runMutation(internal.limits.recordFailedLogin, { key });
        } else await ctx.runMutation(internal.limits.clear, { key });
      }),
    },
    plugins: [
      twoFactor({
        issuer: "Sweed",
        /* الجهاز الموثوق بيعدي الخطوة التانية، والخطوتين هنا إجباري في كل دخول. */
        trustDeviceMaxAge: 1,
        accountLockout: { enabled: true, maxFailedAttempts: 5, durationSeconds: 15 * 60 },
      }),
      convex({ authConfig, jwt: { expirationSeconds: 5 * 60 } }),
    ],
  });
