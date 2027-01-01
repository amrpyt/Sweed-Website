"use server";

import { fetchAction } from "convex/nextjs";
import { ConvexError } from "convex/values";
import { revalidatePath } from "next/cache";
import { api } from "../../../convex/_generated/api";
import type { Id } from "../../../convex/_generated/dataModel";
import { backendUrl, isBackendConnected, serverKey } from "@/lib/backend";
import { isStatus } from "./labels";
import { backend, type Role } from "./session";

export type Result = { ok?: string; error?: string; link?: string };

const ERRORS: Record<string, string> = {
  denied: "مالكش صلاحية للخطوة دي، أو الجلسة خلصت. ادخل تاني.",
  confirm: "اكتب كود جديد من تطبيق الأكواد الأول.",
  "last-owner": "ده آخر مالك. لازم يفضل مالك واحد على الأقل.",
  exists: "البريد ده له حساب بالفعل.",
  invalid: "راجع الاسم والبريد.",
  self: "ما ينفعش تعيد ضبط حسابك إنت من هنا.",
  "too-long": "الملاحظة أطول من 2000 حرف.",
};

async function attempt(work: () => Promise<Result>): Promise<Result> {
  if (!isBackendConnected()) return { error: "القاعدة مش موصولة." };
  try {
    return await work();
  } catch (error) {
    const code = error instanceof ConvexError ? String(error.data) : "";
    return { error: ERRORS[code] ?? "الخطوة ما كملتش. جرب تاني." };
  }
}

const field = (form: FormData, name: string) => String(form.get(name) ?? "").trim();

/** الكود المكتوب في الفورم بيأكد الجلسة 5 دقايق. ولو فاضي القاعدة هي اللي بتقول محتاجاه ولا لأ. */
async function confirmWith(form: FormData) {
  const code = field(form, "code").replace(/\s/g, "");
  if (code && !(await backend().fetchAuthAction(api.staff.confirm, { code }))) throw new ConvexError("confirm");
}

export async function updateRequest(_: Result, form: FormData): Promise<Result> {
  return attempt(async () => {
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
  return attempt(async () => {
    await confirmWith(form);
    const count = await backend().fetchAuthMutation(api.requests.eraseCustomer, { phone: field(form, "phone") });
    revalidatePath("/admin/requests", "layout");
    return { ok: `اتمسح ${count} من طلبات العميل` };
  });
}

const invited = ({ sent, link }: { sent: boolean; link?: string }): Result =>
  sent ? { ok: "الدعوة اتبعتت على الإيميل" } : { ok: "الإيميل مش موصول. ابعت اللينك ده للشخص بنفسك:", link };

export async function inviteStaff(_: Result, form: FormData): Promise<Result> {
  return attempt(async () => {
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
  return attempt(async () => {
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
  return attempt(async () => {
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
