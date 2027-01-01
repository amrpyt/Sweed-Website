import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { raiseAlert } from "./alerts";
import { hit } from "./limits";
import { requireServer } from "./serverKey";

const HOUR = 60 * 60_000;
/** أكتر من كده في الساعة معناها عطل مش غلطة عابرة. */
const MANY_ERRORS = 20;

/** سؤال بسيط بيثبت إن القاعدة بترد والمفتاح مظبوط. */
export const ping = query({
  args: { serverKey: v.string() },
  handler: async (ctx, { serverKey }) => {
    requireServer(serverKey);
    await ctx.db.query("settings").first();
    return true;
  },
});

/** عطل في سيرفر الموقع. العدد بس، من غير نص الخطأ ولا عنوان ولا زائر. */
export const report = mutation({
  args: { serverKey: v.string(), kind: v.union(v.literal("save"), v.literal("error")) },
  handler: async (ctx, { serverKey, kind }) => {
    requireServer(serverKey);
    if (kind === "save") await raiseAlert(ctx, "save-failed");
    else if (!(await hit(ctx, "errors", MANY_ERRORS, HOUR))) await raiseAlert(ctx, "many-errors");
    return null;
  },
});
