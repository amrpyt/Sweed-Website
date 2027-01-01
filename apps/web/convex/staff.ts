import { ConvexError, v } from "convex/values";
import { internal } from "./_generated/api";
import type { Id } from "./_generated/dataModel";
import type { ActionCtx, MutationCtx } from "./_generated/server";
import { action, internalAction, internalMutation, mutation, query } from "./_generated/server";
import { audit, requireConfirmed, requireStaff, sessionId, type Role } from "./access";
import { authComponent, createAuth } from "./auth";
import { sendEmail } from "./delivery";
import { inviteEmail } from "./emails";
import { hit } from "./limits";
import { role } from "./schema";
import { requireServer } from "./serverKey";

const INVITE_DAYS = 3;
const CONFIRM_FOR = 5 * 60_000;

const cleanEmail = (email: string) => email.trim().toLowerCase();

async function hash(token: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** مين داخل، وناقصه إيه. من غير رفض، عشان صفحة الدخول تعرف توديه لأنهي خطوة. */
export const me = query({
  args: {},
  handler: async (ctx) => {
    const user = await authComponent.safeGetAuthUser(ctx);
    if (!user) return null;
    const staff = await ctx.db
      .query("staff")
      .withIndex("by_authId", (q) => q.eq("authId", user._id))
      .unique();
    if (!staff?.active) return null;
    return { name: staff.name, email: staff.email, role: staff.role, twoFactor: user.twoFactorEnabled === true };
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    await requireStaff(ctx, []);
    return await ctx.db.query("staff").take(100);
  },
});

export const log = query({
  args: {},
  handler: async (ctx) => {
    await requireStaff(ctx, []);
    return await ctx.db.query("auditLog").withIndex("by_at").order("desc").take(200);
  },
});

/* الدعوات */

export const createInvite = internalMutation({
  args: {
    tokenHash: v.string(),
    email: v.string(),
    name: v.string(),
    role,
    from: v.union(v.literal("owner"), v.literal("first"), v.literal("console")),
  },
  handler: async (ctx, { from, ...invite }) => {
    if (from === "first") {
      if (await ctx.db.query("staff").first()) throw new ConvexError("owner-exists");
    } else if (from === "owner") {
      const staff = await requireStaff(ctx, []);
      await requireConfirmed(ctx);
      await audit(ctx, staff, "staff:invite", invite.email);
    }
    const known = await ctx.db
      .query("staff")
      .withIndex("by_email", (q) => q.eq("email", invite.email))
      .unique();
    /* اللي اتعمله إعادة ضبط حسابه متمسح، فينفع ياخد دعوة جديدة على نفس السطر. */
    if (known?.authId) throw new ConvexError("exists");
    /* الدعوة الجديدة بتلغي القديمة لنفس البريد. */
    const old = await ctx.db
      .query("invites")
      .withIndex("by_email", (q) => q.eq("email", invite.email))
      .take(20);
    for (const row of old) await ctx.db.delete("invites", row._id);
    await ctx.db.insert("invites", { ...invite, expiresAt: Date.now() + INVITE_DAYS * 24 * 60 * 60_000 });
    return null;
  },
});

async function makeInvite(
  ctx: ActionCtx,
  person: { email: string; name: string; role: Role },
  from: "owner" | "first" | "console",
) {
  const email = cleanEmail(person.email);
  const name = person.name.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || name.length < 2) throw new ConvexError("invalid");
  const token = [...crypto.getRandomValues(new Uint8Array(32))]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
  const tokenHash = await hash(token);
  await ctx.runMutation(internal.staff.createInvite, { tokenHash, email, name, role: person.role, from });
  /* الكود بعد علامة # ما بيوصلش لأي سيرفر ولا بيتسجل في أي سجل. */
  return { email, name, tokenHash, link: `${process.env.SITE_URL?.replace(/\/$/, "")}/admin/invite#${token}` };
}

async function deliver({ email, name, link, tokenHash }: Awaited<ReturnType<typeof makeInvite>>) {
  const result = await sendEmail({ to: email, ...inviteEmail(name, link) }, tokenHash).catch(() => "failed");
  return result === "sent" ? { sent: true } : { sent: false, link };
}

/** دعوة شخص. لو الإيميل مش موصول، اللينك بيرجع للمالك يبعته بنفسه. */
export const invite = action({
  args: { email: v.string(), name: v.string(), role },
  handler: async (ctx, args): Promise<{ sent: boolean; link?: string }> => {
    return await deliver(await makeInvite(ctx, args, "owner"));
  },
});

/** أول مالك. بتتشغل من حساب Convex نفسه مرة واحدة: npx convex run staff:firstOwner */
export const firstOwner = internalAction({
  args: { email: v.string(), name: v.string() },
  handler: async (ctx, args): Promise<string> => (await makeInvite(ctx, { ...args, role: "owner" }, "first")).link,
});

/* حد نسي كلمة السر أو ضاع منه الموبايل: حسابه القديم بيتمسح بكل جلساته، وبياخد دعوة جديدة. */

export const detach = internalMutation({
  args: { id: v.id("staff"), console: v.boolean() },
  handler: async (ctx, { id, console }) => {
    const person = await ctx.db.get("staff", id);
    if (!person) throw new ConvexError("missing");
    if (!console) {
      const staff = await requireStaff(ctx, []);
      await requireConfirmed(ctx);
      if (staff._id === id) throw new ConvexError("self");
      await audit(ctx, staff, "staff:reset", person.email);
    } else await audit(ctx, person, "staff:reset-from-console", person.email);
    await ctx.db.patch("staff", id, { authId: "" });
    return person;
  },
});

