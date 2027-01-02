import { redirect } from "next/navigation";
import { LoginForm } from "@/features/admin/auth-forms";
import { currentPerson } from "@/features/admin/session";
import { AdminDoor } from "@/features/admin/shell";

export default async function LoginPage() {
  if (await currentPerson()) redirect("/admin");
  return (
    <AdminDoor title="دخول اللوحة">
      <LoginForm />
    </AdminDoor>
  );
}
