import { query } from "./_generated/server";
import { requireStaff } from "./access";

const has = (...names: string[]) => names.every((name) => process.env[name]?.trim());

/** حالة كل خدمة، من غير أي قيمة أو جزء من مفتاح. */
export const services = query({
  args: {},
  handler: async (ctx) => {
    await requireStaff(ctx, []);
    return {
      email: has("EMAIL_API_KEY", "EMAIL_FROM", "LEADS_NOTIFY_EMAIL") ? ("on" as const) : ("test" as const),
      sheet: has("SWEED_LEADS_ENDPOINT", "SWEED_LEADS_SECRET") ? ("on" as const) : ("off" as const),
    };
  },
});