async function resetPerson(ctx: ActionCtx, id: Id<"staff">, console: boolean) {
  const person = await ctx.runMutation(internal.staff.detach, { id, console });
  if (person.authId) {
    const { internalAdapter, adapter } = await createAuth(ctx).$context;
    await adapter.deleteMany({ model: "twoFactor", where: [{ field: "userId", value: person.authId }] });
    await internalAdapter.deleteUser(person.authId);
  }
  return await makeInvite(ctx, person, "console");
}

export const reset = action({
  args: { id: v.id("staff") },
  handler: async (ctx, { id }): Promise<{ sent: boolean; link?: string }> =>
    await deliver(await resetPerson(ctx, id, false)),
});

/** للمالك لو هو نفسه اتقفل عليه. بتتشغل من حساب Convex: npx convex run staff:resetOwner */
export const resetOwner = internalAction({
  args: { id: v.id("staff") },
  handler: async (ctx, { id }): Promise<string> => (await resetPerson(ctx, id, true)).link,
});

export const claimInvite = internalMutation({
  args: { tokenHash: v.string() },
  handler: async (ctx, { tokenHash }) => {
    const row = await ctx.db
      .query("invites")
      .withIndex("by_tokenHash", (q) => q.eq("tokenHash", tokenHash))
      .unique();
    if (!row || row.claimedAt || row.expiresAt <= Date.now()) return null;
    await ctx.db.patch("invites", row._id, { claimedAt: Date.now() });
    return row;
  },
});

export const releaseInvite = internalMutation({
  args: { id: v.id("invites") },
  handler: async (ctx, { id }) => {
    await ctx.db.patch("invites", id, { claimedAt: undefined });
    return null;
  },
});

export const addStaff = internalMutation({
  args: { inviteId: v.id("invites"), authId: v.string() },
  handler: async (ctx, { inviteId, authId }) => {
    const row = await ctx.db.get("invites", inviteId);
    if (!row) throw new ConvexError("denied");
    const known = await ctx.db
      .query("staff")
      .withIndex("by_email", (q) => q.eq("email", row.email))
      .unique();
    if (known?.authId) throw new ConvexError("denied");
    if (known) await ctx.db.patch("staff", known._id, { authId });
    const staffId =
      known?._id ??
      (await ctx.db.insert("staff", { authId, name: row.name, email: row.email, role: row.role, active: true }));
    await ctx.db.delete("invites", inviteId);
    const staff = await ctx.db.get("staff", staffId);
    await audit(ctx, staff!, "staff:joined", row.email);
    return null;
  },
});

export const acceptInvite = action({
  args: { serverKey: v.string(), token: v.string(), password: v.string() },
  handler: async (ctx, { serverKey, token, password }): Promise<{ ok: boolean; reason?: "invite" | "password" }> => {
    requireServer(serverKey);
    if (password.length < 12 || password.length > 128) return { ok: false, reason: "password" };
    const row = await ctx.runMutation(internal.staff.claimInvite, { tokenHash: await hash(token) });
    if (!row) return { ok: false, reason: "invite" };
    try {
      const { user } = await createAuth(ctx, { invited: true }).api.signUpEmail({
        body: { email: row.email, name: row.name, password },
      });
      await ctx.runMutation(internal.staff.addStaff, { inviteId: row._id, authId: user.id });
      return { ok: true };
    } catch {
      await ctx.runMutation(internal.staff.releaseInvite, { id: row._id });
      return { ok: false, reason: "invite" };
    }
  },
});

/* التأكيد التاني */

export const confirmAttempt = internalMutation({
  args: {},
  handler: async (ctx) => {
    const staff = await requireStaff(ctx);
    return await hit(ctx, `confirm:${staff._id}`, 5, 15 * 60_000);
  },
});

export const markConfirmed = internalMutation({
  args: {},
  handler: async (ctx) => {
    await requireStaff(ctx);
    const session = await sessionId(ctx);
    const row = await ctx.db
      .query("confirmations")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", session))
      .unique();
    const until = Date.now() + CONFIRM_FOR;
    if (row) await ctx.db.patch("confirmations", row._id, { until });
    else await ctx.db.insert("confirmations", { sessionId: session, until });
    return null;
  },
});

/** كود جديد من تطبيق الأكواد قبل أي مسح أو تغيير صلاحيات. */
export const confirm = action({
  args: { code: v.string() },
  handler: async (ctx, { code }): Promise<boolean> => {
    if (!(await ctx.runMutation(internal.staff.confirmAttempt, {}))) return false;
    const { auth, headers } = await authComponent.getAuth(createAuth, ctx);
    try {
      await auth.api.verifyTOTP({ body: { code }, headers });
    } catch {
      return false;
    }
    await ctx.runMutation(internal.staff.markConfirmed, {});
    return true;
  },
});

/* تغيير الصلاحيات */

async function keepOneOwner(ctx: MutationCtx, id: Id<"staff">) {
  const owners = await ctx.db
    .query("staff")
    .withIndex("by_role_and_active", (q) => q.eq("role", "owner").eq("active", true))
    .take(2);
  if (owners.length === 1 && owners[0]!._id === id) throw new ConvexError("last-owner");
}

export const change = mutation({
  args: { id: v.id("staff"), role: v.optional(role), active: v.optional(v.boolean()) },
  handler: async (ctx, { id, ...next }) => {
    const staff = await requireStaff(ctx, []);
    await requireConfirmed(ctx);
    const person = await ctx.db.get("staff", id);
    if (!person) throw new ConvexError("missing");
    if ((next.role && next.role !== "owner") || next.active === false) await keepOneOwner(ctx, id);
    await ctx.db.patch("staff", id, next);
    await audit(ctx, staff, next.active === false ? "staff:stopped" : "staff:changed", person.email);
    return null;
  },
});
