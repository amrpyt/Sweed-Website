import { query } from "./_generated/server";
import { requireStaff } from "./access";
import { states } from "./services";

/** حالة كل خدمة، من غير أي قيمة أو جزء من مفتاح. */
export const services = query({
  args: {},
  handler: async (ctx) => {
    await requireStaff(ctx, []);
    return states();
  },
});
