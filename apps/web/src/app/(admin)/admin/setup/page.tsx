import { redirect } from "next/navigation";
import { SetupForm } from "@/features/admin/auth-forms";
import { currentPerson } from "@/features/admin/session";
import { AdminDoor } from "@/features/admin/shell";

export default async function SetupPage() {
  const person = await currentPerson();
  if (!person) redirect("/admin/login");
  if (person.twoFactor) redirect("/admin");
  return (
    <AdminDoor title="فعل الخطوة التانية" note="كل حساب لازم يدخل بكلمة سر وكود من الموبايل. بتتعمل مرة واحدة.">
      <SetupForm />
    </AdminDoor>
  );
}
