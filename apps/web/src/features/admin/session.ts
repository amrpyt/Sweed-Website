import "server-only";
import { convexBetterAuthNextJs } from "@convex-dev/better-auth/nextjs";
import { redirect } from "next/navigation";
import { api } from "../../../convex/_generated/api";
import { backendSiteUrl, backendUrl } from "@/lib/backend";

export type Role = "owner" | "editor" | "requests";

const connect = () => convexBetterAuthNextJs({ convexUrl: backendUrl(), convexSiteUrl: backendSiteUrl() });
let kit: ReturnType<typeof connect> | undefined;

/** الاتصال بالقاعدة باسم الشخص الداخل. الصلاحية بتتفحص هناك في كل طلب. */
export const backend = () => (kit ??= connect());

export const currentPerson = () => backend().fetchAuthQuery(api.staff.me, {});

/** أول سطر في كل صفحة إدارة. */
export async function requirePerson(...roles: Role[]) {
  const person = await currentPerson();
  if (!person) redirect("/admin/login");
  if (!person.twoFactor) redirect("/admin/setup");
  if (roles.length && person.role !== "owner" && !roles.includes(person.role)) redirect("/admin");
  return person;
}
