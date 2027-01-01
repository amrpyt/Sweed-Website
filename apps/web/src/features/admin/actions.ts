"use server";

import { fetchAction } from "convex/nextjs";
import { ConvexError } from "convex/values";
import { revalidatePath } from "next/cache";
import { api } from "../../../convex/_generated/api";
import type { Id } from "../../../convex/_generated/dataModel";
import { backendUrl, serverKey } from "@/lib/backend";
import { attempt } from "./attempt";
import { isStatus } from "./labels";
import { backend, type Role } from "./session";

/** next: خطوات لسه على الموظف بعد ما العملية تنجح. */
export type Result = { ok?: string; error?: string; link?: string; next?: string[] };

const field = (form: FormData, name: string) => String(form.get(name) ?? "").trim();

/** الكود المكتوب في الفورم بيأكد الجلسة 5 دقايق. ولو فاضي القاعدة هي اللي بتقول محتاجاه ولا لأ. */
async function confirmWith(form: FormData) {
  const code = field(form, "code").replace(/\s/g, "");
  if (code && !(await backend().fetchAuthAction(api.staff.confirm, { code }))) throw new ConvexError("confirm");
}

export async function updateRequest(_: Result, form: FormData): Promise<Result> {
  return attempt<Result>(async () => {
    const status = field(form, "status");
    await backend().fetchAuthMutation(api.requests.update, {
      id: field(form, "id") as Id<"requests">,
      status: isStatus(status) ? status : undefined,
      staffNote: field(form, "note"),
      isTest: form.get("test") === "on",
    });
    revalidatePath("/admin/requests", "layout");
    return { ok: "اتحفظ" };
  });
}

export async function eraseCustomer(_: Result, form: FormData): Promise<Result> {
  return attempt<Result>(async () => {
    await confirmWith(form);
    const count = await backend().fetchAuthMutation(api.requests.eraseCustomer, { phone: field(form, "phone") });
    revalidatePath("/admin/requests", "layout");
    return {
      ok: `اتمسح ${count} من طلبات العميل ومحادثته من اللوحة`,
      next: [
        "ناقص تمسح بيانات العميل بإيدك من الأماكن دي لو موصولة:",
        "السي ار ام",
        "جدول الطلبات على Google",
        "إيميلات الطلبات الجديدة عند الفريق",
        "محادثة العميل على موبايل الواتساب",
        "والنسخ الاحتياطية بتتمسح لوحدها خلال 30 يوم",
      ],
    };
  });
}

export async function setRetention(_: Result, form: FormData): Promise<Result> {
  return attempt<Result>(async () => {
    const months = field(form, "months");
    await confirmWith(form);
    await backend().fetchAuthMutation(api.settings.setRetention, { months: months ? Number(months) : null });
    revalidatePath("/admin");
    return { ok: months ? "اتحفظت" : "اتلغى المسح التلقائي" };
  });
}

export async function retryDelivery(_: Result, form: FormData): Promise<Result> {
  return attempt<Result>(async () => {
    await backend().fetchAuthMutation(api.outbox.retry, { id: field(form, "id") as Id<"outbox"> });
    revalidatePath("/admin");
    return { ok: "رجعت للطابور" };
  });
}

export async function replyOnWhatsapp(_: Result, form: FormData): Promise<Result> {
  return attempt<Result>(async () => {
    const id = field(form, "id") as Id<"waChats">;
    if (form.get("step") === "done") await backend().fetchAuthMutation(api.whatsapp.handBack, { id });
    else await backend().fetchAuthMutation(api.whatsapp.teamReply, { id, text: field(form, "text") });
    revalidatePath("/admin/whatsapp", "layout");
    return { ok: "تمام" };
  });
}

const invited = ({ sent, link }: { sent: boolean; link?: string }): Result =>
  sent ? { ok: "الدعوة اتبعتت على الإيميل" } : { ok: "الإيميل مش موصول. ابعت اللينك ده للشخص بنفسك:", link };

export async function inviteStaff(_: Result, form: FormData): Promise<Result> {
  return attempt<Result>(async () => {
    await confirmWith(form);
    const result = await backend().fetchAuthAction(api.staff.invite, {
      name: field(form, "name"),
      email: field(form, "email"),
      role: field(form, "role") as Role,
    });
    revalidatePath("/admin/staff");
    return invited(result);
  });
}

export async function changeStaff(_: Result, form: FormData): Promise<Result> {
  return attempt<Result>(async () => {
    await confirmWith(form);
    const id = field(form, "id") as Id<"staff">;
    const step = field(form, "step");
    if (step === "reset") {
      const result = await backend().fetchAuthAction(api.staff.reset, { id });
      revalidatePath("/admin/staff");
      return invited(result);
    }
    const change = step === "role" ? { role: field(form, "role") as Role } : { active: step === "start" };
    await backend().fetchAuthMutation(api.staff.change, { id, ...change });
    revalidatePath("/admin/staff");
    return { ok: "اتحفظ" };
  });
}

export async function acceptInvite(token: string, password: string): Promise<Result> {
  return attempt<Result>(async () => {
    const result = await fetchAction(
      api.staff.acceptInvite,
      { serverKey: serverKey(), token, password },
      { url: backendUrl() },
    );
    if (result.ok) return { ok: "تمام" };
    return {
      error:
        result.reason === "password"
          ? "كلمة السر لازم تكون 12 حرف على الأقل."
          : "اللينك ده خلص أو اتستخدم قبل كده. اطلب دعوة جديدة.",
    };
  });
}
